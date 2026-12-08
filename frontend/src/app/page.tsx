'use client';

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import { ImageUploader } from '@/components/ImageUploader';
import { PredictionResult } from '@/components/PredictionResult';
import { DiseaseDetailCard } from '@/components/DiseaseDetailCard';
import { predictSingleImage } from '@/services/apiService';
import { SinglePredictionResponse, SavedHistoryItem } from '@/types';
import { AlertCircle, ArrowRight, RotateCcw } from 'lucide-react';

const getErrorMessage = (err: any): string => {
  if (err?.response?.data?.detail && typeof err.response.data.detail === 'string') {
    return err.response.data.detail;
  }
  if (err?.response) {
    return 'The server could not analyse this photo. Please try again.';
  }
  return 'No connection to the analysis server. Check your internet connection and try again.';
};

export default function HomePage() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<SinglePredictionResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [resetKey, setResetKey] = useState(0);
  const uploaderRef = useRef<HTMLDivElement>(null);
  const resultRef = useRef<HTMLElement>(null);

  const handleImageAnalysis = async (file: File) => {
    setIsLoading(true);
    setError(null);
    setResult(null);
    try {
      const data = await predictSingleImage(file, 3);
      setResult(data);

      // Save to localStorage history (results only, no images)
      const savedHistory = localStorage.getItem('agrivision_history');
      const historyList: SavedHistoryItem[] = savedHistory ? JSON.parse(savedHistory) : [];
      const newHistoryItem: SavedHistoryItem = {
        ...data,
        id: Date.now().toString(),
        timestamp: new Date().toLocaleString('en-GB', {
          day: '2-digit',
          month: 'short',
          hour: '2-digit',
          minute: '2-digit',
        }),
      };
      historyList.unshift(newHistoryItem);
      localStorage.setItem('agrivision_history', JSON.stringify(historyList.slice(0, 20)));

      // Smoothly bring the result into view on mobile and desktop
      setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } catch (err: any) {
      console.error(err);
      setError(getErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  };

  const handleClear = () => {
    setResult(null);
    setError(null);
  };

  const handleAnalyzeAnother = () => {
    setResult(null);
    setError(null);
    setResetKey((k) => k + 1);
    uploaderRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="space-y-12 sm:space-y-16 lg:space-y-20">
      {/* Hero + Upload Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
        {/* Editorial Left Column */}
        <div className="lg:col-span-5 space-y-3.5 sm:space-y-5 lg:pt-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sage-leaf/[0.08] border border-mist text-olive-press field-tag">
            <span>FIELD LEAF CHECK</span>
            <span aria-hidden="true">→</span>
          </div>

          <h1 className="font-serif font-light text-[38px] leading-[1.02] tracking-[-0.03em] sm:text-[58px] lg:text-[72px] xl:text-[84px] text-forest-ink">
            Check your crop from one leaf photo
          </h1>

          <p className="text-[15px] sm:text-[18px] text-sage-gray leading-[1.48] max-w-xl">
            Upload or capture a photo of a tomato, potato, or bell pepper leaf. Agrilens names the most likely condition, shows model confidence, and outlines next-step care.
          </p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-0.5">
            <Link
              href="/metrics"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-olive-press border-b border-lichen hover:border-forest-ink pb-0.5 transition-colors"
            >
              <span>96.1% accuracy on lab test photos</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
            </Link>
            <span className="field-tag text-[10px] text-sage-mist">
              15 CLASSES · IN-MEMORY ONLY
            </span>
          </div>
        </div>

        {/* Specimen Uploader Right Column */}
        <div ref={uploaderRef} className="lg:col-span-7 scroll-mt-24">
          <ImageUploader
            onImageSelected={handleImageAnalysis}
            onClear={handleClear}
            isLoading={isLoading}
            resetKey={resetKey}
          />
        </div>
      </section>

      {/* Error State */}
      {error && (
        <div
          role="alert"
          className="p-4 sm:p-5 rounded-[10px] bg-surface-glow border border-crimson-specimen shadow-subtle flex items-start gap-3 text-crimson-specimen text-sm"
        >
          <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" strokeWidth={1.5} />
          <div className="space-y-1">
            <div className="field-tag text-[10px] text-crimson-specimen">ANALYSIS ERROR</div>
            <p className="text-forest-ink">{error}</p>
          </div>
        </div>
      )}

      {/* Diagnosis Result Section */}
      {result && (
        <section
          ref={resultRef}
          aria-label="Leaf diagnosis result"
          className="space-y-6 pt-2 scroll-mt-24 border-t border-mist"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-6">
            <div className="space-y-1">
              <div className="field-tag text-sage-leaf">SPECIMEN DIAGNOSIS REPORT</div>
              <h2 className="text-[28px] sm:text-[34px] leading-[1.16] tracking-[-0.02em] font-normal text-forest-ink">
                Analysis complete
              </h2>
            </div>

            <button
              type="button"
              onClick={handleAnalyzeAnother}
              className="btn-ghost-pill w-full sm:w-auto text-sm"
            >
              <RotateCcw className="w-4 h-4" strokeWidth={1.5} />
              <span>Analyse another leaf</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            <PredictionResult result={result} />
            {result.disease_info && <DiseaseDetailCard info={result.disease_info} />}
          </div>

          {/* Mobile-friendly bottom action row */}
          <div className="specimen-panel p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs sm:text-sm text-sage-gray">
              Saved automatically to this device&apos;s check history (last 20 results, no photos stored).
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 flex-shrink-0">
              <Link
                href="/history"
                className="btn-ghost-pill text-sm justify-center"
              >
                <span>View history</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </Link>
              <button
                type="button"
                onClick={handleAnalyzeAnother}
                className="btn-primary-pill text-sm justify-center"
              >
                <RotateCcw className="w-4 h-4" strokeWidth={1.5} />
                <span>Check another leaf</span>
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Specimen Metadata Strip */}
      <section aria-label="System overview" className="pt-2">
        <div className="specimen-card grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-mist overflow-hidden">
          <div className="p-5 sm:p-6 space-y-1.5">
            <div className="field-tag text-[10px] text-sage-gray">01 · RESPONSE</div>
            <div className="text-base font-medium text-forest-ink">Result in ~100 ms</div>
            <p className="text-xs text-sage-gray leading-relaxed">
              Runs in a phone or desktop browser; photos are processed in memory and discarded.
            </p>
          </div>

          <Link
            href="/metrics"
            className="p-5 sm:p-6 space-y-1.5 hover:bg-eucalyptus/35 transition-colors group"
          >
            <div className="field-tag text-[10px] text-sage-gray">02 · BENCHMARK</div>
            <div className="text-base font-medium text-forest-ink flex items-center gap-1.5">
              <span>96.1% lab test accuracy</span>
              <ArrowRight className="w-3.5 h-3.5 text-sage-gray group-hover:translate-x-0.5 transition-transform" strokeWidth={1.5} />
            </div>
            <p className="text-xs text-sage-gray leading-relaxed">
              Measured on 2,065 PlantVillage test photos. Field-photo gap explained honestly.
            </p>
          </Link>

          <div className="p-5 sm:p-6 space-y-1.5">
            <div className="field-tag text-[10px] text-sage-gray">03 · COVERAGE</div>
            <div className="text-base font-medium text-forest-ink">15 leaf conditions</div>
            <p className="text-xs text-sage-gray leading-relaxed">
              Covers tomato, potato, and bell pepper diseases plus healthy leaf checks.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
