'use client';

import React, { useState } from 'react';
import { DiseaseDetail } from '@/types';
import { ShieldAlert, Sprout, ShieldCheck, FileText } from 'lucide-react';

interface DiseaseDetailCardProps {
  info: DiseaseDetail;
}

// Chemical treatment advice is intentionally not shown (product approval differs by country).
export const DiseaseDetailCard: React.FC<DiseaseDetailCardProps> = ({ info }) => {
  const [activeTab, setActiveTab] = useState<'symptoms' | 'organic' | 'prevention'>('symptoms');

  if (info.is_healthy) {
    return (
      <div className="specimen-panel p-5 sm:p-6 md:p-7 space-y-5">
        <div className="flex items-center justify-between gap-2 pb-4 border-b border-mist">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-sage-leaf flex-shrink-0" strokeWidth={1.5} />
            <h3 className="text-xl sm:text-[22px] font-normal tracking-[-0.015em] text-forest-ink">
              Keep the plant healthy
            </h3>
          </div>
          <span className="field-tag text-[10px] text-sage-leaf">CARE GUIDE</span>
        </div>

        <p className="text-sm sm:text-[15px] text-sage-gray leading-relaxed">
          {info.description}
        </p>

        <div className="space-y-2.5">
          <h4 className="field-tag text-olive-press">Recommended care</h4>
          <ul className="trace-panel rounded-[6px] divide-y divide-mist">
            {info.prevention.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 p-3.5 text-sm text-forest-ink leading-relaxed">
                <span className="font-mono text-[11px] text-sage-leaf mt-0.5 flex-shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'symptoms', label: 'Symptoms', icon: FileText, count: info.symptoms.length },
    { id: 'organic', label: 'Organic treatment', icon: Sprout, count: info.organic_treatment.length },
    { id: 'prevention', label: 'Prevention', icon: ShieldAlert, count: info.prevention.length },
  ] as const;

  return (
    <div className="specimen-panel p-5 sm:p-6 md:p-7 space-y-5">
      <div className="space-y-1">
        <div className="field-tag text-sage-gray">FIELD CARE NOTES</div>
        <h3 className="text-xl sm:text-[22px] font-normal tracking-[-0.015em] text-forest-ink">
          What to do
        </h3>
        <p className="text-xs sm:text-sm text-sage-gray leading-relaxed">
          Care advice for {info.name_en}. Confirm with a local agronomist before treating.
        </p>
      </div>

      {/* Pill Tabs */}
      <div className="flex flex-wrap gap-2 pb-4 border-b border-mist" role="tablist">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-full text-xs font-medium transition-colors ${
                isActive
                  ? 'bg-forest-ink text-linen'
                  : 'bg-bone text-olive-press border border-mist hover:border-lichen'
              }`}
            >
              <Icon className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span>{tab.label}</span>
              {tab.count > 0 && (
                <span
                  className={`font-mono text-[10px] px-1.5 py-0.5 rounded-full ${
                    isActive
                      ? 'bg-linen/15 text-linen'
                      : 'bg-linen text-sage-gray border border-mist'
                  }`}
                >
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Tab content */}
      <div>
        {activeTab === 'symptoms' && (
          <div className="space-y-4">
            <p className="text-sm text-sage-gray leading-relaxed">{info.description}</p>
            <ul className="trace-panel rounded-[6px] divide-y divide-mist">
              {info.symptoms.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 p-3.5 text-sm text-forest-ink leading-relaxed">
                  <span className="font-mono text-[11px] text-sage-gray mt-0.5 flex-shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {activeTab === 'organic' && (
          <ul className="trace-panel rounded-[6px] divide-y divide-mist">
            {info.organic_treatment.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 p-3.5 text-sm text-forest-ink leading-relaxed">
                <Sprout className="w-4 h-4 text-sage-leaf mt-0.5 flex-shrink-0" strokeWidth={1.5} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        {activeTab === 'prevention' && (
          <ul className="trace-panel rounded-[6px] divide-y divide-mist">
            {info.prevention.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 p-3.5 text-sm text-forest-ink leading-relaxed">
                <ShieldCheck className="w-4 h-4 text-olive-press mt-0.5 flex-shrink-0" strokeWidth={1.5} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};
