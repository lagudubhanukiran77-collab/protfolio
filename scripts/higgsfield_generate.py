"""CLI workflow for generating and saving portfolio visuals via the official Higgsfield API.

Usage:
  export HF_KEY="key_id:key_secret"
  python scripts/higgsfield_generate.py --slot hero-poster --model bytedance/seedream/v4/text-to-image
"""

from __future__ import annotations

import argparse
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))

from backend.higgsfield_service import (  # noqa: E402
    MODEL_CATALOG,
    download_and_save_asset,
    get_generation_status,
    submit_generation,
)

DEFAULT_PROMPTS = {
    "hero-poster": (
        "Cinematic futuristic 3D digital data environment on deep midnight navy background, "
        "floating translucent frosted-glass architectural planes, subtle electric blue and violet "
        "volumetric light rays, delicate data particle streams, editorial minimalism, no text."
    ),
    "hero-loop": (
        "Slow cinematic motion through a futuristic dark midnight navy glass data lattice, "
        "floating luminous blue and subtle violet data particles, seamless ambient lighting, no text."
    ),
    "project-cancer": (
        "Minimalist 3D healthcare analytics visualization on deep midnight navy background, "
        "translucent glass geometric cellular spheres connected by electric blue nodes and subtle violet wave contours, no text."
    ),
    "project-datasphere": (
        "Abstract 3D cloud platform architecture on near-black obsidian navy background, "
        "layered frosted glass modular planes with glowing electric blue fiber-optic pathways, no text."
    ),
    "project-coursehub": (
        "Abstract 3D knowledge graph on deep midnight navy canvas, cascading translucent frosted glass "
        "cards connected by luminous blue and soft violet light beams, minimalist luxury aesthetic, no text."
    ),
    "innovation-agrimind": (
        "Abstract 3D precision agriculture geospatial contour terrain on deep obsidian navy background, "
        "restrained electric cyan-blue telemetry lines and violet data nodes, no text."
    ),
}


def main():
    parser = argparse.ArgumentParser(description="Generate portfolio asset via official Higgsfield API")
    parser.add_argument("--slot", required=True, choices=list(DEFAULT_PROMPTS.keys()))
    parser.add_argument(
        "--model",
        default="bytedance/seedream/v4/text-to-image",
        choices=[m["id"] for m in MODEL_CATALOG],
    )
    parser.add_argument("--prompt", default=None)
    parser.add_argument("--aspect-ratio", default="16:9")
    parser.add_argument("--yes-paid", action="store_true", help="Confirm credit consumption")
    args = parser.parse_args()

    if not args.yes_paid:
        print("Refusing to submit without --yes-paid flag (Higgsfield API generations consume account credits).")
        sys.exit(2)

    prompt = args.prompt or DEFAULT_PROMPTS[args.slot]
    submission = submit_generation(model_id=args.model, prompt=prompt, aspect_ratio=args.aspect_ratio)
    req_id = submission["request_id"]
    print(f"Submitted job {req_id} to {args.model}. Polling status...")

    while True:
        status_info = get_generation_status(req_id)
        state = str(status_info["status"]).lower()
        print(f"  Status: {state}")
        if state in ("completed", "succeeded"):
            urls = status_info["asset_urls"]
            if not urls:
                raise RuntimeError(f"Job completed but no asset URL returned: {status_info}")
            target_dir = ROOT / "frontend" / "public" / ("media" if args.slot == "hero-loop" else "images")
            dest = download_and_save_asset(urls[0], target_dir, args.slot)
            print(f"Saved Higgsfield asset -> {dest}")
            break
        if state in ("failed", "error", "cancelled"):
            raise RuntimeError(f"Job ended with status={state}: {status_info}")
        time.sleep(3)


if __name__ == "__main__":
    main()
