# BASELINE: before any change (6 Dec 2026)

- **Branch:** `refactor/ui-deploy`, created from `main` at `914baef`. No app code changed.
- **Machine:** this laptop. Windows 10, 4 logical CPUs, CPU only (no CUDA provider).
- **Stack:** Python 3.12.11, onnxruntime 1.32.0, FastAPI 0.165.2, uvicorn 0.55.0. Next.js 14.2.35, Node 24.14.1.
- **Measurement scripts:** these ran from the session scratchpad (outside the repo). Each method is described next to its number, so you can repeat it.

## Backend and model

| Metric | Value | How measured |
|---|---|---|
| Model files | `crop_disease_model.onnx` 97 KB + `.onnx.data` 44.8 MB | `Get-ChildItem checkpoints` |
| Import onnxruntime | 0.3 s warm, 1.3 s first time | `time.perf_counter()` around `import onnxruntime` |
| Model load (InferenceSession) | 0.15–0.16 s | `perf_counter()` around `ort.InferenceSession(path, CPU)` |
| API cold start → first `/health` 200 | 2.8 s | Stopwatch from `Start-Process uvicorn` until `/api/v1/health` answers |
| Raw inference, 1×3×224×224 | p50 90 ms, p95 168 ms (first run 80–100 ms) | 50 `session.run` calls on random input |
| `/predict` round trip, 224 px JPEG (15 KB) | p50 176 ms, p95 208 ms, max 356 ms | 20 × `curl.exe -w %{time_total}` on localhost |
| Server `latency_ms` (decode + preprocess + inference) | p50 166 ms, p95 203 ms | `latency_ms` field of the same 20 responses |
| `/predict` with a 4000×3000 JPEG (1.4 MB) | 330–400 ms round trip; server 312 ms | 3 × curl; larger images cost more decode/resize time |
| Backend memory after ~30 predictions | 135 MB working set, 210 MB private | `Get-Process` on the uvicorn PID |
| Tests | 3 passed, 1 skipped (test image missing) | `pytest backend\tests -q` |

The "<50 ms" claim in `README.md` and the home page is **not met** on this laptop. Server time is about 166 ms. `reports/staj2_report.md` reported 14.8 ms on the old Linux machine.

## Prediction sanity check (the model's behaviour; important)
- **Method:** 20 random images per class from the backup PlantVillage folder `D:\BACKUP FROM GNOME\...\data\PlantVillage` (300 images, seed 0), sent through the backend's own `onnx_service.predict`. These images include **training** images, so the true test accuracy should be the same or lower.
- **Result:** **213/300 = 71.0% correct**. The committed metric (`results/plantvillage_metrics.json`) is 96.13%.
  - Weak classes: Tomato Septoria 1/20, Tomato Early blight 3/20, Tomato Late blight 8/20 (often called *Potato* Late blight), Tomato mosaic 10/20, Tomato healthy 11/20, Tomato bacterial spot 11/20.
- **Ruled out as the cause:**
  - resize method: bicubic 102/150 vs bilinear 103/150;
  - class order: the backend list equals the sorted folder names, which is ImageFolder order.
- **Likely cause (not verified):** the ONNX file holds different weights from the 96.13% model. It was written at 13:38:58, after `best_plantdoc_model.pth` (13:38:19), so it may be the PlantDoc fine-tune. Checking this needs torch + `best_crop_model.pth`.
- **Confidence vs correctness on the same 300 images:**

  | Show the answer only if confidence ≥ | Images shown | Accuracy among shown |
  |---|---|---|
  | 50% | 266/300 | 76.7% |
  | 60% | 240/300 | 79.6% |
  | 70% | 224/300 | 83.9% |
  | 80% | 196/300 | 86.2% |

## Input edge cases (curl on `/api/v1/predict`)

| Input | Result |
|---|---|
| Synthetic non-leaf picture (blue background, yellow circle) | HTTP 200, "Pepper bell healthy" 44.9%. Any image gets a crop label. |
| Text bytes sent as `image/jpeg` | HTTP **500** `Inference error: cannot identify image file <_io.BytesIO ...>` (internal text leaks) |
| `.txt` as `text/plain` | HTTP 400, clear message |
| No file | HTTP 422 (FastAPI default) |
| `GET /disease/Foo` | HTTP **440** (should be 404) |
| CORS preflight from `https://evil.example` | Allowed, origin echoed with `allow-credentials: true` |

## Frontend

| Metric | Value | How measured |
|---|---|---|
| `next build` time | 44 s | Stopwatch |
| First-load JS | `/` 121 kB, `/batch` 109 kB, `/metrics` 91.4 kB, `/history` 89.7 kB, shared 87.3 kB | `next build` route table |
| Static assets | `public/results/confusion_matrix.png` 592 KB, `learning_curves.png` 286 KB | file sizes |
| HTML `/` | 20 KB; 82 ms localhost fetch | `Invoke-WebRequest` |
| Lighthouse mobile `/` | Perf 95, A11y 98, Best practices 96, SEO 100. FCP 0.8 s, LCP 2.5 s, TBT 180 ms, CLS 0, 148 KiB total | `npx lighthouse@12` (default mobile preset, headless Chrome) |
| Lighthouse mobile `/metrics` | Perf 92, A11y 93, BP 96, SEO 100. LCP 2.8 s, TBT 220 ms | same |
| Lighthouse flags | 404 in console (probably no favicon), heading order, low colour contrast on `/metrics`, render-blocking CSS, legacy JS | same |
| Phone page width at 390 px viewport | **page is 407 px wide**: horizontal scroll | Playwright (installed Chrome) `document.documentElement.scrollWidth` |
| "Analyse" button position on phone | x = 461 px on a 407 px page: **off screen** after a photo is chosen | Playwright `boundingBox()` |
| Page load on phone viewport | about 1.0–1.3 s to network idle (localhost) | Playwright `goto(..., networkidle)` |
| Click → result shown | 293–453 ms (localhost) | Playwright, Tomato Late blight image |
| End-to-end UI result | Tomato Late blight leaf shown as "Patates Geç Yaprak Yanıklığı / Potato Late Blight 63.1%" | Playwright screenshot |
| Request fails (network aborted) | Generic Turkish error "bağlantı hatası" appears, but the **old result stays on screen** below it | Playwright `route.abort` |

Screenshots of the current UI at 390 px are in the session scratchpad, not in the repo: `m_home.png`, `m_result.png`, `m_offline.png`.

---

## Update 7 Dec 2026: after the model re-export and the English UI
Changes made:
- The model was re-exported from the documented checkpoint (Decision D1).
- The UI is now English and branded Agrilens.
- The numbers shown come from `results/`.
- The chemical advice tab is hidden.
- Batch is removed from the menu.
- The phone layout was fixed.

The rest of the stack is unchanged.

| Metric | Before (6 Dec) | After (7 Dec) | How measured |
|---|---|---|---|
| Documented checkpoint `best_crop_model.pth` (epoch 6), PyTorch | — | **96.13%** on 2,065 test images, matching `results/plantvillage_metrics.json`. Per-class test counts match too. | `scripts/reexport_onnx.py` (reproduced 80/10/10 split, seed 42) |
| Served ONNX, test split, backend preprocessing | 63.68% (1315/2065), old file | **96.32% (1989/2065)**, new file | `scripts/eval_onnx_testsplit.py` |
| ONNX vs PyTorch output difference | — | max 9.5e-07 | random input, `reexport_onnx.py` |
| One image per class (15) via `/predict` | 9/15 correct | **15/15 correct** | curl, first file of each class folder |
| Model file | 97 KB graph + 44.8 MB `.onnx.data` | 44.7 MB single file (opset 17) | `Get-ChildItem checkpoints` |
| `/predict` round trip, 15 KB JPEG | p50 176 ms, p95 208 ms | **p50 100 ms, p95 152 ms** | 20 × curl |
| Tests | 3 passed, 1 skipped | 3 passed, 1 skipped | `pytest backend\tests -q` |
| Page width at 390 px | 407 px (horizontal scroll) | 390 px on `/`, `/metrics`, `/history` | Playwright `scrollWidth` |
| "Analyse" button on phone | off screen (x=461) | inside the screen, full width (x=33, w=324); a real click works | Playwright `boundingBox()` + click |
| Click → result (localhost) | 293–453 ms | 314–337 ms phone, 263 ms desktop | Playwright |
| Network failure | Turkish generic error, old result stays | "No connection to the analysis server…", old result cleared | Playwright `route.abort` |
| First-load JS `/` | 121 kB | 121 kB | `next build` |

**Confidence on the test split, with the new model** (input for a future "Not sure" threshold):

| Show the answer only if confidence ≥ | Answers shown | Accuracy among shown |
|---|---|---|
| 50% | 99.2% | 96.6% |
| 60% | 97.8% | 97.2% |
| 70% | 96.0% | 97.7% |
| 80% | 93.8% | 98.5% |

These numbers are for lab photos only. Field photos behave differently (26.5% accuracy, `results/plantdoc_baseline_metrics.json`).

The 6 Dec sample check above (71% on 300 random images) described the **old** ONNX file. It no longer applies.
