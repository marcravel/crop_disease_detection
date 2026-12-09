'use client';

import React from 'react';
import { SinglePredictionResponse } from '@/types';
import { CheckCircle2, AlertTriangle, Clock, BarChart3, Info } from 'lucide-react';

interface PredictionResultProps {
  result: SinglePredictionResponse;
}

const prettyClassName = (name: string) => name.replace(/_+/g, ' ').trim();

const getConfidenceLabel = (confidence: number) => {
  if (confidence >= 80) return 'High confidence';
  if (confidence >= 50) return 'Moderate confidence';
  return 'Low confidence';
};

export const PredictionResult: React.FC<PredictionResultProps> = ({ result }) => {
  const { top_prediction, top_k_predictions, disease_info, latency_ms } = result;
  const isHealthy =
    disease_info?.is_healthy ?? top_prediction.class_name.toLowerCase().includes('healthy');
  const confidence = top_prediction.confidence;

  return (
    <div className="specimen-card p-5 sm:p-6 md:p-7 space-y-6">
      {/* Status tag + latency */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-5 border-b border-mist">
        <span
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full field-tag ${
            isHealthy
              ? 'bg-sage-leaf/15 text-olive-press border border-sage-leaf/40'
              : 'bg-crimson-specimen/[0.07] text-crimson-specimen border border-crimson-specimen/40'
          }`}
        >
          {isHealthy ? (
            <>
              <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span>LOOKS HEALTHY</span>
            </>
          ) : (
            <>
              <AlertTriangle className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span>
                DISEASE FOUND{disease_info?.severity ? ` · ${disease_info.severity}` : ''}
              </span>
            </>
          )}
        </span>

        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-linen border border-mist field-tag text-sage-gray">
          <Clock className="w-3 h-3 text-sage-leaf" strokeWidth={1.5} />
          <span>{Math.round(latency_ms)} ms</span>
        </span>
      </div>

      {/* Main diagnosis heading */}
      <div className="space-y-1.5">
        {disease_info?.crop_type && (
          <div className="field-tag text-sage-gray">
            CROP · {disease_info.crop_type}
          </div>
        )}
        <h3 className="text-[26px] sm:text-[30px] leading-[1.16] tracking-[-0.02em] font-normal text-forest-ink">
          {disease_info?.name_en || prettyClassName(top_prediction.class_name)}
        </h3>
      </div>

      {/* Confidence plate */}
      <div className="specimen-panel p-4 sm:p-5 space-y-3">
        <div className="flex items-end justify-between gap-4">
          <div className="space-y-0.5">
            <div className="field-tag text-sage-gray">MODEL CONFIDENCE</div>
            <div className="text-sm text-olive-press font-medium">
              {getConfidenceLabel(confidence)}
            </div>
          </div>
          <div className="text-3xl font-mono font-normal tracking-tight text-forest-ink">
            {confidence.toFixed(1)}%
          </div>
        </div>

        <div className="w-full h-2 bg-bone rounded-full overflow-hidden border border-mist">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              isHealthy ? 'bg-sage-leaf' : 'bg-crimson-specimen'
            }`}
            style={{ width: `${Math.max(Math.min(confidence, 100), 2)}%` }}
          />
        </div>

        {confidence < 70 && (
          <p className="flex items-start gap-2 text-xs text-amber-pin pt-1 leading-relaxed">
            <Info className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" strokeWidth={1.5} />
            <span>
              Confidence is below 70%. For best results, retake the photo in bright, even daylight with a single leaf filling the frame.
            </span>
          </p>
        )}
      </div>

      {/* Top-k differential log */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-medium text-forest-ink">
            <BarChart3 className="w-4 h-4 text-sage-gray" strokeWidth={1.5} />
            <span>Most likely results</span>
          </div>
          <span className="field-tag text-[10px] text-sage-mist">TOP {top_k_predictions.length}</span>
        </div>

        <div className="trace-panel rounded-[6px] divide-y divide-mist">
          {top_k_predictions.map((item, index) => {
            const isTop1 = index === 0;
            return (
              <div key={item.class_idx} className="p-3 sm:px-4 space-y-2">
                <div className="flex items-baseline justify-between gap-3 text-xs">
                  <div className="flex items-baseline gap-2.5 min-w-0">
                    <span className="font-mono text-[11px] text-sage-mist flex-shrink-0">
                      0{index + 1}
                    </span>
                    <span
                      className={`truncate ${
                        isTop1 ? 'font-medium text-forest-ink' : 'text-sage-gray'
                      }`}
                    >
                      {prettyClassName(item.class_name)}
                    </span>
                  </div>
                  <span
                    className={`font-mono flex-shrink-0 ${
                      isTop1 ? 'text-forest-ink font-medium' : 'text-sage-gray'
                    }`}
                  >
                    {item.confidence.toFixed(1)}%
                  </span>
                </div>

                <div className="w-full h-1.5 bg-bone rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      isTop1
                        ? isHealthy
                          ? 'bg-sage-leaf'
                          : 'bg-forest-ink'
                        : 'bg-lichen'
                    }`}
                    style={{ width: `${Math.max(item.confidence, 2)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
