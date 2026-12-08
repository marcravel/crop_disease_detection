'use client';

import React, { useState } from 'react';
import { predictBatchImages } from '@/services/apiService';
import { BatchPredictionResponse } from '@/types';
import { UploadCloud, CheckCircle2, AlertTriangle, Clock, AlertCircle, ArrowRight } from 'lucide-react';

export default function BatchPage() {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [batchResult, setBatchResult] = useState<BatchPredictionResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files).filter((f) => f.type.startsWith('image/'));
      setSelectedFiles(filesArray);
      setBatchResult(null);
      setError(null);
    }
  };

  const handleBatchAnalyze = async () => {
    if (selectedFiles.length === 0) return;
    setIsLoading(true);
    setError(null);
    try {
      const res = await predictBatchImages(selectedFiles, 3);
      setBatchResult(res);
    } catch (err: any) {
      console.error(err);
      setError(err.response?.data?.detail || 'The batch check failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sage-leaf/[0.08] border border-mist text-olive-press field-tag">
          <span>BATCH LEAF CHECK</span>
        </div>
        <h1 className="font-serif font-light text-[40px] sm:text-[54px] leading-[1.02] tracking-[-0.03em] text-forest-ink">
          Check several leaves at once
        </h1>
        <p className="text-base text-sage-gray leading-relaxed max-w-2xl">
          Upload several leaf photos from your field or greenhouse and get a result for each one.
        </p>
      </div>

      <div className="specimen-card p-5 sm:p-8 space-y-6 text-center">
        <label className="block cursor-pointer">
          <input
            type="file"
            multiple
            accept="image/jpeg,image/png,image/jpg"
            onChange={handleFileChange}
            className="hidden"
          />
          <div className="p-6 sm:p-8 border border-dashed border-lichen hover:border-forest-ink bg-linen rounded-[8px] transition-colors flex flex-col items-center justify-center space-y-3">
            <div className="w-11 h-11 rounded-full bg-bone border border-mist flex items-center justify-center">
              <UploadCloud className="w-5 h-5 text-olive-press" strokeWidth={1.35} />
            </div>
            <span className="text-base font-medium text-forest-ink">
              Choose several photos ({selectedFiles.length} selected)
            </span>
            <span className="text-xs text-sage-gray">
              Select multiple JPG or PNG leaf photos at once.
            </span>
          </div>
        </label>

        {selectedFiles.length > 0 && (
          <button
            type="button"
            onClick={handleBatchAnalyze}
            disabled={isLoading}
            className="btn-primary-pill w-full sm:w-auto text-sm"
          >
            {isLoading ? (
              <span>Checking the leaves…</span>
            ) : (
              <>
                <span>Analyse {selectedFiles.length} leaves</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </>
            )}
          </button>
        )}
      </div>

      {error && (
        <div
          role="alert"
          className="p-4 rounded-[10px] bg-surface-glow border border-crimson-specimen shadow-subtle flex items-start gap-3 text-crimson-specimen text-sm"
        >
          <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" strokeWidth={1.5} />
          <span>{error}</span>
        </div>
      )}

      {batchResult && (
        <div className="space-y-4 pt-2">
          <div className="specimen-panel p-4 flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm font-medium text-forest-ink">
              Done ({batchResult.total_images} photos)
            </span>
            <span className="inline-flex items-center gap-1.5 field-tag text-sage-gray">
              <Clock className="w-3.5 h-3.5 text-sage-leaf" strokeWidth={1.5} />
              <span>Total time: {Math.round(batchResult.total_latency_ms)} ms</span>
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {batchResult.predictions.map((pred, idx) => {
              const isHealthy =
                pred.disease_info?.is_healthy ??
                pred.top_prediction.class_name.toLowerCase().includes('healthy');
              return (
                <div key={idx} className="specimen-card p-5 space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs text-sage-gray font-mono">
                    <span className="truncate">{pred.filename}</span>
                    <span className="flex-shrink-0">{Math.round(pred.latency_ms)} ms</span>
                  </div>

                  <div className="flex items-start gap-3">
                    <div
                      className={`p-2 rounded-full border flex-shrink-0 ${
                        isHealthy
                          ? 'bg-sage-leaf/15 text-olive-press border-sage-leaf/40'
                          : 'bg-crimson-specimen/[0.07] text-crimson-specimen border-crimson-specimen/40'
                      }`}
                    >
                      {isHealthy ? (
                        <CheckCircle2 className="w-4 h-4" strokeWidth={1.5} />
                      ) : (
                        <AlertTriangle className="w-4 h-4" strokeWidth={1.5} />
                      )}
                    </div>
                    <div className="min-w-0">
                      <h2 className="text-base font-medium text-forest-ink">
                        {pred.disease_info?.name_en ||
                          pred.top_prediction.class_name.replace(/_+/g, ' ')}
                      </h2>
                      <span className="font-mono text-xs text-sage-gray">
                        Confidence: {pred.top_prediction.confidence.toFixed(1)}%
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
