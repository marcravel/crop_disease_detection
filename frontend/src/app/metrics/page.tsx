'use client';

import React, { useState } from 'react';
import { BarChart3, ShieldCheck, Sun, Layers, FileText, Image as ImageIcon, Target } from 'lucide-react';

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
    <div className="space-y-10 max-w-6xl mx-auto pt-4">

      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-300 text-xs font-semibold">
          <BarChart3 className="w-3.5 h-3.5" />
          <span>ABOUT THE MODEL</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
          How accurate is Agrilens today?
        </h1>
        <p className="text-sm text-slate-300 max-w-3xl mx-auto leading-relaxed">
          A ResNet-18 image model, trained on the public PlantVillage leaf dataset (15 classes: tomato, potato, bell pepper).
          We report results on lab photos and, separately, on real field photos.
        </p>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-card p-5 rounded-2xl space-y-2 border-emerald-500/30">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Accuracy · lab photos</span>
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-3xl font-extrabold text-white font-mono">96.1%</div>
          <div className="text-[11px] text-emerald-400 font-medium">PlantVillage test set · 2,065 images</div>
        </div>

        <div className="glass-card p-5 rounded-2xl space-y-2 border-brand-500/30">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Average F1 over 15 classes</span>
            <Target className="w-4 h-4 text-brand-400" />
          </div>
          <div className="text-3xl font-extrabold text-brand-300 font-mono">94.0%</div>
          <div className="text-[11px] text-brand-400 font-medium">Macro average · same test set</div>
        </div>

        <div className="glass-card p-5 rounded-2xl space-y-2 border-amber-500/30">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Accuracy · real field photos</span>
            <Sun className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-3xl font-extrabold text-amber-300 font-mono">26.5%</div>
          <div className="text-[11px] text-amber-400 font-medium">PlantDoc test set · 102 images</div>
        </div>
      </div>

      {/* Lab vs field */}
      <div className="glass-card p-5 sm:p-6 md:p-8 rounded-2xl space-y-6">
        <div className="flex items-start space-x-3">
          <div className="p-3 rounded-xl bg-brand-500/20 text-brand-400 flex-shrink-0">
            <Layers className="w-6 h-6" />
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-white">From the lab to the field</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              On lab photos (one leaf, plain background) the model is right 96% of the time. On real field photos
              (mixed backgrounds, shadows, several leaves) it is right only about 1 time in 4. Closing this gap with
              field photos from farmers is our next milestone.
            </p>
          </div>
        </div>

        <div className="space-y-4 pt-2 border-t border-slate-800">
          <div className="space-y-1.5">
            <div className="flex justify-between gap-3 text-xs font-semibold text-slate-300">
              <span>Lab photos (PlantVillage, 2,065 images)</span>
              <span className="font-mono text-emerald-400">96.1%</span>
            </div>
            <div className="w-full h-3 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
              <div className="h-full bg-emerald-500 rounded-full" style={{ width: '96.13%' }} />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between gap-3 text-xs font-semibold text-slate-300">
              <span>Field photos (PlantDoc, 102 images)</span>
              <span className="font-mono text-amber-400">26.5%</span>
            </div>
            <div className="w-full h-3 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
              <div className="h-full bg-amber-500 rounded-full" style={{ width: '26.47%' }} />
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="space-y-6">
        <div className="flex flex-wrap gap-3 border-b border-slate-800 pb-3">
          <button
            onClick={() => setActiveTab('table')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === 'table'
                ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/20'
                : 'bg-slate-900/80 text-slate-400 hover:text-white'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Results per class (lab photos)</span>
          </button>

          <button
            onClick={() => setActiveTab('charts')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === 'charts'
                ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/20'
                : 'bg-slate-900/80 text-slate-400 hover:text-white'
            }`}
          >
            <ImageIcon className="w-4 h-4" />
            <span>Confusion matrix and training curves</span>
          </button>
        </div>

        {activeTab === 'table' ? (
          <div className="glass-card p-4 sm:p-6 rounded-2xl overflow-x-auto space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-bold text-white">Precision, recall and F1 for 15 classes</h3>
              <span className="text-xs font-mono text-slate-400">Test images: 2,065</span>
            </div>

            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-900/80 text-slate-400 uppercase font-mono border-b border-slate-800">
                <tr>
                  <th className="py-3 px-4">Class</th>
                  <th className="py-3 px-4 text-center">Precision</th>
                  <th className="py-3 px-4 text-center">Recall</th>
                  <th className="py-3 px-4 text-center">F1</th>
                  <th className="py-3 px-4 text-right">Images</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 font-mono">
                {PER_CLASS_METRICS.map((row) => (
                  <tr key={row.class_name} className="hover:bg-slate-850/50 transition-colors">
                    <td className="py-3 px-4 font-sans font-medium text-white">{pretty(row.class_name)}</td>
                    <td className="py-3 px-4 text-center">{pct(row.precision)}</td>
                    <td className={`py-3 px-4 text-center ${row.recall < 0.8 ? 'text-amber-400 font-bold' : ''}`}>{pct(row.recall)}</td>
                    <td className={`py-3 px-4 text-center ${row.f1 < 0.85 ? 'text-amber-400 font-bold' : 'text-brand-300'}`}>{pct(row.f1)}</td>
                    <td className="py-3 px-4 text-right text-slate-400">{row.support}</td>
                  </tr>
                ))}
                <tr className="bg-slate-900/90 font-bold text-white">
                  <td className="py-3.5 px-4 font-sans">Weighted average</td>
                  <td className="py-3.5 px-4 text-center">{pct(WEIGHTED_AVG.precision)}</td>
                  <td className="py-3.5 px-4 text-center">{pct(WEIGHTED_AVG.recall)}</td>
                  <td className="py-3.5 px-4 text-center text-brand-300">{pct(WEIGHTED_AVG.f1)}</td>
                  <td className="py-3.5 px-4 text-right text-slate-300">2,065</td>
                </tr>
              </tbody>
            </table>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-card p-4 sm:p-6 rounded-2xl space-y-4 text-center">
              <h3 className="text-base font-bold text-white">Confusion matrix (15 classes)</h3>
              <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-950 p-2">
                <img
                  src="/results/confusion_matrix.png"
                  alt="Confusion matrix of the 15 classes on the PlantVillage test set"
                  loading="lazy"
                  className="w-full h-auto object-contain rounded-lg"
                />
              </div>
              <p className="text-xs text-slate-400">
                Correct and wrong predictions per class on the lab test set.
              </p>
            </div>

            <div className="glass-card p-4 sm:p-6 rounded-2xl space-y-4 text-center">
              <h3 className="text-base font-bold text-white">Training curves</h3>
              <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-950 p-2">
                <img
                  src="/results/learning_curves.png"
                  alt="Training loss and validation accuracy per epoch"
                  loading="lazy"
                  className="w-full h-auto object-contain rounded-lg"
                />
              </div>
              <p className="text-xs text-slate-400">
                Training loss and validation accuracy per epoch. Training stopped early when validation loss stopped improving.
              </p>
            </div>
          </div>
        )}
      </div>

    </div>
  );
}
