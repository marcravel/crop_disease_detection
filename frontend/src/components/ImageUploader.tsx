'use client';

import React, { useState, useRef } from 'react';
import { UploadCloud, Image as ImageIcon, X, AlertCircle, Sparkles } from 'lucide-react';

interface ImageUploaderProps {
  onImageSelected: (file: File) => void;
  isLoading?: boolean;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageSelected, isLoading = false }) => {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const file = files[0];

    if (!file.type.startsWith('image/')) {
      setErrorMessage('Please choose a photo file (JPG or PNG).');
      return;
    }

    if (file.size > 15 * 1024 * 1024) {
      setErrorMessage('The photo is too large. Please use a photo smaller than 15 MB.');
      return;
    }

    setErrorMessage(null);
    setSelectedFile(file);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const clearSelection = () => {
    setSelectedFile(null);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
    setErrorMessage(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = () => {
    if (selectedFile) {
      onImageSelected(selectedFile);
    }
  };

  return (
    <div className="w-full">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/jpg"
        className="hidden"
        onChange={(e) => handleFiles(e.target.files)}
      />

      {!previewUrl ? (
        <div
          role="button"
          tabIndex={0}
          aria-label="Upload a leaf photo"
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              fileInputRef.current?.click();
            }
          }}
          className={`glass-card p-8 sm:p-10 rounded-2xl border-2 border-dashed transition-all duration-300 cursor-pointer text-center flex flex-col items-center justify-center space-y-4 ${
            dragActive
              ? 'border-brand-400 bg-brand-500/10 glow-emerald scale-[1.01]'
              : 'border-slate-700/80 hover:border-brand-500/50 hover:bg-slate-850/50'
          }`}
        >
          <div className="w-16 h-16 rounded-2xl bg-slate-800/80 flex items-center justify-center border border-slate-700">
            <UploadCloud className="w-8 h-8 text-brand-400" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">
              Take or upload a photo of one leaf
            </h3>
            <p className="text-sm text-slate-400 mt-1">
              JPG or PNG, up to 15 MB. Tip: one leaf, daylight, fill the frame.
            </p>
          </div>
        </div>
      ) : (
        <div className="glass-card p-4 sm:p-6 rounded-2xl space-y-5">
          <div className="relative rounded-xl overflow-hidden bg-slate-950 max-h-80 flex items-center justify-center border border-slate-800">
            <img
              src={previewUrl}
              alt="Selected leaf photo"
              className="max-h-80 w-auto max-w-full object-contain rounded-lg"
            />
            <button
              onClick={clearSelection}
              aria-label="Remove photo"
              title="Remove photo"
              className="absolute top-3 right-3 p-2 rounded-full bg-slate-900/80 text-slate-300 hover:text-white hover:bg-rose-600 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-1">
            <div className="flex items-center space-x-2 text-sm text-slate-300 min-w-0">
              <ImageIcon className="w-4 h-4 text-brand-400 flex-shrink-0" />
              <span className="font-mono truncate">{selectedFile?.name}</span>
              <span className="text-xs text-slate-500 flex-shrink-0">
                ({((selectedFile?.size || 0) / 1024 / 1024).toFixed(2)} MB)
              </span>
            </div>

            <button
              onClick={handleSubmit}
              disabled={isLoading}
              className="w-full sm:w-auto flex-shrink-0 flex items-center justify-center space-x-2 px-6 py-3 rounded-xl bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-500 hover:to-brand-400 text-white font-medium shadow-lg hover:shadow-brand-500/20 disabled:opacity-50 transition-all duration-200"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Checking the leaf…</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  <span>Analyse leaf</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {errorMessage && (
        <div role="alert" className="mt-4 p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center space-x-3 text-rose-300 text-sm">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}
    </div>
  );
};
