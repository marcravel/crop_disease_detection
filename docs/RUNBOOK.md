# RUNBOOK — Agrilens prototype (Windows, PowerShell)

Tested on 6 Dec 2026, Windows 10, Python 3.12.11, Node 24.14.1, npm 11.11.0. Docker is not installed, so these are the native commands.
Run everything from the repo root unless noted.

## Setup (once)
1. The model. Since 8 Dec 2026 it is in git, so a clone already has it.
   - The served file is `checkpoints/crop_disease_model.onnx` (one file, 44,727,359 bytes, SHA-256 `708a6bb4374070e0683dfecc4836a5eeb7282a6c1bc9ee2901425e047067de60`). It was re-exported on 7 Dec 2026 from the documented checkpoint; see `checkpoints/MODEL_SOURCE.txt`.
   - Everything else in `checkpoints/` stays gitignored.
   - **Do not** use the old ONNX pair from the backup folder. It scores 63.7% on the test split; it is kept in `checkpoints/previous_2026-08-24/`.
   - To rebuild it on another machine, you need a separate venv with CPU torch, torchvision, onnx and onnxruntime:
     ```powershell
     py -3.12 -m venv venv-export
     venv-export\Scripts\pip install torch torchvision --index-url https://download.pytorch.org/whl/cpu
     venv-export\Scripts\pip install onnx onnxruntime pillow numpy
     venv-export\Scripts\python scripts\reexport_onnx.py . "D:\BACKUP FROM GNOME\Code\Code\crop-disease-detector\checkpoints\best_crop_model.pth" "D:\BACKUP FROM GNOME\Code\Code\crop-disease-detector\data\PlantVillage" checkpoints\crop_disease_model.onnx
     ```
     Expected output: `PyTorch checkpoint test acc = 0.9613`.
   - To score any ONNX file on the test split:
     ```powershell
     venv-export\Scripts\python scripts\eval_onnx_testsplit.py "<PlantVillage dir>" checkpoints\crop_disease_model.onnx
     ```
     Expected: 0.9632.
2. Backend environment:
   ```powershell
   py -3.12 -m venv venv
   venv\Scripts\python.exe -m pip install --upgrade pip
   venv\Scripts\python.exe -m pip install -r backend\requirements.txt
   ```
   Do **not** install the root `requirements.txt`. It is the training environment (torch + CUDA, Linux packages).
3. Frontend:
   ```powershell
   cd frontend; npm ci; cd ..
   ```

## Run
- Backend, terminal 1. The API is on http://localhost:8000, with docs at `/docs`.
  ```powershell
  $env:PYTHONPATH='.'; venv\Scripts\python.exe -m uvicorn backend.main:app --host 0.0.0.0 --port 8000
  ```
  Check it: `Invoke-RestMethod http://localhost:8000/api/v1/health` should show `model_loaded: True`.
- Frontend, terminal 2, production mode. The UI is on http://localhost:3000.
  ```powershell
  cd frontend; npm run build; npm run start
  ```
  For editing, use `npm run dev` instead (hot reload).
- The UI calls `http://localhost:8000/api/v1` (set in `frontend/src/services/apiService.ts`). To change it, set `NEXT_PUBLIC_API_URL` **before** `npm run build`. A phone on the same network cannot use `localhost`.

## Test
- Unit/API tests: `$env:PYTHONPATH='.'; venv\Scripts\python.exe -m pytest backend\tests -q`
  Expected today: 3 passed, 1 skipped. The predict test needs `data/PlantVillage/...`, which is not in the repo.
- One real prediction, using an image from the backup dataset:
  ```powershell
  curl.exe -F "file=@D:\BACKUP FROM GNOME\Code\Code\crop-disease-detector\data\PlantVillage\Tomato_healthy\000146ff-92a4-4db6-90ad-8fce2ae4fddd___GH_HL Leaf 259.1.JPG;type=image/jpeg" http://localhost:8000/api/v1/predict
  ```
  Expected: `Tomato_healthy`, 100.0%.

## Stop
- Press `Ctrl+C` in each terminal.
- If they were started in the background:
  ```powershell
  Get-CimInstance Win32_Process -Filter "CommandLine like '%uvicorn%backend.main%' or CommandLine like '%next%start%'" | ForEach-Object { Stop-Process -Id $_.ProcessId }
  ```

## Not working today
- `docker-compose up`: Docker is not installed on this laptop (not tested).
- README "Option 1" uses Linux commands (`source venv/bin/activate`).
