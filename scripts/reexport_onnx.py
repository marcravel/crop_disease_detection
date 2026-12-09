"""Re-export the served ONNX model from the documented PyTorch checkpoint and verify it.

Needs a separate env with CPU torch + torchvision + onnx + onnxruntime (not the backend venv).
Usage:
  python scripts/reexport_onnx.py <repo_root> <best_crop_model.pth> <PlantVillage_dir> <out.onnx>
It loads the checkpoint into src/model.py, re-creates the 80/10/10 split (seed 42, as src/dataset.py),
prints test accuracy (expected 0.9613), exports a single-file ONNX (opset 17) and compares outputs.
"""
import sys, os, time, json, io, collections
import numpy as np, torch, onnxruntime as ort
from torchvision import datasets, transforms
from PIL import Image
REPO, CKPT, DATA, OUT = sys.argv[1:5]
sys.path.insert(0, REPO)
from src.model import get_crop_disease_model
torch.set_num_threads(4)

ck = torch.load(CKPT, map_location="cpu", weights_only=False)
print("checkpoint keys:", [k for k in ck.keys()] if isinstance(ck, dict) else type(ck))
meta = {k: v for k, v in ck.items() if k not in ("model_state_dict", "optimizer_state_dict", "state_dict")}
print("metadata:", {k: (v if not isinstance(v, dict) or len(v) < 20 else f"<dict {len(v)}>") for k, v in meta.items()})
sd = ck.get("model_state_dict", ck.get("state_dict", ck))
model = get_crop_disease_model(num_classes=15, pretrained=False, dropout_prob=0.3)
print("load_state_dict:", model.load_state_dict(sd, strict=True))
model.eval()

# Reproduce split exactly as src/dataset.py
raw = datasets.ImageFolder(DATA, transform=None)
n = len(raw); tr = int(n * .8); va = int(n * .1); te = n - tr - va
g = torch.Generator(); g.manual_seed(42)
_, _, test = torch.utils.data.random_split(raw, [tr, va, te], generator=g)
idx = test.indices
print(f"dataset={n} test={len(idx)} classes_match={raw.classes == sorted(raw.classes)}")
sup = collections.Counter(raw.samples[i][1] for i in idx)
print("test support per class:", [sup[c] for c in range(15)])

tf = transforms.Compose([transforms.Resize((224, 224)), transforms.ToTensor(),
                         transforms.Normalize([0.485, 0.456, 0.406], [0.229, 0.224, 0.225])])
def torch_acc():
    ok = 0
    with torch.no_grad():
        for s in range(0, len(idx), 64):
            b = idx[s:s+64]
            x = torch.stack([tf(raw.loader(raw.samples[i][0])) for i in b])
            y = torch.tensor([raw.samples[i][1] for i in b])
            ok += (model(x).argmax(1) == y).sum().item()
    return ok / len(idx)
t = time.time(); acc_t = torch_acc(); print(f"PyTorch checkpoint test acc = {acc_t:.4f}  ({time.time()-t:.0f}s)")

# Export single-file ONNX (legacy exporter, same names/dynamic axes as src/utils.py)
dummy = torch.randn(1, 3, 224, 224)
torch.onnx.export(model, dummy, OUT, export_params=True, opset_version=17, do_constant_folding=True,
                  input_names=["input"], output_names=["output"],
                  dynamic_axes={"input": {0: "batch_size"}, "output": {0: "batch_size"}}, dynamo=False)
print("exported", OUT, os.path.getsize(OUT), "bytes; external data file present:", os.path.exists(OUT + ".data"))
with torch.no_grad():
    d = model(dummy).numpy()
s = ort.InferenceSession(OUT, providers=["CPUExecutionProvider"])
print("max |torch - onnx| on random input:", float(np.abs(s.run(None, {"input": dummy.numpy()})[0] - d).max()))
