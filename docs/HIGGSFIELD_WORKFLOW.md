# Higgsfield AI Visual Production Workflow

Official Resources:
- **Platform:** https://higgsfield.ai/
- **Developer Console:** https://open.higgsfield.ai/
- **API Documentation:** https://docs.higgsfield.ai/

## Security & Cost Controls
1. **Server-Side Only:** `HF_KEY` (`<key_id>:<key_secret>`) or `HF_API_KEY` + `HF_API_SECRET` live strictly in backend environment variables (`.env` / Vercel Env Vars). Frontend JavaScript never receives or reads credentials.
2. **Admin-Only Studio:** Live API generation is restricted to `/admin` (authenticated via `ADMIN_STUDIO_PASSWORD` -> HMAC-signed session token) with explicit paid-credit confirmation before each request. Public website visitors never trigger API generation costs.
3. **Graceful Offline Fallback:** When Higgsfield API credentials are not configured, the portfolio seamlessly serves pre-generated static & looping WebP/MP4 creative assets (`frontend/public/images/*` and `frontend/public/media/hero-loop.mp4`) without blocking loading or functionality.

## Curated Visual Asset Matrix & Prompts

### 1. Cinematic Hero Background Video (`hero-loop.mp4` & `hero-poster.webp`)
- **Recommended Model:** `bytedance/seedance-2.5/text-to-video` (or `bytedance/seedream/v4/text-to-image` -> `bytedance/seedance-2.5/image-to-video`)
- **Aspect Ratio / Specs:** `16:9`, silent loop, H.264 `< 2.5 MB`, dark negative space on left for hero typography
- **Prompt:**
  > Cinematic futuristic 3D digital data visualization environment on a deep midnight navy near-black background (#040711), floating translucent frosted-glass architectural planes, soft electric blue (#3B82F6) and restrained violet (#8B5CF6) volumetric light beams, delicate glowing data particle streams drifting smoothly in slow motion, editorial minimalism, no text or faces.

### 2. Cancer Prediction Thumbnail (`project-cancer.webp`)
- **Recommended Model:** `bytedance/seedream/v4/text-to-image` (`2K`, `16:9`)
- **Prompt:**
  > Minimalist 3D healthcare analytics visualization on a deep midnight navy background, sculpted translucent glass geometric cellular spheres connected by fine glowing electric blue diagnostic nodes and subtle violet biometric wave contours, calm studio rim lighting, no text.

### 3. DataSphere Platform Thumbnail (`project-datasphere.webp`)
- **Recommended Model:** `bytedance/seedream/v4/text-to-image` (`2K`, `16:9`)
- **Prompt:**
  > Abstract 3D cloud platform architecture on near-black obsidian navy background, layered frosted glass modular planes arranged in perspective, delicate glowing electric blue fiber-optic data pathways, restrained indigo-violet ambient lighting, architectural precision, no text.

### 4. Course Hub Visual (`project-coursehub.webp`)
- **Recommended Model:** `higgsfield-ai/soul/standard` (`2K`, `16:9`)
- **Prompt:**
  > Abstract 3D digital learning knowledge graph on deep midnight navy canvas, cascading translucent glass cards connected by fine luminous blue and subtle violet light filaments, clean luxury editorial tech aesthetic, no text.

### 5. Agri-Mind Geospatial Visual (`innovation-agrimind.webp`)
- **Recommended Model:** `bytedance/seedream/v4/text-to-image` (`2K`, `16:9`)
- **Prompt:**
  > Abstract 3D precision agriculture geospatial data topography on deep obsidian navy background, flowing dark terraced field contours mapped with restrained electric cyan-blue telemetry grid lines and subtle violet botanical nodes, no text.

## Running the CLI Generator Manually
```bash
# Set credentials from https://open.higgsfield.ai/
export HF_KEY="your_key_id:your_key_secret"
python scripts/higgsfield_generate.py --slot project-datasphere --model bytedance/seedream/v4/text-to-image
```
