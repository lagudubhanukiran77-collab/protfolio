"""Flask backend for Bhanu Kiran's Portfolio.

Handles:
- Validated, spam-protected contact submissions persisted to SQLite
- Attachment downloads for Bhanu Kiran's Resume (PDF & DOCX)
- Admin-authenticated Higgsfield AI asset studio (server-side credentials only)
- Production SPA serving when frontend/dist is present
"""

from __future__ import annotations

import hashlib
import hmac
import os
import re
import sqlite3
import time
import uuid
from collections import defaultdict, deque
from contextlib import closing
from functools import wraps
from pathlib import Path
from typing import Any

from dotenv import load_dotenv
from flask import Flask, Response, jsonify, request, send_from_directory
from flask_cors import CORS

try:
    from backend import higgsfield_service
except ImportError:  # When executed directly from backend/ directory
    import higgsfield_service  # type: ignore

ROOT_DIR = Path(__file__).resolve().parent.parent
FRONTEND_DIST = ROOT_DIR / "frontend" / "dist"
FRONTEND_PUBLIC = ROOT_DIR / "frontend" / "public"
INSTANCE_DIR = Path(__file__).resolve().parent / "instance"

load_dotenv(ROOT_DIR / ".env")
load_dotenv(Path(__file__).resolve().parent / ".env")

EMAIL_REGEX = re.compile(r"^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$")


def _resolve_db_path() -> Path:
    custom = os.getenv("PORTFOLIO_DB_PATH", "").strip()
    if custom:
        return Path(custom)
    # Vercel / serverless environments mount project root read-only except /tmp
    if os.getenv("VERCEL") == "1":
        return Path("/tmp/portfolio.db")
    INSTANCE_DIR.mkdir(parents=True, exist_ok=True)
    return INSTANCE_DIR / "portfolio.db"


def create_app(test_config: dict[str, Any] | None = None) -> Flask:
    app = Flask(__name__, static_folder=None)

    app.config["DB_PATH"] = str(_resolve_db_path())
    app.config["SECRET_KEY"] = os.getenv("FLASK_SECRET_KEY", "") or hashlib.sha256(
        f"portfolio-{os.getpid()}".encode()
    ).hexdigest()
    app.config["ADMIN_STUDIO_PASSWORD"] = os.getenv("ADMIN_STUDIO_PASSWORD", "").strip()
    app.config["RATE_LIMIT_WINDOW_SEC"] = int(os.getenv("CONTACT_RATE_WINDOW_SEC", "900"))
    app.config["RATE_LIMIT_MAX_REQ"] = int(os.getenv("CONTACT_RATE_MAX_REQ", "6"))
    app.config["MIN_FORM_FILL_MS"] = int(os.getenv("CONTACT_MIN_FILL_MS", "1200"))

    if test_config:
        app.config.update(test_config)

    CORS(
        app,
        resources={
            r"/api/*": {
                "origins": os.getenv("CORS_ORIGINS", "*").split(","),
            }
        },
    )

    # In-memory sliding window tracker per IP
    ip_hits: dict[str, deque[float]] = defaultdict(deque)

    _init_db(Path(app.config["DB_PATH"]))

    def _get_db() -> sqlite3.Connection:
        conn = sqlite3.connect(app.config["DB_PATH"])
        conn.row_factory = sqlite3.Row
        return conn

    def _sign_admin_token(issued_at: int) -> str:
        secret = app.config["SECRET_KEY"].encode("utf-8")
        msg = f"admin:{issued_at}".encode("utf-8")
        sig = hmac.new(secret, msg, hashlib.sha256).hexdigest()
        return f"{issued_at}.{sig}"

    def _verify_admin_token(token: str) -> bool:
        if not token or "." not in token:
            return False
        try:
            ts_str, provided_sig = token.split(".", 1)
            issued_at = int(ts_str)
        except ValueError:
            return False
        # Token expires after 12 hours
        if int(time.time()) - issued_at > 43200:
            return False
        expected = _sign_admin_token(issued_at).split(".", 1)[1]
        return hmac.compare_digest(expected, provided_sig)

    def require_admin(fn):
        @wraps(fn)
        def wrapper(*args, **kwargs):
            auth_header = request.headers.get("Authorization", "")
            token = ""
            if auth_header.startswith("Bearer "):
                token = auth_header[7:].strip()
            elif request.headers.get("X-Admin-Token"):
                token = request.headers.get("X-Admin-Token", "").strip()
            if not _verify_admin_token(token):
                return jsonify({"error": "Unauthorized. Valid admin studio session required."}), 401
            return fn(*args, **kwargs)

        return wrapper

    @app.after_request
    def add_security_headers(resp: Response) -> Response:
        resp.headers.setdefault("X-Content-Type-Options", "nosniff")
        resp.headers.setdefault("X-Frame-Options", "SAMEORIGIN")
        resp.headers.setdefault("Referrer-Policy", "strict-origin-when-cross-origin")
        return resp

    @app.get("/api/health")
    def health():
        return jsonify(
            {
                "status": "ok",
                "service": "bhanu-kiran-portfolio-api",
                "higgsfield_configured": higgsfield_service.is_configured(),
                "admin_configured": bool(app.config.get("ADMIN_STUDIO_PASSWORD")),
            }
        )

    @app.post("/api/contact")
    def submit_contact():
        # Rate limiting check
        client_ip = (
            request.headers.get("X-Forwarded-For", "").split(",")[0].strip()
            or request.remote_addr
            or "unknown"
        )
        now = time.time()
        window = app.config["RATE_LIMIT_WINDOW_SEC"]
        max_req = app.config["RATE_LIMIT_MAX_REQ"]
        hits = ip_hits[client_ip]
        while hits and now - hits[0] > window:
            hits.popleft()
        if len(hits) >= max_req:
            return (
                jsonify(
                    {
                        "error": "Too many messages submitted recently. Please wait a few minutes or email lagudubhanukiran77@gmail.com directly."
                    }
                ),
                429,
            )

        data = request.get_json(silent=True)
        if not isinstance(data, dict):
            return jsonify({"error": "Invalid JSON request body."}), 400

        # Spam protection: honeypot field must remain empty
        honeypot = str(data.get("website", "") or data.get("company_hp", "")).strip()
        if honeypot:
            return jsonify({"error": "Submission rejected by spam protection."}), 400

        # Spam protection: optional client timestamp check against instant bot posts
        started_at = data.get("form_started_at")
        if started_at is not None:
            try:
                elapsed_ms = int(now * 1000) - int(started_at)
                if 0 <= elapsed_ms < app.config["MIN_FORM_FILL_MS"]:
                    return jsonify({"error": "Submission was too fast. Please review and try again."}), 400
            except (TypeError, ValueError):
                return jsonify({"error": "Invalid form timing metadata."}), 400

        name = str(data.get("name", "")).strip()
        email = str(data.get("email", "")).strip()
        subject = str(data.get("subject", "")).strip()
        message = str(data.get("message", "")).strip()

        errors: dict[str, str] = {}
        if len(name) < 2 or len(name) > 100:
            errors["name"] = "Please enter your name (2–100 characters)."
        if not EMAIL_REGEX.match(email) or len(email) > 180:
            errors["email"] = "Please enter a valid email address."
        if len(subject) < 3 or len(subject) > 160:
            errors["subject"] = "Please enter a clear subject (3–160 characters)."
        if len(message) < 10 or len(message) > 2500:
            errors["message"] = "Please write a message between 10 and 2500 characters."

        if errors:
            return jsonify({"error": "Please fix the highlighted fields.", "fields": errors}), 400

        hits.append(now)
        submission_id = str(uuid.uuid4())[:12]
        created_at = int(now)

        with closing(_get_db()) as conn:
            conn.execute(
                """
                INSERT INTO contact_messages (id, name, email, subject, message, ip_address, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?)
                """,
                (submission_id, name, email, subject, message, client_ip[:64], created_at),
            )
            conn.commit()

        return (
            jsonify(
                {
                    "ok": True,
                    "submission_id": submission_id,
                    "received_at": created_at,
                    "message": "Thank you — your message has been securely recorded. Bhanu will get back to you via email.",
                }
            ),
            201,
        )

    @app.get("/api/resume/<fmt>")
    def download_resume(fmt: str):
        fmt_clean = fmt.lower().strip()
        if fmt_clean not in ("pdf", "docx"):
            return jsonify({"error": "Unsupported resume format. Use pdf or docx."}), 400

        filename = f"Bhanu_Kiran_Resume.{fmt_clean}"
        for base_dir in (FRONTEND_PUBLIC / "resume", FRONTEND_DIST / "resume"):
            candidate = base_dir / filename
            if candidate.exists():
                return send_from_directory(
                    base_dir,
                    filename,
                    as_attachment=True,
                    download_name=filename,
                )
        return jsonify({"error": "Resume file not found on server."}), 404

    # ------------------------------------------------------------------
    # Optional Admin-Only Higgsfield Creative Studio Endpoints
    # ------------------------------------------------------------------

    @app.post("/api/admin/auth")
    def admin_auth():
        expected_pw = app.config.get("ADMIN_STUDIO_PASSWORD", "")
        if not expected_pw:
            return (
                jsonify(
                    {
                        "error": "Admin Studio password is not configured on the server. Set ADMIN_STUDIO_PASSWORD in environment variables."
                    }
                ),
                503,
            )

        body = request.get_json(silent=True) or {}
        supplied = str(body.get("password", ""))
        if not supplied or not hmac.compare_digest(supplied, expected_pw):
            return jsonify({"error": "Invalid admin passcode."}), 401

        token = _sign_admin_token(int(time.time()))
        return jsonify({"ok": True, "token": token, "expires_in_seconds": 43200})

    @app.get("/api/admin/higgsfield/config")
    @require_admin
    def admin_higgsfield_config():
        return jsonify(
            {
                "higgsfield_configured": higgsfield_service.is_configured(),
                "api_base": higgsfield_service.HIGGSFIELD_API_BASE,
                "docs_url": "https://docs.higgsfield.ai/",
                "console_url": "https://open.higgsfield.ai/",
                "models": higgsfield_service.MODEL_CATALOG,
                "slots": higgsfield_service.PORTFOLIO_ASSET_SLOTS,
            }
        )

    @app.post("/api/admin/higgsfield/generate")
    @require_admin
    def admin_higgsfield_generate():
        body = request.get_json(silent=True) or {}
        if body.get("confirm_paid_generation") is not True:
            return (
                jsonify(
                    {
                        "error": "Cost-awareness confirmation required. Acknowledge paid credit usage before starting generation."
                    }
                ),
                400,
            )

        try:
            result = higgsfield_service.submit_generation(
                model_id=str(body.get("model_id", "")).strip(),
                prompt=str(body.get("prompt", "")),
                aspect_ratio=str(body.get("aspect_ratio", "16:9")),
                resolution=body.get("resolution"),
                duration=body.get("duration"),
                image_url=body.get("image_url"),
            )
            return jsonify(result), 202
        except higgsfield_service.HiggsfieldConfigError as exc:
            return jsonify({"error": str(exc)}), 503
        except ValueError as exc:
            return jsonify({"error": str(exc)}), 400
        except higgsfield_service.HiggsfieldAPIError as exc:
            return jsonify({"error": str(exc)}), exc.status_code

    @app.get("/api/admin/higgsfield/status/<request_id>")
    @require_admin
    def admin_higgsfield_status(request_id: str):
        try:
            return jsonify(higgsfield_service.get_generation_status(request_id))
        except higgsfield_service.HiggsfieldConfigError as exc:
            return jsonify({"error": str(exc)}), 503
        except ValueError as exc:
            return jsonify({"error": str(exc)}), 400
        except higgsfield_service.HiggsfieldAPIError as exc:
            return jsonify({"error": str(exc)}), exc.status_code

    @app.post("/api/admin/higgsfield/cancel/<request_id>")
    @require_admin
    def admin_higgsfield_cancel(request_id: str):
        try:
            return jsonify(higgsfield_service.cancel_generation(request_id))
        except higgsfield_service.HiggsfieldConfigError as exc:
            return jsonify({"error": str(exc)}), 503
        except ValueError as exc:
            return jsonify({"error": str(exc)}), 400
        except higgsfield_service.HiggsfieldAPIError as exc:
            return jsonify({"error": str(exc)}), exc.status_code

    @app.post("/api/admin/higgsfield/save")
    @require_admin
    def admin_higgsfield_save():
        body = request.get_json(silent=True) or {}
        remote_url = str(body.get("asset_url", "")).strip()
        slot_key = str(body.get("slot_key", "")).strip()
        try:
            target_sub = "media" if slot_key == "hero-loop" else "images"
            saved_path = higgsfield_service.download_and_save_asset(
                remote_url=remote_url,
                target_dir=FRONTEND_PUBLIC / target_sub,
                slot_key=slot_key,
            )
            rel_url = f"/{target_sub}/{saved_path.name}"
            return jsonify({"ok": True, "saved_path": rel_url, "slot_key": slot_key})
        except (ValueError, higgsfield_service.HiggsfieldAPIError) as exc:
            return jsonify({"error": str(exc)}), 400

    @app.get("/api/admin/messages")
    @require_admin
    def admin_messages():
        with closing(_get_db()) as conn:
            rows = conn.execute(
                "SELECT id, name, email, subject, message, created_at FROM contact_messages ORDER BY created_at DESC LIMIT 50"
            ).fetchall()
        return jsonify({"messages": [dict(r) for r in rows]})

    @app.route("/", defaults={"path": ""})
    @app.route("/<path:path>")
    def serve_spa(path: str):
        if path.startswith("api/"):
            return jsonify({"error": "API endpoint not found."}), 404
        if FRONTEND_DIST.exists():
            if path:
                dist_root = FRONTEND_DIST.resolve()
                candidate = (dist_root / path).resolve()
                if str(candidate).startswith(str(dist_root)) and candidate.is_file():
                    return send_from_directory(FRONTEND_DIST, path)
            return send_from_directory(FRONTEND_DIST, "index.html")
        return jsonify({"status": "API running. Build frontend or run Vite dev server."}), 200

    return app


def _init_db(db_path: Path) -> None:
    db_path.parent.mkdir(parents=True, exist_ok=True)
    with closing(sqlite3.connect(db_path)) as conn:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS contact_messages (
                id TEXT PRIMARY KEY,
                name TEXT NOT NULL,
                email TEXT NOT NULL,
                subject TEXT NOT NULL,
                message TEXT NOT NULL,
                ip_address TEXT,
                created_at INTEGER NOT NULL
            )
            """
        )
        conn.commit()


app = create_app()

if __name__ == "__main__":
    port = int(os.getenv("PORT", "5000"))
    app.run(host="0.0.0.0", port=port, debug=os.getenv("FLASK_DEBUG", "0") == "1")
