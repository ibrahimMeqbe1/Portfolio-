'use client';

import React, { useEffect, useState } from 'react';
import { usePortfolioTheme } from './ThemeContext';
import {
  X,
  ExternalLink,
  RotateCw,
  Monitor,
  Tablet,
  Smartphone,
  Globe,
  Code2,
} from 'lucide-react';

interface LivePreviewModalProps {
  title: string;
  url: string;
  githubUrl?: string;
  onClose: () => void;
}

type ViewportMode = 'desktop' | 'tablet' | 'mobile';

export default function LivePreviewModal({
  title,
  url,
  githubUrl,
  onClose,
}: LivePreviewModalProps) {
  const { t } = usePortfolioTheme();
  const [viewport, setViewport] = useState<ViewportMode>('desktop');
  const [reloadKey, setReloadKey] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const widthClass =
    viewport === 'desktop'
      ? 'w-full'
      : viewport === 'tablet'
        ? 'w-[768px] max-w-full'
        : 'w-[390px] max-w-full';

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6 bg-slate-950/85 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-6xl h-[88vh] rounded-3xl border border-white/15 bg-slate-950 shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Browser Chrome Header */}
        <div className="px-4 sm:px-6 py-3.5 border-b border-white/10 bg-slate-900/90 flex flex-wrap items-center justify-between gap-3">
          {/* Left: Traffic Lights + Title */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="hidden sm:flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-rose-500/80" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
            </div>
            <div className="min-w-0">
              <div className="text-xs sm:text-sm font-bold text-white truncate max-w-[220px] sm:max-w-xs">
                {title}
              </div>
              <div className="text-[11px] font-mono text-slate-400 truncate max-w-[220px] sm:max-w-sm flex items-center gap-1">
                <Globe className="w-3 h-3 text-emerald-400 shrink-0" />
                <span className="truncate" dir="ltr">
                  {url}
                </span>
              </div>
            </div>
          </div>

          {/* Center: Viewport Switcher */}
          <div className="hidden md:flex items-center gap-1 p-1 rounded-xl bg-slate-950 border border-white/10">
            <button
              type="button"
              onClick={() => setViewport('desktop')}
              className={`p-2 rounded-lg transition-colors ${
                viewport === 'desktop'
                  ? 'bg-amber-400 text-slate-950'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="Desktop"
              aria-label="Desktop view"
            >
              <Monitor className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewport('tablet')}
              className={`p-2 rounded-lg transition-colors ${
                viewport === 'tablet'
                  ? 'bg-amber-400 text-slate-950'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="Tablet"
              aria-label="Tablet view"
            >
              <Tablet className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewport('mobile')}
              className={`p-2 rounded-lg transition-colors ${
                viewport === 'mobile'
                  ? 'bg-amber-400 text-slate-950'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="Mobile"
              aria-label="Mobile view"
            >
              <Smartphone className="w-4 h-4" />
            </button>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setLoading(true);
                setReloadKey((k) => k + 1);
              }}
              className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
              title={t.githubSec.reload}
              aria-label={t.githubSec.reload}
            >
              <RotateCw className="w-4 h-4" />
            </button>

            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 text-slate-200 hover:text-sky-400 text-xs font-bold transition-colors"
              >
                <Code2 className="w-3.5 h-3.5" />
                <span>{t.githubSec.cloneCode}</span>
              </a>
            )}

            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-400 text-slate-950 hover:bg-amber-300 text-xs font-bold transition-colors"
            >
              <span>{t.githubSec.openNewTab}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white hover:bg-rose-500/20 hover:text-rose-300 transition-colors"
              aria-label="Close preview"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Iframe Container */}
        <div className="flex-1 bg-slate-900/60 flex flex-col items-center justify-center p-2 sm:p-4 overflow-auto relative">
          {loading && (
            <div className="absolute inset-0 flex items-center justify-center bg-slate-950/70 z-10 pointer-events-none">
              <div className="flex flex-col items-center gap-3">
                <div className="w-9 h-9 rounded-full border-2 border-amber-400 border-t-transparent animate-spin" />
                <span className="text-xs font-mono text-amber-300">
                  {t.githubSec.previewTitle}...
                </span>
              </div>
            </div>
          )}

          <div
            className={`${widthClass} h-full rounded-2xl overflow-hidden border border-white/10 bg-white shadow-2xl transition-all duration-300`}
          >
            <iframe
              key={reloadKey}
              src={url}
              title={title}
              className="w-full h-full border-0"
              onLoad={() => setLoading(false)}
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            />
          </div>
        </div>

        {/* Subtle Footer Note */}
        <div className="px-4 py-2.5 border-t border-white/10 bg-slate-950 text-center text-[11px] text-slate-400">
          {t.githubSec.iframeNote}
        </div>
      </div>
    </div>
  );
}
