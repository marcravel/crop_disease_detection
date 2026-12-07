'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ImageUploader } from '@/components/ImageUploader';
import { PredictionResult } from '@/components/PredictionResult';
import { DiseaseDetailCard } from '@/components/DiseaseDetailCard';
import { predictSingleImage } from '@/services/apiService';
import { SinglePredictionResponse, SavedHistoryItem } from '@/types';
import { Sparkles, ShieldCheck, Layers, Smartphone } from 'lucide-react';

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
        timestamp: new Date().toLocaleString('en-GB', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }),
      };
      historyList.unshift(newHistoryItem);
      localStorage.setItem('agrivision_history', JSON.stringify(historyList.slice(0, 20)));
    } catch (err: any) {
      console.error(err);
      setError(getErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-10">

      {/* Hero */}
      <div className="text-center space-y-4 max-w-3xl mx-auto pt-4">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-300 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-brand-400" />
          <span>AI LEAF DISEASE CHECK</span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
          Check your crop <span className="bg-gradient-to-r from-brand-400 via-emerald-300 to-teal-200 bg-clip-text text-transparent">from one leaf photo</span>
        </h1>
        <p className="text-sm sm:text-base text-slate-300">
          Upload a photo of a tomato, potato or bell pepper leaf. Agrilens names the most likely disease, shows how sure it is, and gives care advice.
        </p>
      </div>

      {/* Feature badges */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto">
        <div className="glass-card p-4 rounded-xl flex items-center space-x-3">
          <div className="w-10 h-10 rounded-lg bg-brand-500/20 text-brand-400 flex items-center justify-center flex-shrink-0">
            <Smartphone className="w-5 h-5" />
          </div>
          <div>
            <div className="text-sm font-bold text-white">Result in seconds</div>
            <div className="text-[11px] text-slate-400">Works from a phone browser</div>
          </div>
        </div>

        <Link href="/metrics" className="glass-card p-4 rounded-xl flex items-center space-x-3 hover:border-brand-500/50 transition-all cursor-pointer group">
          <div className="w-10 h-10 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <div className="text-sm font-bold text-white">96.1% on lab test photos</div>
            <div className="text-[11px] text-brand-300">How accurate is it? →</div>
          </div>
        </Link>

        <div className="glass-card p-4 rounded-xl flex items-center space-x-3">
          <div className="w-10 h-10 rounded-lg bg-teal-500/20 text-teal-400 flex items-center justify-center flex-shrink-0">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <div className="text-sm font-bold text-white">15 leaf conditions</div>
            <div className="text-[11px] text-slate-400">Tomato, potato, bell pepper</div>
          </div>
        </div>
      </div>

      {/* Upload */}
      <div className="max-w-3xl mx-auto">
        <ImageUploader onImageSelected={handleImageAnalysis} isLoading={isLoading} />
      </div>

      {/* Error */}
      {error && (
        <div role="alert" className="max-w-3xl mx-auto p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm text-center">
          {error}
        </div>
      )}

      {/* Result + advice */}
      {result && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-4">
          <PredictionResult result={result} />
          {result.disease_info && <DiseaseDetailCard info={result.disease_info} />}
        </div>
      )}

    </div>
  );
}
