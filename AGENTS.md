# AGENTS.md: handover note for AI coding agents

Read this first, then `docs/RUNBOOK.md`, `docs/PLAN.md`, `docs/PROTOTYPE_FACTS.md` and `docs/BASELINE.md`.
Written 8 Dec 2026, when the work moved from Claude Code to another tool.

## What this is
Agrilens: a phone-first web app. A farmer photographs one leaf and gets a disease check.
It is the live demo for a 5-minute startup pitch on **Wed 16 Dec 2026**.

- `backend/`: FastAPI + ONNX Runtime (CPU). Entry point `backend.main:app`; it needs `PYTHONPATH=.`. Routes are under `/api/v1`: `health`, `predict`, `predict-batch`, `disease`, `disease/{class}`.
- `frontend/`: Next.js 14 App Router, Tailwind, TypeScript. Every page is `'use client'`. The API base is `NEXT_PUBLIC_API_URL`, default `http://localhost:8000/api/v1`.
- `checkpoints/crop_disease_model.onnx`: the served model (ResNet-18, 15 PlantVillage classes: pepper, potato, tomato). It is tracked in git. Provenance: `checkpoints/MODEL_SOURCE.txt`.
- `src/`, `notebooks/`, `results/`, `reports/`: training code and results from the internship. They are not part of serving.

How to set up, run, test and stop on Windows: `docs/RUNBOOK.md`.

## Hard rules (from Marc, the owner)
1. **Branch:** work only on `refactor/ui-deploy`.
   - Never touch `main`.
   - Never push or commit without asking Marc.
2. **Never delete anything.**
   - Do not edit `.cursor/`, `.continue/`, `.cursorignore` or the logbooks (`LOGBOOK*.md`, root `PLAN.md`, `reports/`). Their cleanup is a later, separate task.
3. **Secrets:** never open or print `.env` files, API keys or credentials. If you find a committed secret, tell Marc; do not copy it.
4. **Never invent facts about the model or accuracy.**
   - Only `results/*.json` counts as a source.
   - For the pitch, the numbers are 96.1% on lab test photos (2,065 images, macro F1 94.0%) and 26.5% on real field photos (PlantDoc, 102 images).
   - Do not use 99.27%, 22.55%, "+10.78%" or "<50 ms". They come from an older model and no results file supports them.
5. **The model is out of scope.**
   - Do not retrain, re-export or swap the model.
   - Do not replace it with an LLM or vision API call (for example Gemini). The numbers above describe this ONNX model only.
   - Only the UI and the serving layer may change.
6. **Keep the app runnable at every step.** After a change, run the backend tests and a frontend build (see the runbook).

## Decisions already taken (details in `docs/PLAN.md`)
- The UI is **English only**. The brand is **Agrilens**.
- **Chemical treatment advice is hidden in the UI**, because some of the listed active ingredients may not be approved in the EU. The backend still returns it.
- `/batch` is not in the menu; the page still exists. The menu has: Check a leaf (`/`), History, About the model (`/metrics`).
- Hosting is **still open**. The options are Fly.io (Frankfurt, recommended) and Render Starter (Frankfurt). Both cost about $7 a month and need a payment card. Render's free plan sleeps, so it is not usable for the live demo.

## State on 8 Dec 2026
**Done**
- The correct model is served: 96.32% on the test split (the old file gave 63.68%).
- The UI is in English, with the Agrilens brand and honest numbers.
- Chemical advice is hidden.
- The 390 px phone layout is fixed.
- An old result is cleared when a request fails.
- The offline error is clear.

**Measured** (`docs/BASELINE.md`)
- About 100 ms per prediction (p50) on a laptop CPU.
- Lighthouse mobile scores are high.

**Open, in priority order** (`docs/PLAN.md` section b)
1. A "Not sure, retake the photo" state when confidence is low. Change only the UI threshold; the threshold table is in `docs/BASELINE.md`.
2. Backend hardening:
   - a size limit;
   - a corrupt image returns 400, not 500;
   - the 440 status typo in `backend/app/api/v1/endpoints/disease.py` becomes 404;
   - CORS without credentials;
   - an honest `/health`;
   - inference in a threadpool;
   - a warm-up inference at startup.
3. Resize images in the browser to about 1024 px before upload.
4. One container: a static Next export served by FastAPI, using a relative API URL.
5. `run_local.ps1` as the one-command offline fallback (a phone joins the laptop's hotspot).
6. Deploy to the host Marc chooses, then test on a phone over 4G.
7. The design pass, Option A "Field card" in `docs/PLAN.md`. Marc postponed it: "we will focus on the main UI and design later".

## Facts to keep straight
- The model labels *any* image as one of the 15 classes, even when the image is not a leaf. That is why item 1 matters.
- Field-photo accuracy is low (26.5%). For the demo, use clear single-leaf photos and say this honestly.
- Privacy: images are processed in memory, never saved, never logged. The browser keeps the last 20 results (not images) in localStorage under `agrivision_history`.
