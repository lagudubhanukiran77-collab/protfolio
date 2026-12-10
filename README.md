# Bhanu Kiran — Personal Portfolio

Personal portfolio for **Bhanu Kiran**, Aspiring Data Analyst & B.Tech Data Science Student at Visakha Institute of Engineering and Technology (VIET, 2024–2028), pursuing a long-term trajectory in Data Engineering.

## Architecture
- **Frontend (`frontend/`)**: React 18, TypeScript, Vite, Tailwind CSS, Framer Motion, Three.js / React Three Fiber.
- **Backend (`backend/`)**: Python Flask REST API (`/api/contact` with validation, honeypot, timing check, rate limiting & SQLite persistence; `/api/resume/<pdf|docx>`; `/api/admin/*` protected Higgsfield Studio endpoints).
- **Higgsfield AI Workflow (`docs/HIGGSFIELD_WORKFLOW.md`, `scripts/higgsfield_generate.py`)**: Server-side-only integration with the official Higgsfield REST API (`https://api.higgsfield.ai`), paired with pre-generated dark WebP & looping H.264 MP4 creative assets when `HF_KEY` is not set.
- **Vercel Deployment (`vercel.json`, `api/index.py`)**: Ready for serverless Python + static React hosting.

## Local Development

1. **Backend (Flask)**
   ```bash
   pip install -r backend/requirements.txt
   copy .env.example .env
   python backend/app.py
   ```
   Backend listens on `http://127.0.0.1:5000`.

2. **Frontend (Vite Dev Server)**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   Frontend listens on `http://localhost:5173` and proxies `/api/*` to Flask.

3. **Production Build & Single-Server Preview**
   ```bash
   cd frontend && npm run build
   cd .. && python backend/app.py
   ```

## Testing
- **Backend API Suite:** `python -m pytest tests/test_backend.py -v`
- **End-to-End Browser & Visual Verification:** `python tests/e2e_verify.py`
"# protfolio" 
