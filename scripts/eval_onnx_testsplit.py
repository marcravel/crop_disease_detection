"""Score one or more ONNX files on the reproduced PlantVillage test split (seed 42),
using the same preprocessing as backend/app/services/onnx_service.py.
Usage: python scripts/eval_onnx_testsplit.py <PlantVillage_dir> <model1.onnx> [model2.onnx ...]
Needs torch + torchvision (for ImageFolder and random_split) + onnxruntime + pillow.
"""
import sys, collections, numpy as np, torch, onnxruntime as ort
from torchvision import datasets
from PIL import Image
DATA = sys.argv[1]; models = sys.argv[2:]
raw = datasets.ImageFolder(DATA, transform=None)
n = len(raw); tr = int(n * .8); va = int(n * .1); te = n - tr - va
g = torch.Generator(); g.manual_seed(42)
idx = torch.utils.data.random_split(raw, [tr, va, te], generator=g)[2].indices
M = np.array([0.485, 0.456, 0.406], np.float32); S = np.array([0.229, 0.224, 0.225], np.float32)
def prep(p):  # identical to backend/app/services/onnx_service.py preprocess_image
    im = Image.open(p).convert("RGB").resize((224, 224))
    return ((np.asarray(im, np.float32) / 255.0 - M) / S).transpose(2, 0, 1)
X = None
for m in models:
    s = ort.InferenceSession(m, providers=["CPUExecutionProvider"])
    ok = 0; per = collections.Counter(); confs_ok=[]; confs_bad=[]
    for st in range(0, len(idx), 64):
        b = idx[st:st+64]
        x = np.stack([prep(raw.samples[i][0]) for i in b]).astype(np.float32)
        lo = s.run(None, {"input": x})[0]
        e = np.exp(lo - lo.max(1, keepdims=True)); pr = e / e.sum(1, keepdims=True)
        for j, i in enumerate(b):
            y = raw.samples[i][1]; p = int(pr[j].argmax()); c = float(pr[j].max()) * 100
            if p == y: ok += 1; per[y] += 1; confs_ok.append(c)
            else: confs_bad.append(c)
    print(f"{m.split('/')[-1]} [{m}]: test acc {ok}/{len(idx)} = {ok/len(idx):.4f}")
    if len(models) == 1 or m == models[0]:
        tot = len(idx)
        for t in (50, 60, 70, 80):
            a = sum(c >= t for c in confs_ok); b_ = sum(c >= t for c in confs_bad)
            print(f"   confidence >= {t}%: shown {a+b_}/{tot} ({(a+b_)/tot:.1%}), accuracy among shown {a/max(1,a+b_):.4f}")
