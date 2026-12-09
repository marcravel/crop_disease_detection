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
    <div className="space-y-12 sm:space-y-16">
      {/* Minimalist Hero + Upload Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 lg:items-center lg:py-8 short:grid-cols-2 short:gap-8 short:items-center short:py-0">
        {/* Editorial Left Column */}
        <div className="lg:col-span-6 space-y-4 sm:space-y-5 short:space-y-3">
          <h1 className="font-serif font-light text-[40px] leading-[1.03] tracking-[-0.03em] sm:text-[56px] lg:text-[68px] short:text-[34px] text-forest-ink">
            Check your crop&apos;s health.
          </h1>

          <p className="text-base sm:text-[18px] short:text-[15px] text-sage-gray leading-[1.48] max-w-md">
            Take a photo of a leaf to identify possible diseases and get care recommendations.
          </p>

          <p className="field-tag text-sage-gray pt-1">
            Tomato · Potato · Bell pepper
          </p>
        </div>

        {/* Integrated Upload Right Column */}
        <div ref={uploaderRef} className="lg:col-span-6 scroll-mt-24">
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
          className="space-y-6 pt-4 scroll-mt-24 border-t border-mist"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-4">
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

          {/* Bottom action row */}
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
    </div>
  );
}
