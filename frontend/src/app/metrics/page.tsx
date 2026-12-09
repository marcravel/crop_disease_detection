'use client';

import React, { useState } from 'react';
import { ShieldCheck, Sun, Layers, FileText, Image as ImageIcon, Target } from 'lucide-react';

// Source of every number on this page: results/plantvillage_metrics.json and
// results/plantdoc_baseline_metrics.json (see docs/PROTOTYPE_FACTS.md).
const PER_CLASS_METRICS = [
  { class_name: 'Pepper__bell___Bacterial_spot', precision: 0.953, recall: 0.964, f1: 0.959, support: 84 },
  { class_name: 'Pepper__bell___healthy', precision: 0.975, recall: 1.0, f1: 0.988, support: 158 },
  { class_name: 'Potato___Early_blight', precision: 1.0, recall: 0.962, f1: 0.981, support: 106 },
  { class_name: 'Potato___Late_blight', precision: 0.898, recall: 0.975, f1: 0.935, support: 118 },
  { class_name: 'Potato___healthy', precision: 1.0, recall: 0.611, f1: 0.759, support: 18 },
  { class_name: 'Tomato_Bacterial_spot', precision: 0.971, recall: 0.966, f1: 0.969, support: 207 },
  { class_name: 'Tomato_Early_blight', precision: 0.936, recall: 0.936, f1: 0.936, support: 109 },
  { class_name: 'Tomato_Late_blight', precision: 0.962, recall: 0.957, f1: 0.96, support: 186 },
  { class_name: 'Tomato_Leaf_Mold', precision: 0.968, recall: 0.968, f1: 0.968, support: 93 },
  { class_name: 'Tomato_Septoria_leaf_spot', precision: 0.956, recall: 0.972, f1: 0.964, support: 177 },
  { class_name: 'Tomato_Spider_mites_Two_spotted_spider_mite', precision: 0.994, recall: 0.879, f1: 0.933, support: 174 },
  { class_name: 'Tomato__Target_Spot', precision: 0.969, recall: 0.932, f1: 0.95, support: 132 },
  { class_name: 'Tomato__Tomato_YellowLeaf__Curl_Virus', precision: 0.973, recall: 0.994, f1: 0.984, support: 331 },
  { class_name: 'Tomato__Tomato_mosaic_virus', precision: 0.702, recall: 1.0, f1: 0.825, support: 33 },
  { class_name: 'Tomato_healthy', precision: 1.0, recall: 0.993, f1: 0.996, support: 139 },
];

const WEIGHTED_AVG = { precision: 0.964, recall: 0.961, f1: 0.961, support: 2065 };

const pretty = (name: string) => name.replace(/_+/g, ' ').trim();
const pct = (v: number) => `${(v * 100).toFixed(1)}%`;

export default function MetricsPage() {
  const [activeTab, setActiveTab] = useState<'table' | 'charts'>('table');

  return (
    <div className="space-y-10 sm:space-y-12 max-w-5xl mx-auto">
      {/* Header */}
      <div className="space-y-3 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sage-leaf/[0.08] border border-mist text-olive-press field-tag">
          <span>ABOUT THE MODEL · RESNET-18 ONNX</span>
        </div>
        <h1 className="font-serif font-light text-[40px] sm:text-[56px] leading-[1.02] tracking-[-0.03em] text-forest-ink">
          How accurate is Agrilens today?
        </h1>
        <p className="text-base text-sage-gray leading-relaxed">
          A ResNet-18 image model, trained on the public PlantVillage leaf dataset (15 classes: tomato, potato, bell pepper).
          We report results on lab photos and, separately, on real field photos.
        </p>
      </div>

      {/* KPI specimen cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="specimen-card p-5 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="field-tag text-sage-gray">ACCURACY · LAB PHOTOS</span>
            <ShieldCheck className="w-4 h-4 text-sage-leaf flex-shrink-0" strokeWidth={1.5} />
          </div>
          <div className="text-3xl font-mono font-normal tracking-tight text-forest-ink">
            96.1%
          </div>
          <div className="text-xs text-olive-press">
            PlantVillage test set · 2,065 images
          </div>
        </div>

        <div className="specimen-card p-5 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="field-tag text-sage-gray">AVERAGE F1 · 15 CLASSES</span>
            <Target className="w-4 h-4 text-deep-teal flex-shrink-0" strokeWidth={1.5} />
          </div>
          <div className="text-3xl font-mono font-normal tracking-tight text-forest-ink">
            94.0%
          </div>
          <div className="text-xs text-olive-press">
            Macro average · same test set
          </div>
        </div>

        <div className="specimen-card p-5 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="field-tag text-sage-gray">ACCURACY · FIELD PHOTOS</span>
            <Sun className="w-4 h-4 text-amber-pin flex-shrink-0" strokeWidth={1.5} />
          </div>
          <div className="text-3xl font-mono font-normal tracking-tight text-amber-pin">
            26.5%
          </div>
          <div className="text-xs text-olive-press">
            PlantDoc test set · 102 images
          </div>
        </div>
      </div>

      {/* Lab vs field comparison */}
      <div className="specimen-panel p-5 sm:p-7 space-y-6">
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-full bg-bone border border-mist flex items-center justify-center flex-shrink-0 text-olive-press">
            <Layers className="w-4 h-4" strokeWidth={1.5} />
          </div>
          <div className="space-y-1.5">
            <h2 className="text-xl sm:text-2xl font-normal tracking-[-0.02em] text-forest-ink">
              From the lab to the field
            </h2>
            <p className="text-sm text-sage-gray leading-relaxed">
              On lab photos (one leaf, plain background) the model is right 96% of the time. On real field photos
              (mixed backgrounds, shadows, several leaves) it is right only about 1 time in 4. Closing this gap with
              field photos from farmers is our next milestone.
            </p>
          </div>
        </div>

        <div className="space-y-4 pt-4 border-t border-mist">
          <div className="space-y-1.5">
            <div className="flex justify-between gap-3 text-xs font-medium text-forest-ink">
              <span>Lab photos (PlantVillage, 2,065 images)</span>
              <span className="font-mono text-sage-leaf">96.1%</span>
            </div>
            <div className="w-full h-2.5 bg-bone rounded-full overflow-hidden border border-mist">
              <div className="h-full bg-sage-leaf rounded-full" style={{ width: '96.13%' }} />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between gap-3 text-xs font-medium text-forest-ink">
              <span>Field photos (PlantDoc, 102 images)</span>
              <span className="font-mono text-amber-pin">26.5%</span>
            </div>
            <div className="w-full h-2.5 bg-bone rounded-full overflow-hidden border border-mist">
              <div className="h-full bg-amber-pin rounded-full" style={{ width: '26.47%' }} />
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="space-y-5">
        <div className="flex flex-wrap gap-2 border-b border-mist pb-3" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'table'}
            onClick={() => setActiveTab('table')}
            className={`inline-flex items-center gap-2 px-4 py-2 min-h-[42px] rounded-full text-xs font-medium transition-colors ${
              activeTab === 'table'
                ? 'bg-forest-ink text-linen'
                : 'bg-bone text-olive-press border border-mist hover:border-lichen'
            }`}
          >
            <FileText className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>Results per class (lab photos)</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'charts'}
            onClick={() => setActiveTab('charts')}
            className={`inline-flex items-center gap-2 px-4 py-2 min-h-[42px] rounded-full text-xs font-medium transition-colors ${
              activeTab === 'charts'
                ? 'bg-forest-ink text-linen'
                : 'bg-bone text-olive-press border border-mist hover:border-lichen'
            }`}
          >
            <ImageIcon className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>Confusion matrix and training curves</span>
          </button>
        </div>

        {activeTab === 'table' ? (
          <div className="specimen-card p-4 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base sm:text-lg font-medium text-forest-ink">
                Precision, recall and F1 for 15 classes
              </h3>
              <span className="field-tag text-[10px] text-sage-gray">
                TEST IMAGES: 2,065
              </span>
            </div>

            {/* Mobile per-class list */}
            <div className="sm:hidden trace-panel rounded-[6px] divide-y divide-mist">
              {PER_CLASS_METRICS.map((row) => (
                <div key={row.class_name} className="p-3.5 space-y-1.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-medium text-forest-ink">
                      {pretty(row.class_name)}
                    </span>
                    <span className="font-mono text-[11px] text-sage-gray flex-shrink-0">
                      n={row.support}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-xs font-mono pt-1">
                    <div>
                      <span className="text-sage-mist block text-[10px]">PREC</span>
                      <span className="text-forest-ink">{pct(row.precision)}</span>
                    </div>
                    <div>
                      <span className="text-sage-mist block text-[10px]">REC</span>
                      <span className={row.recall < 0.8 ? 'text-amber-pin font-semibold' : 'text-forest-ink'}>
                        {pct(row.recall)}
                      </span>
                    </div>
                    <div>
                      <span className="text-sage-mist block text-[10px]">F1</span>
                      <span className={row.f1 < 0.85 ? 'text-amber-pin font-semibold' : 'text-sage-leaf font-medium'}>
                        {pct(row.f1)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
              <div className="p-3.5 bg-bone space-y-1.5">
                <div className="flex items-baseline justify-between">
                  <span className="text-sm font-semibold text-forest-ink">Weighted average</span>
                  <span className="font-mono text-[11px] text-sage-gray">n=2,065</span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-xs font-mono pt-1">
                  <div>
                    <span className="text-sage-gray block text-[10px]">PREC</span>
                    <span>{pct(WEIGHTED_AVG.precision)}</span>
                  </div>
                  <div>
                    <span className="text-sage-gray block text-[10px]">REC</span>
                    <span>{pct(WEIGHTED_AVG.recall)}</span>
                  </div>
                  <div>
                    <span className="text-sage-gray block text-[10px]">F1</span>
                    <span className="text-sage-leaf font-semibold">{pct(WEIGHTED_AVG.f1)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Desktop table */}
            <div className="hidden sm:block trace-panel rounded-[6px] overflow-x-auto">
              <table className="w-full text-left text-xs text-forest-ink">
                <thead className="bg-bone text-sage-gray field-tag border-b border-mist">
                  <tr>
                    <th className="py-3 px-4 font-normal">Class</th>
                    <th className="py-3 px-4 text-center font-normal">Precision</th>
                    <th className="py-3 px-4 text-center font-normal">Recall</th>
                    <th className="py-3 px-4 text-center font-normal">F1</th>
                    <th className="py-3 px-4 text-right font-normal">Images</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-mist font-mono">
                  {PER_CLASS_METRICS.map((row) => (
                    <tr key={row.class_name} className="hover:bg-bone/50 transition-colors">
                      <td className="py-3 px-4 font-sans font-medium text-forest-ink">
                        {pretty(row.class_name)}
                      </td>
                      <td className="py-3 px-4 text-center">{pct(row.precision)}</td>
                      <td
                        className={`py-3 px-4 text-center ${
                          row.recall < 0.8 ? 'text-amber-pin font-semibold' : ''
                        }`}
                      >
                        {pct(row.recall)}
                      </td>
                      <td
                        className={`py-3 px-4 text-center ${
                          row.f1 < 0.85 ? 'text-amber-pin font-semibold' : 'text-sage-leaf font-medium'
                        }`}
                      >
                        {pct(row.f1)}
                      </td>
                      <td className="py-3 px-4 text-right text-sage-gray">{row.support}</td>
                    </tr>
                  ))}
                  <tr className="bg-bone font-semibold text-forest-ink">
                    <td className="py-3.5 px-4 font-sans">Weighted average</td>
                    <td className="py-3.5 px-4 text-center">{pct(WEIGHTED_AVG.precision)}</td>
                    <td className="py-3.5 px-4 text-center">{pct(WEIGHTED_AVG.recall)}</td>
                    <td className="py-3.5 px-4 text-center text-sage-leaf">
                      {pct(WEIGHTED_AVG.f1)}
                    </td>
                    <td className="py-3.5 px-4 text-right text-sage-gray">2,065</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="specimen-card p-4 sm:p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-medium text-forest-ink">
                  Confusion matrix (15 classes)
                </h3>
                <span className="field-tag text-[10px] text-sage-gray">PLATE 01</span>
              </div>
              <div className="rounded-[6px] overflow-hidden border border-mist bg-surface-glow p-2">
                <img
                  src="/results/confusion_matrix.png"
                  alt="Confusion matrix of the 15 classes on the PlantVillage test set"
                  loading="lazy"
                  className="w-full h-auto object-contain rounded-[4px]"
                />
              </div>
              <p className="text-xs text-sage-gray leading-relaxed">
                Correct and wrong predictions per class on the lab test set.
              </p>
            </div>

            <div className="specimen-card p-4 sm:p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-medium text-forest-ink">Training curves</h3>
                <span className="field-tag text-[10px] text-sage-gray">PLATE 02</span>
              </div>
              <div className="rounded-[6px] overflow-hidden border border-mist bg-surface-glow p-2">
                <img
                  src="/results/learning_curves.png"
                  alt="Training loss and validation accuracy per epoch"
                  loading="lazy"
                  className="w-full h-auto object-contain rounded-[4px]"
                />
              </div>
              <p className="text-xs text-sage-gray leading-relaxed">
                Training loss and validation accuracy per epoch. Training stopped early when validation loss stopped improving.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
