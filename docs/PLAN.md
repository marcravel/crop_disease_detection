# PLAN: Agrilens demo (pitch Wed 16 Dec 2026)

**Goals, in order:**
1. Run it (done; see `docs/RUNBOOK.md`).
2. A credible, phone-first design.
3. Speed, robustness and clear errors.
4. A deployed version + a local fallback that works offline.

**Evidence:** `docs/BASELINE.md` (numbers) and `docs/PROTOTYPE_FACTS.md` (model claims).
The root `PLAN.md` is the old Staj-I plan and is left untouched.

## 0. What I found (short)
- **Stack:**
  - Backend: FastAPI + ONNX Runtime (CPU), entry point `backend/main.py`, routes under `/api/v1`.
  - Frontend: Next.js 14 App Router + Tailwind, all pages client-side, entry point `frontend/src/app/page.tsx`.
  - `src/` is the training code; it is not used at runtime.
- **Data flow:** phone/browser → `POST /api/v1/predict` (multipart) → image decoded in RAM → 224 px resize + ImageNet normalisation → ResNet-18 ONNX → top-3 + advice from `disease_db.py` → result cards; the result is saved in browser localStorage.
- **Top 5 problems:**
  1. **The served model looks wrong.** It scores 71% on a PlantVillage sample vs the 96.13% documented, and it confuses tomato with potato (`docs/BASELINE.md`). Preprocessing and class order are ruled out. The ONNX file is probably not the documented checkpoint.
  2. **Accuracy numbers conflict:** README/home page 99.27% / 22.55%, `/metrics` table ~100%, `results/` 96.13% / 26.47%.
  3. **Broken on a phone:** the page is 407 px wide on a 390 px screen and the **Analyse button is off screen**; the navbar overflows.
  4. **It always answers.** Any image gets a disease label, there is no "not sure" state, and after an error the old result stays visible.
  5. **Serving gaps:**
     - the model is not in git, so Docker builds fail;
     - the API URL is baked to `localhost` (a phone can't reach it);
     - corrupt file → HTTP 500 with internal text;
     - no upload size limit;
     - `/health` says healthy without a model;
     - CORS `*` with credentials;
     - status 440 typo.
- **Also:** the UI is Turkish and branded "AgriVision AI / Staj-II". The chemical advice names mancozeb, chlorothalonil and imidacloprid; check their EU status.
- **Privacy today:** images stay in RAM and are never stored or logged; results (no images) go to the browser's localStorage. After deployment, images are processed in the host's region.

## a) Design direction (phone-first, for farmers)
No frontend-design skill is available in this session; both options are written to be built with Tailwind in the existing components.

### Option A: "Field card" (recommended)
- **Look:**
  - light background (off-white), dark text, one Agrilens green accent;
  - large type (body text 17–18 px, buttons 52 px high);
  - one column, max-width 480 px, centred on desktop.
  - Readable in sunlight; prints well in the business document.
- **Upload screen:**
  - header with the Agrilens logo + "Leaf check";
  - one big primary button "📷 Take a photo of a leaf" (camera), and a secondary "Choose from gallery";
  - below, 3 tips with icons: *one leaf*, *daylight, no shadow*, *fill the frame*;
  - "Works for: tomato · potato · bell pepper".
- **Loading:** the photo preview with a soft overlay and "Checking the leaf…" plus a progress bar. The button is disabled.
- **Result screen:**
  - **Status band:**
    - green "Looks healthy";
    - red "Disease found: Late blight (tomato)";
    - amber "Not sure – please retake the photo" when confidence < threshold.
  - **Confidence** in words + number: "High confidence · 94%", with a simple bar; "Other possibilities" collapsed.
  - **"What to do now":** 3 short steps (first prevention/organic, then "ask your local advisor" for chemicals); full details collapsed.
  - Buttons: "Check another leaf" (primary), "Save" (history).
  - Small footer text: "Advice only. Confirm with an agronomist."
- **Empty state (history):** an illustration + "No checks yet – take your first leaf photo".
- **Error states**, each with one clear sentence + a retry button:
  - **no connection:** "No internet. Your photo is safe on this phone. Try again.";
  - **not an image / unreadable:** "We could not read this photo. Try a JPG or PNG.";
  - **too large:** rare, because photos are resized on the phone first;
  - **server busy or timeout after 15 s.**
  - The old result is always cleared on a new attempt.
- **Navigation:** on a phone, only Home + History, with Metrics behind an "About the model" link. Batch is hidden for the demo.

### Option B: "Refined dark dashboard"
- Keep today's dark glass style, fix the mobile overflow, add a hamburger menu, use the same result structure and states as Option A, and keep top-3 bars visible.
- **For:** less redesign work, and it looks "tech" to investors.
- **Against:** weaker outdoors and in print, less friendly for farmers, more visual noise.

**Recommendation: Option A.** The audience is framed as farmers and cooperatives, and trust comes from clarity and honesty (the "Not sure" state), not from effects.

## b) Optimisation list (ordered by impact, then effort)

| # | Change | Impact | Effort | Notes |
|---|---|---|---|---|
| 1 | Decide and fix which model file is served (see Decision D1) | Very high | Low–Med | Without it the live demo can mislabel tomato as potato |
| 2 | Fix the mobile layout: overflow, off-screen Analyse button, navbar | Very high | Low | Seen in `docs/BASELINE.md` |
| 3 | Show only backed numbers (`results/*.json`) in the UI and README | High | Low | Remove 99.27 / 22.55 / "+10.78" / the ~100% table |
| 4 | "Not sure" state below a confidence threshold (UI only); clear the old result on error | High | Low | Threshold to be set after D1, from a sample like the one in BASELINE |
| 5 | Same origin: Next static export (`output: 'export'`) served by FastAPI; API URL relative (`/api/v1`) | High | Med | One process, no CORS, works from a phone on the LAN, one-command offline run |
| 6 | Resize the photo on the phone to ~1024 px JPEG before upload | High | Low | Phone photos of 3–8 MB → ~200 KB; faster on 4G; less server time (1.4 MB image = 312 ms) |
| 7 | Server validation: max size (e.g. 10 MB), decode check → clear 400 messages; mapped UI errors; 15 s timeout | High | Low | Today a corrupt file gives a 500 with internal text |
| 8 | `/health` reports "degraded" when no model; 440 → 404; CORS limited to our origin, no credentials | Med | Low | |
| 9 | Inference off the event loop (sync `def` endpoint or threadpool) + one warm-up run at startup | Med | Low | Avoids the first-request delay; supports parallel users |
| 10 | Favicon (removes the console 404); heading order; contrast; compress the metrics PNGs (878 KB → about 150 KB WebP) | Low–Med | Low | Lighthouse findings |
| 11 | Remove unused dependencies (framer-motion, clsx, tailwind-merge); pin backend versions | Low | Low | Reproducible builds |

## c) Deployment
- **Needs:**
  - CPU only: a 45 MB ResNet-18, about 166 ms per image on this laptop;
  - RAM about 135 MB in use, so 512 MB–1 GB is enough;
  - a Docker image of python-slim + onnxruntime + model, probably 400–600 MB.
- **No GPU needed.**
- **With item 5 it is one container**, serving both the UI and the API.

### Option 1: Fly.io, Frankfurt region `fra` (recommended)
- **Cost:** shared-cpu-1x with 1 GB RAM is about $6.70/month if always on. Auto-stop makes it cheaper. Prices changed in 2026: check fly.io/pricing at signup.
- **Cold start:** with auto-stop, a few seconds to boot + about 3 s to load the app (`docs/BASELINE.md`). For demo week, keep 1 machine always running.
- **Region:** Frankfurt (EU).
- **Why:** `fly deploy` builds on Fly's remote builder from the local folder, so local Docker is not needed and the gitignored model file can be included. Check that flyctl uses `.dockerignore`, not `.gitignore`.
- **Main risk:** it needs a payment card; first-time setup takes about 1–2 h.

### Option 2: Render, Frankfurt region
- **Cost:** Starter $7/month, always on. The free tier sleeps after 15 min idle and takes about 1 min to wake: **not usable for a live demo** unless warmed just before.
- **Region:** Frankfurt (EU).
- **Main risk:** Render builds from the Git repo, but the model file is not in git. It needs Git LFS or a download step at build time (for example a private release asset).

### Offline fallback (must work without internet)
- **One command:** `.\run_local.ps1`. It will:
  1. check that `venv`, `checkpoints/` and the built UI exist (and build the UI if missing);
  2. start uvicorn on `0.0.0.0:8000`, serving the UI + API;
  3. open the browser at `http://localhost:8000`.
- **Phone:** connect the phone to the laptop's hotspot and open `http://<laptop-ip>:8000`.
- **Before the demo, with internet:** `venv` and `node_modules` must already be installed. Run the script once offline to prove it.
- **Last resort:** a 60-second screen recording of the flow + the screenshots.

## d) Schedule

| Day | Time | Work | Output |
|---|---|---|---|
| Mon 7 Dec | afternoon | Read these docs, take decisions D1–D7. Then: model fix (if D1 = yes), English strings + brand, Option A upload + result screens, mobile layout fix, honest numbers | Working Option A on localhost |
| Tue 8 Dec | 11:00–13:00 | Loading / error / "not sure" / empty states, 390 px check, **screenshots on phone + desktop** | **Milestone 1: screenshots by 13:00** |
| Tue 8 Dec | afternoon | Backend hardening (items 7–9), static export + same origin (item 5), `run_local.ps1` | One-command local run |
| Wed 9 Dec | before 18:00 | Fly.io account + deploy, test on phone over 4G | Public URL |
| Thu 10 Dec | after PCB task | Offline test with hotspot, write the 60 s demo script, pick 3 demo leaf images | Demo kit |
| Fri 11 Dec | if any time | 10-minute smoke test only | — |
| Sat 12 Dec | — | Two full rehearsals (online + offline), fix list, **code freeze** | **Milestone 2: deployed + rehearsed** |
| Sun 13 Dec | — | Off | — |
| Mon 14 Dec | — | Enclosure submission: no app work | — |
| Tue 15 Dec | evening | After the PCB task: 15-min smoke test of the URL + local fallback; charge the phone and laptop | Go / no-go |
| Wed 16 Dec | — | Pitch + live demo | — |

## e) Risks
1. **Wrong labels in the live demo** (model file issue; 26% on field photos). Fix D1. Demo with prepared, PlantVillage-style leaf photos, and say clearly that field accuracy is the next milestone.
2. **Venue Wi-Fi fails:** use the offline fallback via the hotspot.
3. **Cold start / sleeping host:** keep 1 machine running in demo week, and open the URL 5 minutes before.
4. **Numbers challenged by lecturers:** use only `results/` numbers, with the test-set sizes.
5. **Advice includes chemicals that may not be approved in the EU:** hide them or add "check local approval".
6. **"Data stays in the EU" claim:** true only if the EU region is chosen and no analytics or third-party scripts are added.
7. **Time:** PCB and enclosure deadlines on 10, 11, 14 and 15 Dec. The freeze on Sat 12 protects the demo.

## Decisions taken (7 Dec 2026)
- **D1 model:** yes. Re-exported from `best_crop_model.pth`. It now scores 96.32% on the test split and is served (`docs/BASELINE.md`).
- **D2 language:** the UI is English only.
- **D3 brand:** Agrilens.
- **D4 numbers:** Marc left this to Claude. Only the `results/` numbers are shown: 96.1% lab (2,065 images), F1 94.0%, 26.5% field (102 images). The 99.27 / 22.55 / +10.78 / "<50 ms" claims were removed from the UI.
- **D5 chemicals:** hidden in the UI.
- **D6 host:** open. Explained to Marc; needed before Wed 9 Dec.
- **D7 scope:** left to Claude. `/batch` is removed from the menu (the page still exists); Home, History and "About the model" stay.

Status: the problems "served model wrong", "numbers conflict" and "broken on a phone" are fixed. Still open: no "not sure" state; backend hardening (items 4, 7–9); single container; deployment.

## Decisions Marc must make (original list, 6 Dec)
- **D1 Model file.** The served ONNX appears not to be the 96.13% model.
  - May I re-export ONNX from the documented checkpoint `D:\BACKUP FROM GNOME\...\checkpoints\best_crop_model.pth` (24 Aug, matching `results/training_log.csv`), then re-measure on the PlantVillage test split?
  - This means no retraining, but it changes which weights are served.
  - It needs a CPU-only torch install (~200 MB) in a separate venv.
  - Alternative: keep the current file and demo only with images it gets right.
- **D2 Language:** English only (recommended for the class), Turkish, or both.
- **D3 Brand:** Agrilens (recommended) or AgriVision AI.
- **D4 Numbers:** only `results/` numbers in the UI and pitch (96.13% lab on 2,065 images; 26.47% field on 102 images)?
- **D5 Chemical advice:** hide it for the demo (recommended), or keep it with "check local approval"?
- **D6 Host:** Fly.io Frankfurt (needs a card, ~$7 for December) or Render Starter.
- **D7 Demo scope:** hide `/batch`, and keep `/history` and `/metrics` ("About the model")?

## f) For CLAUDE.md later
- **Run (Windows):** `venv\Scripts\python.exe -m uvicorn backend.main:app` with `PYTHONPATH=.`; frontend `npm run dev` / `npm run build && npm run start` in `frontend/`. Tests: `pytest backend\tests -q`.
- **Model:** `checkpoints/crop_disease_model.onnx` + `.onnx.data` (both needed, not in git, see RUNBOOK). Do not retrain or change `src/` without asking.
- **Structure:**
  - `backend/app/{api/v1/endpoints, services, schemas}`;
  - backend imports are absolute (`backend.app...`);
  - the class order in `onnx_service.CLASS_NAMES` must equal ImageFolder (sorted) order.
- **Numbers:** the only source of truth is `results/*.json`; never use logbook numbers.
- **Conventions:** branch `refactor/ui-deploy`, no commit or push without asking; UI strings in English; Tailwind `brand` palette in `frontend/tailwind.config.js`; API base URL from `NEXT_PUBLIC_API_URL`.
- **Do not edit:** `.cursor/`, `.continue/`, `.cursorignore`, `LOGBOOK*.md`, `reports/` (until the cleanup task).
