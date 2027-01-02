'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  showcaseItems,
  getShowcaseShareUrl,
  ShowcaseMediaType,
} from '@/lib/showcase';
import { usePortfolioTheme } from './ThemeContext';
import {
  Globe,
  Presentation,
  Video,
  Image as ImageIcon,
  Copy,
  Check,
  ArrowUpRight,
  Layers,
  Sparkles,
} from 'lucide-react';

type HubFilter = 'all' | 'website' | 'presentation';

const accentTop = {
  amber: 'from-amber-500/20 via-slate-900 to-slate-950',
  emerald: 'from-emerald-500/20 via-slate-900 to-slate-950',
  sky: 'from-sky-500/20 via-slate-900 to-slate-950',
  violet: 'from-violet-500/20 via-slate-900 to-slate-950',
  rose: 'from-rose-500/20 via-slate-900 to-slate-950',
};

const mediaMeta: Record<
  ShowcaseMediaType,
  { icon: typeof Globe; label: { en: string; ar: string }; badgeClass: string }
> = {
  website: {
    icon: Globe,
    label: { en: 'Live Website', ar: 'موقع ويب حي' },
    badgeClass: 'text-emerald-300 bg-emerald-500/15 border-emerald-500/30',
  },
  pptx: {
    icon: Presentation,
    label: { en: 'PowerPoint (.pptx)', ar: 'عرض PowerPoint' },
    badgeClass: 'text-amber-300 bg-amber-500/15 border-amber-500/30',
  },
  slides: {
    icon: Layers,
    label: { en: '24-Slide Deck', ar: 'معرض 24 شريحة' },
    badgeClass: 'text-violet-300 bg-violet-500/15 border-violet-500/30',
  },
  video: {
    icon: Video,
    label: { en: 'Video', ar: 'فيديو' },
    badgeClass: 'text-rose-300 bg-rose-500/15 border-rose-500/30',
  },
  image: {
    icon: ImageIcon,
    label: { en: 'Visual Preview', ar: 'معاينة بصرية' },
    badgeClass: 'text-sky-300 bg-sky-500/15 border-sky-500/30',
  },
};

export default function ShowcaseHub() {
  const { language, isRtl } = usePortfolioTheme();
  const [filter, setFilter] = useState<HubFilter>('all');
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  const filtered = showcaseItems.filter((item) => {
    if (filter === 'all') return true;
    if (filter === 'website') return item.mediaType === 'website';
    return (
      item.mediaType === 'pptx' ||
      item.mediaType === 'slides' ||
      item.mediaType === 'video' ||
      item.mediaType === 'image' ||
      Boolean(item.pptxPath)
    );
  });

  const handleCopy = async (slug: string) => {
    try {
      await navigator.clipboard.writeText(getShowcaseShareUrl(slug));
      setCopiedSlug(slug);
      setTimeout(() => setCopiedSlug(null), 2200);
    } catch {
      // Clipboard not available
    }
  };

  return (
    <section
      id="showcase"
      className="py-24 relative z-10 bg-slate-950/70 light:bg-slate-100/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="reveal flex flex-col lg:flex-row items-start lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-violet-400 bg-violet-500/10 px-3 py-1 rounded-full inline-flex items-center gap-1.5 mb-3 border border-violet-500/20">
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                {language === 'ar'
                  ? 'مركز العروض والروابط المباشرة'
                  : 'Interactive Showcase & Share Links'}
              </span>
            </span>
            <h2 className="text-3xl sm:text-5xl font-serif font-extrabold text-white light:text-slate-900 leading-tight">
              {language === 'ar'
                ? 'مواقعي، عروض PowerPoint، ومشاريعي بروابط عرض خاصة'
                : 'Websites, Presentations & Media — Ready to View & Share'}
            </h2>
          </div>

          <p className="max-w-md text-sm text-slate-300 light:text-slate-700 leading-relaxed">
            {language === 'ar'
              ? 'كل مشروع أو عرض تقديمي أو تطبيق ويب له صفحة عرض مستقلة داخل معرض أعمالي، يمكنك تصفحه مباشرة أو نسخ رابط العرض الخاص به لمشاركته فوراً.'
              : 'Every website, PowerPoint presentation, and visual deliverable has its own dedicated view-only link inside this portfolio — ready to browse or share in one click.'}
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2.5 mb-10">
          {(
            [
              {
                key: 'all',
                label:
                  language === 'ar'
                    ? `الكل (${showcaseItems.length})`
                    : `All (${showcaseItems.length})`,
              },
              {
                key: 'website',
                label:
                  language === 'ar'
                    ? 'مواقع وتطبيقات حية'
                    : 'Live Websites & Apps',
              },
              {
                key: 'presentation',
                label:
                  language === 'ar'
                    ? 'عروض PowerPoint وشرائح'
                    : 'PowerPoint & Slide Decks',
              },
            ] as { key: HubFilter; label: string }[]
          ).map((tab) => {
            const active = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all ${
                  active
                    ? 'bg-gradient-btn text-slate-950 shadow-lg shadow-amber-500/20 scale-105'
                    : 'glass-panel text-slate-300 light:text-slate-700 hover:text-amber-400 border border-white/10'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Showcase Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => {
            const meta = mediaMeta[item.mediaType];
            const MediaIcon = meta.icon;
            const isCopied = copiedSlug === item.slug;

            return (
              <article
                key={item.slug}
                className="glass-panel rounded-3xl border border-white/10 overflow-hidden flex flex-col justify-between group hover:border-amber-400/40 transition-all duration-300 shadow-lg"
              >
                {/* Visual Top Preview */}
                <Link
                  href={`/showcase/${item.slug}`}
                  className="block relative aspect-[16/10] overflow-hidden bg-slate-950"
                >
                  {item.coverImage ? (
                    <>
                      <img
                        src={item.coverImage}
                        alt={item.title[language]}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                    </>
                  ) : (
                    <div
                      className={`w-full h-full bg-gradient-to-br ${accentTop[item.accent]} p-5 flex flex-col justify-between`}
                    >
                      <div className="flex items-center justify-between pt-8">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-rose-500/70" />
                          <span className="w-2.5 h-2.5 rounded-full bg-amber-500/70" />
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
                        </div>
                        <MediaIcon className="w-5 h-5 text-white/40 group-hover:text-amber-300 transition-colors" />
                      </div>

                      <div className="rounded-xl bg-slate-950/75 border border-white/10 px-3.5 py-2.5 font-mono text-[11px] text-slate-300 truncate backdrop-blur-md" dir="ltr">
                        /showcase/{item.slug}
                      </div>
                    </div>
                  )}

                  {/* Type Badge */}
                  <div className="absolute top-3.5 left-3.5 rtl:left-auto rtl:right-3.5 flex items-center gap-1.5 flex-wrap">
                    <span
                      className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-3 py-1 rounded-full border backdrop-blur-md ${meta.badgeClass}`}
                    >
                      <MediaIcon className="w-3.5 h-3.5" />
                      <span>{meta.label[language]}</span>
                    </span>
                    {item.mediaType === 'website' && item.pptxPath && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-full border backdrop-blur-md text-amber-300 bg-amber-500/15 border-amber-500/30">
                        <Presentation className="w-3 h-3" />
                        <span>+ PPTX</span>
                      </span>
                    )}
                  </div>
                </Link>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="text-[11px] font-mono text-slate-400 mb-1">
                      {item.date}
                    </div>
                    <h3 className="text-lg font-bold text-white light:text-slate-900 group-hover:text-amber-400 transition-colors leading-snug mb-2">
                      <Link href={`/showcase/${item.slug}`}>
                        {item.title[language]}
                      </Link>
                    </h3>
                    <p className="text-xs text-slate-400 light:text-slate-600 leading-relaxed line-clamp-3">
                      {item.description[language]}
                    </p>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-semibold text-slate-300 light:text-slate-700 bg-slate-900 light:bg-slate-200 px-2 py-0.5 rounded-md border border-white/5"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Actions: Open Showcase + Copy Share Link */}
                  <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-2">
                    <Link
                      href={`/showcase/${item.slug}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold transition-all shadow-sm"
                    >
                      <span>
                        {language === 'ar' ? 'فتح صفحة العرض' : 'Open Showcase'}
                      </span>
                      <ArrowUpRight
                        className={`w-3.5 h-3.5 ${isRtl ? 'rotate-270' : ''}`}
                      />
                    </Link>

                    <button
                      type="button"
                      onClick={() => handleCopy(item.slug)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold border transition-all ${
                        isCopied
                          ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
                          : 'bg-slate-900 light:bg-slate-200 border-white/10 text-slate-300 light:text-slate-700 hover:border-amber-400 hover:text-amber-300'
                      }`}
                      title={
                        language === 'ar'
                          ? 'نسخ رابط العرض الخاص'
                          : 'Copy shareable showcase link'
                      }
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>{language === 'ar' ? 'تم النسخ' : 'Copied'}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>{language === 'ar' ? 'نسخ الرابط' : 'Copy Link'}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
