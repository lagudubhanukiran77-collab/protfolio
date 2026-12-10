"""Optimize visual assets and render a seamless, lightweight looping MP4 hero video."""

from pathlib import Path
import math
import cv2
import imageio_ffmpeg
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
BRAIN_DIR = Path(
    r"C:\Users\lagud\.gemini\antigravity\brain\8667f87a-65c0-4d12-8c07-67f7d4be5cb6"
)
IMG_OUT = ROOT / "frontend" / "public" / "images"
MEDIA_OUT = ROOT / "frontend" / "public" / "media"
IMG_OUT.mkdir(parents=True, exist_ok=True)
MEDIA_OUT.mkdir(parents=True, exist_ok=True)

ASSETS = {
    "hero_bg_1796911535131.jpg": ("hero-poster", (1600, 900)),
    "healthcare_analytics_thumbnail_1796911560779.jpg": ("project-cancer", (1280, 720)),
    "cloud_platform_architecture_1796911561269.jpg": ("project-datasphere", (1280, 720)),
    "knowledge_graph_thumbnail_1796911532797.jpg": ("project-coursehub", (1280, 720)),
    "precision_agri_geospatial_visual_1796911531451.jpg": ("innovation-agrimind", (1280, 720)),
}


def optimize_images():
    for src_name, (dest_stem, size) in ASSETS.items():
        src_path = BRAIN_DIR / src_name
        if not src_path.exists():
            raise FileNotFoundError(f"Missing generated asset: {src_path}")
        with Image.open(src_path) as im:
            im = im.convert("RGB")
            im_resized = im.resize(size, Image.Resampling.LANCZOS)
            webp_path = IMG_OUT / f"{dest_stem}.webp"
            jpg_path = IMG_OUT / f"{dest_stem}.jpg"
            im_resized.save(webp_path, "WEBP", quality=86, method=6)
            im_resized.save(jpg_path, "JPEG", quality=88, optimize=True)
            print(f"Optimized {dest_stem}: webp={webp_path.stat().st_size}B, jpg={jpg_path.stat().st_size}B")

    # Also optimize portrait copy as WebP while keeping original JPG untouched
    portrait_jpg = IMG_OUT / "bhanu-kiran-portrait.jpg"
    if portrait_jpg.exists():
        with Image.open(portrait_jpg) as pim:
            pim = pim.convert("RGB")
            pim.save(IMG_OUT / "bhanu-kiran-portrait.webp", "WEBP", quality=90, method=6)
            print("Saved WebP portrait:", (IMG_OUT / "bhanu-kiran-portrait.webp").stat().st_size)


def render_hero_video():
    """Render an 8-second 30fps seamless looping 1280x720 H.264 MP4 hero video."""
    poster_path = IMG_OUT / "hero-poster.jpg"
    base_bgr = cv2.imread(str(poster_path))
    w, h = 1280, 720
    base_bgr = cv2.resize(base_bgr, (w, h), interpolation=cv2.INTER_AREA)
    base_float = base_bgr.astype(np.float32)

    fps = 30
    duration_sec = 8
    total_frames = fps * duration_sec  # 240 frames -> exact 2*pi loop

    rng = np.random.default_rng(42)
    num_particles = 58
    px = rng.uniform(0.18 * w, 0.96 * w, num_particles)
    py = rng.uniform(0.08 * h, 0.92 * h, num_particles)
    pr = rng.uniform(1.1, 2.7, num_particles)
    p_amp_x = rng.uniform(8.0, 26.0, num_particles)
    p_amp_y = rng.uniform(6.0, 18.0, num_particles)
    p_phase = rng.uniform(0.0, 2.0 * math.pi, num_particles)
    p_freq = rng.choice([1, 2], size=num_particles, p=[0.7, 0.3])
    p_is_violet = rng.random(num_particles) > 0.62

    # Subtle ambient wave coordinates for analytical light ribbons
    xs = np.linspace(0, w - 1, w, dtype=np.float32)

    out_mp4 = MEDIA_OUT / "hero-loop.mp4"
    writer = imageio_ffmpeg.write_frames(
        str(out_mp4),
        (w, h),
        fps=fps,
        codec="libx264",
        pix_fmt_in="rgb24",
        pix_fmt_out="yuv420p",
        quality=None,
        bitrate="1900k",
        output_params=["-movflags", "+faststart", "-preset", "medium", "-crf", "24"],
    )
    writer.send(None)

    # Precompute center crop margins for seamless micro-breathing zoom
    pad_x = 18
    pad_y = 10
    big_base = cv2.resize(base_float, (w + 2 * pad_x, h + 2 * pad_y), interpolation=cv2.INTER_CUBIC)

    try:
        for f in range(total_frames):
            t = 2.0 * math.pi * (f / total_frames)  # exact 0..2pi seamless cycle

            # Seamless subtle pan + micro scale
            dx = pad_x + math.sin(t) * 6.0
            dy = pad_y + math.cos(t) * 3.5
            scale = 1.0 + 0.008 * (0.5 - 0.5 * math.cos(t))
            cx = (w + 2 * pad_x) * 0.5
            cy = (h + 2 * pad_y) * 0.5
            M = np.array(
                [
                    [scale, 0.0, (1.0 - scale) * cx - dx + pad_x],
                    [0.0, scale, (1.0 - scale) * cy - dy + pad_y],
                ],
                dtype=np.float32,
            )
            frame = cv2.warpAffine(
                big_base,
                M,
                (w + 2 * pad_x, h + 2 * pad_y),
                flags=cv2.INTER_LINEAR,
                borderMode=cv2.BORDER_REFLECT101,
            )[pad_y : pad_y + h, pad_x : pad_x + w].copy()

            # Soft ambient electric blue & violet breathing glow on the right half
            glow_layer = np.zeros_like(frame)
            blue_pulse = 0.82 + 0.18 * math.sin(t)
            violet_pulse = 0.80 + 0.20 * math.cos(t)

            cv2.circle(
                glow_layer,
                (int(w * 0.74 + math.sin(t) * 18), int(h * 0.42 + math.cos(t) * 12)),
                240,
                (int(48 * blue_pulse), int(28 * blue_pulse), int(10 * blue_pulse)),
                -1,
            )
            cv2.circle(
                glow_layer,
                (int(w * 0.62 + math.cos(t) * 14), int(h * 0.64 + math.sin(t) * 10)),
                210,
                (int(40 * violet_pulse), int(14 * violet_pulse), int(34 * violet_pulse)),
                -1,
            )
            glow_layer = cv2.GaussianBlur(glow_layer, (0, 0), sigmaX=75, sigmaY=75)
            frame = np.clip(frame + glow_layer * 0.55, 0, 255)

            # Subtle flowing analytical wave curve across lower right
            wave_layer = np.zeros_like(frame)
            y_curve1 = (
                h * 0.73
                + 18.0 * np.sin(xs * 0.0085 + t)
                + 9.0 * np.cos(xs * 0.017 - t)
            )
            y_curve2 = (
                h * 0.76
                + 14.0 * np.cos(xs * 0.0075 - t)
                + 7.0 * np.sin(xs * 0.015 + t)
            )
            mask_fade = np.clip((xs - w * 0.25) / (w * 0.55), 0.0, 1.0)
            pts1 = np.column_stack([xs, y_curve1]).astype(np.int32)
            pts2 = np.column_stack([xs, y_curve2]).astype(np.int32)
            cv2.polylines(wave_layer, [pts1], False, (160, 105, 40), 1, cv2.LINE_AA)
            cv2.polylines(wave_layer, [pts2], False, (175, 75, 115), 1, cv2.LINE_AA)
            wave_layer *= mask_fade[None, :, None]
            frame = np.clip(frame + wave_layer * 0.48, 0, 255)

            # Floating luminous data particles
            part_layer = np.zeros_like(frame)
            for i in range(num_particles):
                freq = p_freq[i]
                ph = p_phase[i]
                cx_p = int(px[i] + p_amp_x[i] * math.sin(freq * t + ph))
                cy_p = int(py[i] + p_amp_y[i] * math.cos(freq * t + ph))
                alpha = 0.35 + 0.55 * (0.5 + 0.5 * math.sin(t + ph))
                rad = max(1, int(round(pr[i])))
                if p_is_violet[i]:
                    color = (int(235 * alpha), int(130 * alpha), int(165 * alpha))
                else:
                    color = (int(250 * alpha), int(185 * alpha), int(85 * alpha))
                cv2.circle(part_layer, (cx_p, cy_p), rad + 2, (color[0] // 3, color[1] // 3, color[2] // 3), -1, cv2.LINE_AA)
                cv2.circle(part_layer, (cx_p, cy_p), rad, color, -1, cv2.LINE_AA)

            frame = np.clip(frame + part_layer, 0, 255).astype(np.uint8)
            frame_rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
            writer.send(frame_rgb.tobytes())
    finally:
        writer.close()

    size_mb = out_mp4.stat().st_size / (1024 * 1024)
    print(f"Rendered seamless hero video: {out_mp4} ({size_mb:.2f} MB)")


if __name__ == "__main__":
    optimize_images()
    render_hero_video()
