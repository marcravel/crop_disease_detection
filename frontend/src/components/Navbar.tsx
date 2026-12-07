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

  const statusLabel = isOnline === null ? 'Connecting…' : isOnline ? 'Ready' : 'Offline';

  return (
    <header className="sticky top-0 z-50 glass-nav">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-3">

          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group min-w-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-brand-400 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-200 flex-shrink-0">
              <Leaf className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-white via-slate-200 to-brand-300 bg-clip-text text-transparent">
              Agrilens
            </span>
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-brand-500/20 text-brand-300 border border-brand-500/30'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Server status */}
          <div
            className="flex items-center space-x-2 px-3 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 text-xs flex-shrink-0"
            title={isOnline ? 'Analysis server is ready' : 'Analysis server is not reachable'}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                isOnline === null
                  ? 'bg-slate-500'
                  : isOnline
                  ? 'bg-emerald-400 shadow-[0_0_8px_#34d399]'
                  : 'bg-rose-500 shadow-[0_0_8px_#f43f5e]'
              }`}
            />
            <span className="text-slate-300">{statusLabel}</span>
          </div>
        </div>

        {/* Mobile navigation */}
        <nav className="md:hidden flex items-center justify-between gap-1 pb-2">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex-1 flex items-center justify-center space-x-1.5 px-2 py-2 rounded-lg text-xs font-medium ${
                  isActive
                    ? 'bg-brand-500/20 text-brand-300 border border-brand-500/30'
                    : 'text-slate-300 hover:bg-slate-800/50'
                }`}
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                <span className="truncate">{link.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
