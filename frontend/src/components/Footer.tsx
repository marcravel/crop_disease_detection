import React from 'react';
import { Leaf } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-20 border-t border-slate-800/80 bg-slate-950/60 py-8 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-3 text-center md:text-left">
        <div className="flex items-center space-x-2">
          <Leaf className="w-4 h-4 text-brand-400" />
          <span className="font-semibold text-slate-200">Agrilens</span>
          <span>· Prototype</span>
        </div>
        <p className="text-slate-500 max-w-md">
          Results are a decision aid, not a diagnosis. Confirm with a local agronomist before treating your crop.
        </p>
      </div>
    </footer>
  );
};
