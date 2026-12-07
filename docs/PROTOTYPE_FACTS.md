# PROTOTYPE FACTS: for the business document

**Rules:**
- Every line cites where it comes from.
- **MISSING** = the repo does not show it.
- **CONFLICT** = sources disagree.
- Where I measured something myself (6 Dec 2026), the source is `docs/BASELINE.md`.

## Model
- **Type:** ResNet-18 CNN, ImageNet-pretrained, final layer replaced by Dropout(0.3) + Linear for 15 classes. Sources: `src/model.py`, `src/train.py` (`--dropout` default 0.3).
- **Training setup:** Adam, lr 0.001, weight decay 1e-4, early stopping on validation loss, patience 3, batch 32, optional field-simulation augmentation (`--field-aug`). Sources: `src/train.py`, `src/dataset.py`.
- **Training run on record:** 9 epochs; best validation loss at epoch 6 (val_acc 0.9598). Sources: `results/training_log.csv`, `reports/staj1_report.md` (Day 16).
- **Served as:** ONNX (opset 12, input `1×3×224×224`), run with ONNX Runtime on CPU. Sources: `src/utils.py` (`export_model_formats`), `backend/app/services/onnx_service.py`.
- **Model file:** 44.7 MB, single-file ONNX. It is **not in the repo**: `checkpoints/` is gitignored (`.gitignore`).
- **Which weights are served:** since 7 Dec 2026, the documented checkpoint `best_crop_model.pth` (epoch 6, re-exported). Sources: `checkpoints/MODEL_SOURCE.txt`, `scripts/reexport_onnx.py`.
  - Verified 96.13% (PyTorch) and 96.32% (served ONNX) on the same 2,065-image test split (`docs/BASELINE.md`, update of 7 Dec).
  - The ONNX served before 7 Dec scored 63.7% on that split. It was probably different weights; it is kept in `checkpoints/previous_2026-08-24/` and no longer used.

## Data
- **Lab dataset:** PlantVillage, the subset with 3 crops (bell pepper, potato, tomato) and 15 classes. Sources: `results/plantvillage_metrics.json` (`class_to_idx`), `src/dataset.py`.
- **Split:** 80% train / 10% val / 10% test, random, seed 42. Source: `src/dataset.py`.
- **Dataset source URL, version and licence: MISSING.**
- **Field dataset:** PlantDoc, mapped to the same 15 class names. Sources: `src/setup_plantdoc.py`, `src/evaluate_plantdoc.py`.
  - PlantDoc does not have photos for every class. The local copy has test images for only some classes. Source: `docs/BASELINE.md` notes / backup folder.
  - **CONFLICT:** `.continue/rules/project-constraints.md` says to exclude `Tomato__Target_Spot`; `src/setup_plantdoc.py` maps it.

## Crops and diseases covered (15 classes)
Source: `backend/app/services/onnx_service.py` (`CLASS_NAMES`), `backend/app/services/disease_db.py`.
- **Bell pepper:** bacterial spot, healthy.
- **Potato:** early blight, late blight, healthy.
- **Tomato:** bacterial spot, early blight, late blight, leaf mould, Septoria leaf spot, two-spotted spider mite, target spot, yellow leaf curl virus, mosaic virus, healthy.
- **Advice per class:** symptoms, organic treatment, chemical treatment, prevention. Source: `backend/app/services/disease_db.py`.
  - It was written in Turkish and translated to English on 7 Dec 2026, with no new advice added.
  - The UI does not show the chemical treatment (decision D5).
  - **The source of this advice is MISSING** (no references in the file).

## Accuracy

| Claim | Value | Test size | Source | Status |
|---|---|---|---|---|
| PlantVillage test accuracy | **96.13%** | 2,065 images | `results/plantvillage_metrics.json` | Backed by a results file |
| PlantVillage macro F1 / weighted F1 | 0.940 / 0.961 | 2,065 | `results/plantvillage_metrics.json` | Backed |
| Weakest classes | Potato healthy recall 0.61 (n=18); Tomato mosaic virus precision 0.70 (n=33) | — | `results/plantvillage_metrics.json` | Backed |
| PlantDoc field photos, zero-shot | **26.47%** | 102 images | `results/plantdoc_baseline_metrics.json` | Backed |
| PlantDoc after fine-tuning | 26.47% (gain **0.0**) | 102 | `results/plantdoc_before_after.json` | Backed |
| Earlier model: lab accuracy | 99.27% | — | `LOGBOOK.md`, `reports/staj1_report.md`, `README.md` | **No results file.** Replaced by the 96.13% model. Do not use |
| Earlier model: field accuracy | 15.69% → 22.55% | 102 | `LOGBOOK.md`, `reports/staj1_report.md`, `README.md` | **No results file. Do not use** |
| "+10.78%" field gain | 15.69% → 26.47% | 102 | `frontend/src/app/metrics/page.tsx`, `LOGBOOK.md` | Compares two different models; not backed by a results file |
| `/metrics` page per-class table (~1.00 values, 99.3% weighted) | — | — | `frontend/src/app/metrics/page.tsx` | **CONFLICT** with `results/plantvillage_metrics.json` |
| Served ONNX model (since 7 Dec), same test split | 96.32% | 2,065 | `docs/BASELINE.md` (update 7 Dec) | Measured with the backend's own preprocessing |
| Old served ONNX (before 7 Dec), same test split | 63.68% | 2,065 | `docs/BASELINE.md` (update 7 Dec) | Replaced; do not use |

## How it was tested
- **Lab:** held-out 10% PlantVillage split, accuracy + per-class precision/recall/F1 + confusion matrix. Sources: `src/evaluate.py`, `results/confusion_matrix.png`.
- **Field:** PlantDoc test split, zero-shot, then fine-tuning of layer3, layer4 and fc for 5 epochs at lr 1e-4. Source: `src/finetune_plantdoc.py`.
  - **Method caveat:** the fine-tuning script measures test accuracy every epoch (`src/finetune_plantdoc.py`), so there is no separate validation set for it.
- **Speed:**
  - Old machine: 14.8 ms inference, ~35 ms round trip (`reports/staj2_report.md`).
  - This laptop, new model: 100 ms round trip at p50, 152 ms at p95 (`docs/BASELINE.md`, update 7 Dec).
  - The "<50 ms" claim in `README.md` does not hold here.
- **Confidence calibration: MISSING.**
- **Per-class PlantDoc results: MISSING.**

## Known limits
- **Lab vs field gap:** 96% on studio photos vs 26% on real field photos (102 images). Sources: `results/plantvillage_metrics.json`, `results/plantdoc_baseline_metrics.json`. The logbook explains it as background "shortcut learning" (`LOGBOOK.md`, Staj-I Day 12).
- **It always answers:** the model always returns one of the 15 classes, even for a non-plant image. There is no "unknown" class and no confidence threshold. Sources: `backend/app/services/onnx_service.py`; test in `docs/BASELINE.md`.
- **Only 3 crops** and 15 classes (`onnx_service.py`).
- **Small field test set:** 102 images (`results/plantdoc_baseline_metrics.json`).
- **Advice content:** the chemical advice names mancozeb, chlorothalonil and imidacloprid (`backend/app/services/disease_db.py`). Their EU approval status must be checked. It is hidden in the UI since 7 Dec, but the API still returns it.

## Feedback
- **From farmers, cooperatives, mentors or users: MISSING.** `LOGBOOK.md` and `LOGBOOK_STAJ2.md` contain only daily work notes and self-written "learnings". There is no record of user tests or outside feedback.
- The logbook names the target users as farmers and agricultural engineers, and notes that mobile-first design matters for farmers (`LOGBOOK_STAJ2.md`, Day 17). These are design intentions, not feedback.

## Privacy (today's code)
- Uploaded images are read into memory, processed and discarded. They are not written to disk and not logged. Source: `backend/app/api/v1/endpoints/predict.py`, `backend/app/services/onnx_service.py`.
- The server access log records the path, client IP and status only (uvicorn default). The filename is returned in the response.
- The browser keeps the last 20 **results** (no images) in localStorage. Source: `frontend/src/app/page.tsx`.
- No third-party services are called. Where images are processed after deployment depends on the host region: **choose an EU region** to support the "data stays in the EU" statement.
