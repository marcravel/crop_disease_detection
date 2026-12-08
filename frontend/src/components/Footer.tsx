import React from 'react';
import Link from 'next/link';
import { Leaf } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-20 sm:mt-24 bg-slate-hollow text-linen border-t border-forest-ink/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-12 py-12 sm:py-16 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="space-y-2 max-w-md">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-full border border-sage-mist/40 flex items-center justify-center">
                <Leaf className="w-3.5 h-3.5 text-eucalyptus" strokeWidth={1.35} />
              </span>
              <span className="text-base font-medium tracking-[-0.015em] text-linen">
                Agrilens
              </span>
              <span className="field-tag text-[10px] text-sage-mist">
                PROTOTYPE · 15 CLASSES
              </span>
            </div>
            <p className="text-sm text-eucalyptus/90 leading-relaxed">
              Phone-first leaf disease screening for tomato, potato, and bell pepper growers.
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
            <Link href="/" className="text-linen hover:text-eucalyptus transition-colors">
              Check a leaf
            </Link>
            <span className="text-sage-mist" aria-hidden="true">·</span>
            <Link href="/history" className="text-linen hover:text-eucalyptus transition-colors">
              History
            </Link>
            <span className="text-sage-mist" aria-hidden="true">·</span>
            <Link href="/metrics" className="text-linen hover:text-eucalyptus transition-colors">
              About the model
            </Link>
          </nav>
        </div>

        <div className="pt-6 border-t border-linen/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-sage-mist">
          <p>
            Results are a decision aid, not a diagnosis. Confirm with a local agronomist before treating your crop.
          </p>
          <p className="field-tag text-[10px] text-sage-mist">
            Images processed in memory · Never stored
          </p>
        </div>
      </div>
    </footer>
  );
};
