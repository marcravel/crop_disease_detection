'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Camera, Upload, Image as ImageIcon, X, AlertCircle, ArrowRight } from 'lucide-react';

interface ImageUploaderProps {
  onImageSelected: (file: File) => void;
  onClear?: () => void;
  isLoading?: boolean;
  resetKey?: number;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({
  onImageSelected,
  onClear,
  isLoading = false,
  resetKey = 0,
}) => {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (resetKey > 0) {
      setSelectedFile(null);
      setPreviewUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return null;
      });
      setErrorMessage(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
      if (cameraInputRef.current) cameraInputRef.current.value = '';
    }
  }, [resetKey]);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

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
    if (cameraInputRef.current) cameraInputRef.current.value = '';
    onClear?.();
  };

  const handleSubmit = () => {
    if (selectedFile && !isLoading) {
      onImageSelected(selectedFile);
    }
  };

  return (
    <div className="w-full space-y-3">
      {/* Hidden inputs: rear camera on mobile + standard gallery/file picker */}
      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={(e) => handleFiles(e.target.files)}
      />
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/jpg,image/webp"
        className="hidden"
        onChange={(e) => handleFiles(e.target.files)}
      />

      {!previewUrl ? (
        <div className="specimen-card p-4 sm:p-6 space-y-5">
          {/* Card header */}
          <div className="flex items-center justify-between gap-2">
            <span className="field-tag text-olive-press">SPECIMEN INPUT</span>
            <span className="field-tag text-sage-gray">JPG · PNG · MAX 15 MB</span>
          </div>

          {/* Drop & capture plate */}
          <div
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            className={`relative rounded-[8px] border border-dashed transition-colors duration-150 p-5 sm:p-8 text-center flex flex-col items-center justify-center space-y-5 ${
              dragActive
                ? 'border-forest-ink bg-eucalyptus/40'
                : 'border-lichen bg-linen hover:border-sage-gray'
            }`}
          >
            {/* Subtle botanical frame registration corners */}
            <span aria-hidden="true" className="pointer-events-none absolute top-2.5 left-2.5 w-3 h-3 border-t border-l border-lichen" />
            <span aria-hidden="true" className="pointer-events-none absolute top-2.5 right-2.5 w-3 h-3 border-t border-r border-lichen" />
            <span aria-hidden="true" className="pointer-events-none absolute bottom-2.5 left-2.5 w-3 h-3 border-b border-l border-lichen" />
            <span aria-hidden="true" className="pointer-events-none absolute bottom-2.5 right-2.5 w-3 h-3 border-b border-r border-lichen" />

            <div className="w-12 h-12 rounded-full bg-bone border border-mist flex items-center justify-center">
              <Camera className="w-5 h-5 text-olive-press" strokeWidth={1.35} />
            </div>

            <div className="space-y-1.5 max-w-md">
              <h2 className="text-lg sm:text-xl font-normal tracking-[-0.015em] text-forest-ink">
                Take or upload a photo of one leaf
              </h2>
              <p className="text-sm text-sage-gray leading-relaxed">
                Tomato, potato, and bell pepper leaves are detected automatically — no crop selection required.
              </p>
            </div>

            {/* Mobile-first touch targets */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 w-full sm:w-auto pt-1">
              <button
                type="button"
                onClick={() => cameraInputRef.current?.click()}
                className="btn-primary-pill w-full sm:w-auto text-sm sm:text-[15px]"
              >
                <Camera className="w-4 h-4" strokeWidth={1.5} />
                <span>Take a leaf photo</span>
              </button>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="btn-ghost-pill w-full sm:w-auto text-sm sm:text-[15px]"
              >
                <Upload className="w-4 h-4" strokeWidth={1.5} />
                <span>Choose from gallery</span>
              </button>
            </div>

            <p className="hidden sm:block text-xs text-sage-mist">
              Or drag and drop an image file anywhere inside this frame
            </p>
          </div>

          {/* 3 concise field tips */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
            <div className="flex items-center gap-2 px-3 py-2 rounded-[6px] bg-linen border border-mist">
              <span className="field-tag text-[10px] text-sage-leaf">01</span>
              <span className="text-xs text-olive-press">One single leaf</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-2 rounded-[6px] bg-linen border border-mist">
              <span className="field-tag text-[10px] text-sage-leaf">02</span>
              <span className="text-xs text-olive-press">Even daylight, no glare</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-2 rounded-[6px] bg-linen border border-mist">
              <span className="field-tag text-[10px] text-sage-leaf">03</span>
              <span className="text-xs text-olive-press">Leaf fills the frame</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="specimen-card p-4 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <span className="field-tag text-olive-press">
              {isLoading ? 'PROCESSING SPECIMEN' : 'SPECIMEN PREVIEW'}
            </span>
            <button
              type="button"
              onClick={clearSelection}
              disabled={isLoading}
              aria-label="Remove photo"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-full text-xs text-sage-gray hover:text-crimson-specimen hover:bg-linen border border-transparent hover:border-mist transition-colors disabled:opacity-40"
            >
              <X className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span>Remove</span>
            </button>
          </div>

          {/* Image plate */}
          <div className="relative rounded-[8px] overflow-hidden bg-linen border border-mist min-h-[220px] max-h-[340px] flex items-center justify-center p-2">
            <img
              src={previewUrl}
              alt="Selected leaf photo"
              className="max-h-[320px] w-auto max-w-full object-contain rounded-[4px]"
            />

            {isLoading && (
              <div
                aria-live="polite"
                className="absolute inset-0 bg-linen/85 backdrop-blur-[2px] flex flex-col items-center justify-center p-6 text-center space-y-3"
              >
                <div className="w-48 h-1 bg-mist rounded-full overflow-hidden">
                  <div className="w-20 h-full bg-forest-ink rounded-full animate-specimen-scan" />
                </div>
                <span className="field-tag text-forest-ink">
                  Checking leaf against 15 classes…
                </span>
                <span className="text-xs text-sage-gray">
                  Running on-server ONNX inference in memory
                </span>
              </div>
            )}
          </div>

          {/* File details */}
          <div className="flex items-center justify-between gap-3 px-3 py-2 rounded-[6px] bg-linen border border-mist text-xs">
            <div className="flex items-center gap-2 min-w-0">
              <ImageIcon className="w-3.5 h-3.5 text-sage-leaf flex-shrink-0" strokeWidth={1.5} />
              <span className="font-mono text-forest-ink truncate">
                {selectedFile?.name}
              </span>
            </div>
            <span className="font-mono text-sage-gray flex-shrink-0">
              {((selectedFile?.size || 0) / 1024 / 1024).toFixed(2)} MB
            </span>
          </div>

          {/* Submit & Retake actions */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 pt-1">
            <button
              type="button"
              onClick={clearSelection}
              disabled={isLoading}
              className="btn-ghost-pill w-full sm:w-auto text-sm order-2 sm:order-1"
            >
              Choose another photo
            </button>

            <button
              type="button"
              onClick={handleSubmit}
              disabled={isLoading}
              className="btn-primary-pill w-full sm:w-auto text-sm sm:text-[15px] order-1 sm:order-2"
            >
              {isLoading ? (
                <>
                  <span className="w-4 h-4 border-2 border-linen border-t-transparent rounded-full animate-spin" />
                  <span>Checking the leaf…</span>
                </>
              ) : (
                <>
                  <span>Analyse leaf</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {errorMessage && (
        <div
          role="alert"
          className="p-4 rounded-[10px] bg-surface-glow border border-crimson-specimen shadow-subtle flex items-start gap-3 text-crimson-specimen text-sm"
        >
          <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" strokeWidth={1.5} />
          <span>{errorMessage}</span>
        </div>
      )}
    </div>
  );
};
