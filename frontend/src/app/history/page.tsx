'use client';

import React from 'react';
import { HistoryTable } from '@/components/HistoryTable';

export default function HistoryPage() {
  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sage-leaf/[0.08] border border-mist text-olive-press field-tag">
          <span>DEVICE LOG · LOCAL STORAGE</span>
        </div>
        <h1 className="font-serif font-light text-[40px] sm:text-[54px] leading-[1.02] tracking-[-0.03em] text-forest-ink">
          History
        </h1>
        <p className="text-base text-sage-gray leading-relaxed max-w-2xl">
          Your past leaf checks on this device (last 20 results). Photos are not stored.
        </p>
      </div>

      <HistoryTable />
    </div>
  );
}
