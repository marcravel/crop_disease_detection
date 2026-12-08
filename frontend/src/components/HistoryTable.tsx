'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { SavedHistoryItem } from '@/types';
import { History, Trash2, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';

export const HistoryTable: React.FC = () => {
  const [history, setHistory] = useState<SavedHistoryItem[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('agrivision_history');
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse history from localStorage', e);
      }
    }
  }, []);

  const clearHistory = () => {
    localStorage.removeItem('agrivision_history');
    setHistory([]);
  };

  if (history.length === 0) {
    return (
      <div className="specimen-card p-8 sm:p-12 text-center space-y-5">
        <div className="w-14 h-14 rounded-full bg-linen border border-mist flex items-center justify-center mx-auto text-sage-gray">
          <History className="w-6 h-6" strokeWidth={1.35} />
        </div>
        <div className="space-y-1.5 max-w-sm mx-auto">
          <h2 className="text-xl font-normal tracking-[-0.015em] text-forest-ink">
            No checks yet
          </h2>
          <p className="text-sm text-sage-gray leading-relaxed">
            When you check a leaf photo, the result is saved here on this device. Photos are never stored.
          </p>
        </div>
        <div className="pt-1">
          <Link href="/" className="btn-primary-pill text-sm">
            <span>Check a leaf</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="specimen-card p-4 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <History className="w-4 h-4 text-sage-leaf" strokeWidth={1.5} />
          <h2 className="text-lg font-medium text-forest-ink">
            Past checks ({history.length})
          </h2>
        </div>
        <button
          type="button"
          onClick={clearHistory}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] rounded-full bg-linen border border-lichen hover:border-crimson-specimen text-olive-press hover:text-crimson-specimen text-xs font-medium transition-colors"
        >
          <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
          <span>Clear history</span>
        </button>
      </div>

      {/* Mobile card list */}
      <div className="sm:hidden trace-panel rounded-[6px] divide-y divide-mist">
        {history.map((item) => {
          const isHealthy =
            item.disease_info?.is_healthy ??
            item.top_prediction.class_name.toLowerCase().includes('healthy');
          const displayName =
            item.disease_info?.name_en || item.top_prediction.class_name.replace(/_+/g, ' ');
          return (
            <div key={item.id} className="p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full field-tag text-[10px] ${
                    isHealthy
                      ? 'bg-sage-leaf/15 text-olive-press border border-sage-leaf/40'
                      : 'bg-crimson-specimen/[0.07] text-crimson-specimen border border-crimson-specimen/40'
                  }`}
                >
                  {isHealthy ? (
                    <CheckCircle2 className="w-3 h-3" strokeWidth={1.5} />
                  ) : (
                    <AlertTriangle className="w-3 h-3" strokeWidth={1.5} />
                  )}
                  <span>{isHealthy ? 'Healthy' : 'Disease'}</span>
                </span>
                <span className="font-mono text-sm font-medium text-forest-ink">
                  {item.top_prediction.confidence.toFixed(1)}%
                </span>
              </div>

              <div className="text-sm font-medium text-forest-ink">{displayName}</div>

              <div className="flex items-center justify-between gap-3 text-[11px] font-mono text-sage-gray">
                <span className="truncate">{item.filename}</span>
                <span className="flex-shrink-0">{item.timestamp}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Tablet / Desktop trace table */}
      <div className="hidden sm:block trace-panel rounded-[6px] overflow-x-auto">
        <table className="w-full text-left text-xs text-forest-ink">
          <thead className="bg-bone text-sage-gray field-tag border-b border-mist">
            <tr>
              <th className="py-3 px-4 font-normal">Date</th>
              <th className="py-3 px-4 font-normal">Result</th>
              <th className="py-3 px-4 text-center font-normal">Confidence</th>
              <th className="py-3 px-4 font-normal">File</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-mist">
            {history.map((item) => {
              const isHealthy =
                item.disease_info?.is_healthy ??
                item.top_prediction.class_name.toLowerCase().includes('healthy');
              return (
                <tr key={item.id} className="hover:bg-bone/50 transition-colors">
                  <td className="py-3.5 px-4 font-mono text-sage-gray whitespace-nowrap">
                    {item.timestamp}
                  </td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium whitespace-nowrap ${
                        isHealthy
                          ? 'bg-sage-leaf/15 text-olive-press border border-sage-leaf/40'
                          : 'bg-crimson-specimen/[0.07] text-crimson-specimen border border-crimson-specimen/40'
                      }`}
                    >
                      {isHealthy ? (
                        <CheckCircle2 className="w-3 h-3" strokeWidth={1.5} />
                      ) : (
                        <AlertTriangle className="w-3 h-3" strokeWidth={1.5} />
                      )}
                      <span>
                        {item.disease_info?.name_en ||
                          item.top_prediction.class_name.replace(/_+/g, ' ')}
                      </span>
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-center font-mono font-medium text-forest-ink">
                    {item.top_prediction.confidence.toFixed(1)}%
                  </td>
                  <td className="py-3.5 px-4 font-mono text-sage-gray max-w-[200px] truncate">
                    {item.filename}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
