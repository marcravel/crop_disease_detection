'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Leaf, History, BarChart3 } from 'lucide-react';
import { getHealthStatus } from '@/services/apiService';

// The batch page (/batch) still exists but is not linked in the demo navigation.
const navLinks = [
  { href: '/', label: 'Check a leaf', icon: Leaf },
  { href: '/history', label: 'History', icon: History },
  { href: '/metrics', label: 'About the model', icon: BarChart3 },
];

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const [isOnline, setIsOnline] = useState<boolean | null>(null);

  useEffect(() => {
    getHealthStatus()
      .then((res) => setIsOnline(res.model_loaded))
      .catch(() => setIsOnline(false));
  }, []);

  const statusLabel = isOnline === null ? 'Connecting' : isOnline ? 'Ready' : 'Offline';

  return (
    <header className="sticky top-0 z-50 bg-linen/95 backdrop-blur-sm border-b border-mist pt-[env(safe-area-inset-top)]">
      <div className="max-w-[1120px] mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between h-16 short:h-12 gap-3">
          {/* Brand wordmark */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group min-w-0 py-1.5 rounded-full"
          >
            <span className="w-8 h-8 rounded-full border border-lichen bg-bone flex items-center justify-center flex-shrink-0 group-hover:border-forest-ink transition-colors">
              <Leaf className="w-4 h-4 text-olive-press" strokeWidth={1.35} />
            </span>
            <span className="text-[17px] font-medium tracking-[-0.02em] text-forest-ink">
              Agrilens
            </span>
            <span className="hidden sm:inline-block field-tag text-[10px] text-sage-gray border-l border-mist pl-2.5">
              Field Journal
            </span>
          </Link>

          {/* Desktop navigation */}
          <nav aria-label="Primary" className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3.5 py-1.5 rounded-full text-[13px] font-medium tracking-[0.01em] transition-colors ${
                    isActive
                      ? 'bg-eucalyptus/70 text-forest-ink'
                      : 'text-sage-gray hover:text-forest-ink hover:bg-bone'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Server status pill */}
          <div
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-bone border border-mist flex-shrink-0"
            title={isOnline ? 'Analysis server is ready' : 'Analysis server is not reachable'}
          >
            <span
              className={`w-2 h-2 rounded-full flex-shrink-0 ${
                isOnline === null
                  ? 'bg-sage-mist'
                  : isOnline
                  ? 'bg-sage-leaf'
                  : 'bg-crimson-specimen'
              }`}
            />
            <span className="field-tag text-[10px] text-olive-press">
              {statusLabel}
            </span>
          </div>
        </div>

        {/* Mobile navigation */}
        <nav
          aria-label="Mobile primary"
          className="md:hidden flex items-center justify-between gap-1.5 pb-3 pt-1 border-t border-mist/60"
        >
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex-auto min-h-[44px] flex items-center justify-center gap-1 px-2 py-2 min-w-0 rounded-full text-[11px] font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-forest-ink text-linen'
                    : 'bg-bone/70 text-olive-press border border-mist hover:border-lichen'
                }`}
              >
                <Icon className="w-3.5 h-3.5 flex-shrink-0" strokeWidth={1.5} />
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
