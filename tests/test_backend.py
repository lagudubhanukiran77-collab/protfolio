"""Backend API tests covering contact validation, spam protection, resumes, and admin Higgsfield guards."""

from __future__ import annotations

import time
from pathlib import Path
import sys
import pytest

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))

from backend.app import create_app  # noqa: E402


@pytest.fixture()
def client(tmp_path):
    app = create_app(
        {
            "TESTING": True,
            "DB_PATH": str(tmp_path / "test_portfolio.db"),
            "ADMIN_STUDIO_PASSWORD": "test-studio-secret-password",
            "RATE_LIMIT_MAX_REQ": 4,
            "MIN_FORM_FILL_MS": 1000,
        }
    )
    return app.test_client()


def test_health_endpoint(client):
    res = client.get("/api/health")
    assert res.status_code == 200
    data = res.get_json()
    assert data["status"] == "ok"
    assert "higgsfield_configured" in data
    assert data["admin_configured"] is True


def test_contact_validation_rejects_bad_fields(client):
    res = client.post(
        "/api/contact",
        json={"name": "A", "email": "not-an-email", "subject": "Hi", "message": "short"},
    )
    assert res.status_code == 400
    data = res.get_json()
    assert "fields" in data
    assert set(data["fields"].keys()) == {"name", "email", "subject", "message"}


def test_contact_honeypot_spam_protection(client):
    res = client.post(
        "/api/contact",
        json={
            "name": "Spam Bot",
            "email": "bot@example.com",
            "subject": "Buy links",
            "message": "Automated spam payload exceeding minimum length.",
            "website": "https://spam.example",
        },
    )
    assert res.status_code == 400


def test_contact_too_fast_spam_protection(client):
    res = client.post(
        "/api/contact",
        json={
            "name": "Fast Bot",
            "email": "fast@example.com",
            "subject": "Quick ping",
            "message": "Automated timing payload sent instantly.",
            "form_started_at": int(time.time() * 1000),
        },
    )
    assert res.status_code == 400


def test_contact_success_and_rate_limit(client):
    started_earlier = int((time.time() - 5) * 1000)
    payload = {
        "name": "Recruiter Name",
        "email": "recruiter@company.com",
        "subject": "Data Analyst Internship Inquiry",
        "message": "Hello Bhanu, we reviewed your portfolio and would like to connect regarding an internship.",
        "form_started_at": started_earlier,
        "website": "",
    }
    for _ in range(4):
        res = client.post("/api/contact", json=payload)
        assert res.status_code == 201
        assert res.get_json()["ok"] is True

    limited = client.post("/api/contact", json=payload)
    assert limited.status_code == 429


def test_resume_downloads(client):
    pdf_res = client.get("/api/resume/pdf")
    assert pdf_res.status_code == 200
    assert "attachment" in pdf_res.headers.get("Content-Disposition", "")
    assert pdf_res.data.startswith(b"%PDF")

    docx_res = client.get("/api/resume/docx")
    assert docx_res.status_code == 200
    assert "attachment" in docx_res.headers.get("Content-Disposition", "")
    assert docx_res.data[:2] == b"PK"

    bad_res = client.get("/api/resume/exe")
    assert bad_res.status_code == 400


def test_admin_auth_and_higgsfield_guards(client):
    # Public access blocked
    assert client.get("/api/admin/higgsfield/config").status_code == 401
    assert client.post("/api/admin/higgsfield/generate", json={}).status_code == 401

    # Wrong password rejected
    bad_login = client.post("/api/admin/auth", json={"password": "wrong"})
    assert bad_login.status_code == 401

    # Valid login issues token
    good_login = client.post("/api/admin/auth", json={"password": "test-studio-secret-password"})
    assert good_login.status_code == 200
    token = good_login.get_json()["token"]

    # Admin can inspect config without leaking secret keys
    cfg = client.get(
        "/api/admin/higgsfield/config",
        headers={"Authorization": f"Bearer {token}"},
    )
    assert cfg.status_code == 200
    cfg_data = cfg.get_json()
    assert len(cfg_data["models"]) >= 4
    assert "HF_KEY" not in str(cfg_data)

    # Cost awareness confirmation required before calling Higgsfield
    no_confirm = client.post(
        "/api/admin/higgsfield/generate",
        headers={"Authorization": f"Bearer {token}"},
        json={"model_id": "bytedance/seedream/v4/text-to-image", "prompt": "Abstract midnight tech scene"},
    )
    assert no_confirm.status_code == 400


def test_spa_deep_routes_served(client):
    for route in ["/", "/projects/cancer-prediction", "/projects/datasphere", "/resume", "/admin"]:
        res = client.get(route)
        assert res.status_code == 200
        assert b"<div id=\"root\">" in res.data
