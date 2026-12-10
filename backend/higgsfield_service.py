"""Official Higgsfield AI API service wrapper (server-side only).

Uses official Higgsfield REST API:
  Base URL: https://api.higgsfield.ai
  Docs:     https://docs.higgsfield.ai/
  Console:  https://open.higgsfield.ai/
"""

from __future__ import annotations

import os
from pathlib import Path
from typing import Any
from urllib.parse import urlparse
import requests

HIGGSFIELD_API_BASE = "https://api.higgsfield.ai"

# Documented Higgsfield model catalog (never invent unverified endpoints).
MODEL_CATALOG: list[dict[str, Any]] = [
    {
        "id": "bytedance/seedream/v4/text-to-image",
        "label": "Seedream v4 — Text to Image",
        "media_type": "image",
        "aspect_ratios": ["16:9", "1:1", "9:16"],
        "resolutions": ["1K", "2K"],
        "cost_note": "Standard image generation credit tier; check open.higgsfield.ai billing before batch runs.",
    },
    {
        "id": "higgsfield-ai/soul/standard",
        "label": "Higgsfield Soul — Studio Image",
        "media_type": "image",
        "aspect_ratios": ["16:9", "1:1", "9:16"],
        "resolutions": ["1K", "2K"],
        "cost_note": "Studio aesthetic image generation; billed per image generation request.",
    },
    {
        "id": "bytedance/seedance-2.5/text-to-video",
        "label": "Seedance 2.5 — Text to Video",
        "media_type": "video",
        "aspect_ratios": ["16:9", "9:16"],
        "durations": [5, 10],
        "cost_note": "Video generation consumes significantly higher credits than still images (depends on duration).",
    },
    {
        "id": "bytedance/seedance-2.5/image-to-video",
        "label": "Seedance 2.5 — Image to Video",
        "media_type": "video",
        "aspect_ratios": ["16:9", "9:16"],
        "durations": [5, 10],
        "requires_image_url": True,
        "cost_note": "Animates an approved keyframe image; billed per video duration tier.",
    },
    {
        "id": "kling/v1/text-to-video",
        "label": "Kling v1 — Text to Video",
        "media_type": "video",
        "aspect_ratios": ["16:9", "9:16"],
        "durations": [5],
        "cost_note": "Video generation request; verify active balance in open.higgsfield.ai.",
    },
]

CATALOG_BY_ID = {m["id"]: m for m in MODEL_CATALOG}

PORTFOLIO_ASSET_SLOTS = {
    "hero-poster": "Hero Fallback / Video Poster",
    "hero-loop": "Hero Background Video (.mp4)",
    "project-cancer": "Cancer Prediction Thumbnail",
    "project-datasphere": "DataSphere Thumbnail",
    "project-coursehub": "Course Hub Thumbnail",
    "innovation-agrimind": "Agri-Mind Visual",
}


class HiggsfieldConfigError(RuntimeError):
    """Raised when server-side Higgsfield credentials are missing."""


class HiggsfieldAPIError(RuntimeError):
    """Raised when Higgsfield API returns an error or unexpected payload."""

    def __init__(self, message: str, status_code: int = 502):
        super().__init__(message)
        self.status_code = status_code


def get_auth_token() -> str:
    """Resolve Higgsfield Key:Secret solely from environment variables."""
    hf_key = os.getenv("HF_KEY", "").strip()
    if hf_key and ":" in hf_key:
        return hf_key

    key_id = os.getenv("HF_API_KEY", "").strip() or os.getenv("HF_API_KEY_ID", "").strip()
    key_secret = os.getenv("HF_API_SECRET", "").strip()
    if key_id and key_secret:
        return f"{key_id}:{key_secret}"

    raise HiggsfieldConfigError(
        "Higgsfield API credentials are not configured on the server. "
        "Set HF_KEY (or HF_API_KEY + HF_API_SECRET) in backend environment variables."
    )


def is_configured() -> bool:
    try:
        get_auth_token()
        return True
    except HiggsfieldConfigError:
        return False


def _headers() -> dict[str, str]:
    token = get_auth_token()
    return {
        "Authorization": f"Key {token}",
        "Content-Type": "application/json",
        "Accept": "application/json",
    }


def submit_generation(
    model_id: str,
    prompt: str,
    aspect_ratio: str = "16:9",
    resolution: str | None = None,
    duration: int | None = None,
    image_url: str | None = None,
) -> dict[str, Any]:
    if model_id not in CATALOG_BY_ID:
        raise ValueError(f"Unsupported or unverified model endpoint: {model_id}")

    model_spec = CATALOG_BY_ID[model_id]
    cleaned_prompt = (prompt or "").strip()
    if len(cleaned_prompt) < 8 or len(cleaned_prompt) > 1500:
        raise ValueError("Prompt must be between 8 and 1500 characters.")

    payload: dict[str, Any] = {"prompt": cleaned_prompt}
    if aspect_ratio in model_spec.get("aspect_ratios", []):
        payload["aspect_ratio"] = aspect_ratio
    if resolution and resolution in model_spec.get("resolutions", []):
        payload["resolution"] = resolution
    if duration and duration in model_spec.get("durations", []):
        payload["duration"] = duration
    if model_spec.get("requires_image_url"):
        if not image_url or not image_url.startswith(("https://", "http://")):
            raise ValueError("Selected image-to-video model requires a valid source image_url.")
        payload["image_url"] = image_url

    endpoint = f"{HIGGSFIELD_API_BASE}/{model_id}"
    try:
        resp = requests.post(endpoint, json=payload, headers=_headers(), timeout=30)
    except requests.RequestException as exc:
        raise HiggsfieldAPIError(f"Network error contacting Higgsfield API: {exc}", 503) from exc

    if resp.status_code >= 400:
        detail = _extract_error(resp)
        raise HiggsfieldAPIError(f"Higgsfield submission failed ({resp.status_code}): {detail}", resp.status_code)

    data = resp.json()
    return {
        "request_id": data.get("request_id") or data.get("id"),
        "status": data.get("status", "queued"),
        "model": model_id,
        "raw": data,
    }


def get_generation_status(request_id: str) -> dict[str, Any]:
    safe_id = (request_id or "").strip()
    if not safe_id or any(c in safe_id for c in ("/", "\\", "..", " ")):
        raise ValueError("Invalid request_id format.")

    endpoint = f"{HIGGSFIELD_API_BASE}/requests/{safe_id}/status"
    try:
        resp = requests.get(endpoint, headers=_headers(), timeout=20)
    except requests.RequestException as exc:
        raise HiggsfieldAPIError(f"Network error checking Higgsfield status: {exc}", 503) from exc

    if resp.status_code >= 400:
        detail = _extract_error(resp)
        raise HiggsfieldAPIError(f"Higgsfield status check failed ({resp.status_code}): {detail}", resp.status_code)

    data = resp.json()
    asset_urls: list[str] = []
    # Normalize output URL extraction across image/video payloads
    if isinstance(data.get("images"), list):
        for img in data["images"]:
            if isinstance(img, dict) and img.get("url"):
                asset_urls.append(img["url"])
    if isinstance(data.get("video"), dict) and data["video"].get("url"):
        asset_urls.append(data["video"]["url"])
    if isinstance(data.get("results"), dict):
        res = data["results"]
        if isinstance(res.get("images"), list):
            for img in res["images"]:
                if isinstance(img, dict) and img.get("url"):
                    asset_urls.append(img["url"])
        if isinstance(res.get("video"), dict) and res["video"].get("url"):
            asset_urls.append(res["video"]["url"])
        if isinstance(res.get("url"), str):
            asset_urls.append(res["url"])

    return {
        "request_id": safe_id,
        "status": data.get("status", "unknown"),
        "asset_urls": asset_urls,
        "raw": data,
    }


def cancel_generation(request_id: str) -> dict[str, Any]:
    safe_id = (request_id or "").strip()
    if not safe_id or any(c in safe_id for c in ("/", "\\", "..", " ")):
        raise ValueError("Invalid request_id format.")

    endpoint = f"{HIGGSFIELD_API_BASE}/requests/{safe_id}/cancel"
    try:
        resp = requests.post(endpoint, headers=_headers(), timeout=15)
    except requests.RequestException as exc:
        raise HiggsfieldAPIError(f"Network error cancelling job: {exc}", 503) from exc

    if resp.status_code >= 400:
        raise HiggsfieldAPIError(f"Higgsfield cancel failed ({resp.status_code}): {_extract_error(resp)}", resp.status_code)

    return {"request_id": safe_id, "status": "cancelled"}


def download_and_save_asset(remote_url: str, target_dir: Path, slot_key: str) -> Path:
    parsed = urlparse(remote_url)
    if parsed.scheme not in ("https",) or not parsed.netloc:
        raise ValueError("Only valid HTTPS remote asset URLs may be saved.")

    if slot_key not in PORTFOLIO_ASSET_SLOTS:
        raise ValueError("Unknown portfolio slot target.")

    target_dir.mkdir(parents=True, exist_ok=True)
    resp = requests.get(remote_url, timeout=60, stream=True)
    if resp.status_code >= 400:
        raise HiggsfieldAPIError(f"Could not download asset ({resp.status_code})", 502)

    content_type = resp.headers.get("Content-Type", "").lower()
    if "video/mp4" in content_type or remote_url.lower().endswith(".mp4"):
        ext = ".mp4"
    elif "image/webp" in content_type or remote_url.lower().endswith(".webp"):
        ext = ".webp"
    elif "image/png" in content_type or remote_url.lower().endswith(".png"):
        ext = ".png"
    else:
        ext = ".jpg"

    dest = target_dir / f"{slot_key}{ext}"
    total_bytes = 0
    max_bytes = 25 * 1024 * 1024  # 25MB safety cap
    with open(dest, "wb") as f:
        for chunk in resp.iter_content(chunk_size=65536):
            if chunk:
                total_bytes += len(chunk)
                if total_bytes > max_bytes:
                    dest.unlink(missing_ok=True)
                    raise ValueError("Downloaded asset exceeds 25MB safety limit.")
                f.write(chunk)
    return dest


def _extract_error(resp: requests.Response) -> str:
    try:
        payload = resp.json()
        if isinstance(payload, dict):
            return str(payload.get("detail") or payload.get("error") or payload.get("message") or resp.text[:200])
    except Exception:
        pass
    return resp.text[:200] or "Unknown API error"
