'use client';

import React, { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import {
  ShowcaseItem,
  SITE_ORIGIN,
  getShowcaseShareUrl,
} from '@/lib/showcase';
import { usePortfolioTheme } from './ThemeContext';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Code2,
  Copy,
  Download,
  ExternalLink,
  Globe,
  Maximize2,
  Monitor,
  Presentation,
  RotateCw,
  Smartphone,
  Tablet,
  Video,
  CheckCircle2,
  MessageSquare,
} from 'lucide-react';

interface ShowcaseViewerProps {
  item: ShowcaseItem;
}

type ViewportMode = 'desktop' | 'tablet' | 'mobile';

export default function ShowcaseViewer({ item }: ShowcaseViewerProps) {
  const { language, toggleLanguage, isRtl } = usePortfolioTheme();
  const [copied, setCopied] = useState(false);
  const [viewport, setViewport] = useState<ViewportMode>('desktop');
  const [reloadKey, setReloadKey] = useState(0);
  const [iframeLoading, setIframeLoading] = useState(true);
  const [slideIndex, setSlideIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const hasDualView = Boolean(item.liveUrl && item.pptxPath);
  const [activeTab, setActiveTab] = useState<'website' | 'pptx'>(
    item.mediaType === 'pptx' ? 'pptx' : 'website'
  );

  const shareUrl = getShowcaseShareUrl(item.slug);
  const slides = item.slides ?? [];

  const nextSlide = useCallback(() => {
    if (slides.length === 0) return;
    setSlideIndex((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const prevSlide = useCallback(() => {
    if (slides.length === 0) return;
    setSlideIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (item.mediaType !== 'slides') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        if (isRtl) prevSlide();
        else nextSlide();
      } else if (e.key === 'ArrowLeft') {
        if (isRtl) nextSlide();
        else prevSlide();
      } else if (e.key === 'Escape') {
        setIsFullscreen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item.mediaType, isRtl, nextSlide, prevSlide]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const pptxAbsoluteUrl = item.pptxPath
    ? item.pptxPath.startsWith('http')
      ? item.pptxPath
      : `${SITE_ORIGIN}${item.pptxPath}`
    : '';

  const officeEmbedUrl = pptxAbsoluteUrl
    ? `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(
        pptxAbsoluteUrl
      )}`
    : '';

  const widthClass =
    viewport === 'desktop'
      ? 'w-full'
      : viewport === 'tablet'
        ? 'w-[768px] max-w-full'
        : 'w-[390px] max-w-full';

  const mediaBadgeLabel = {
    website: { en: 'View-Only Website Preview', ar: 'معاينة موقع للعرض فقط' },
    pptx: { en: 'PowerPoint Presentation', ar: 'عرض PowerPoint للعرض' },
    slides: { en: 'Interactive Slide Deck', ar: 'معرض شرائح تفاعلي' },
    video: { en: 'Video Showcase', ar: 'عرض فيديو' },
    image: { en: 'Visual Showcase', ar: 'معاينة بصرية' },
  }[item.mediaType][language];

  return (
    <div className="min-h-screen bg-[#0b0e12] text-white flex flex-col">
      {/* Top Sticky Showcase Bar */}
      <header className="sticky top-0 z-40 glass-nav border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3">
          {/* Back to Portfolio */}
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/#showcase"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold bg-slate-900 border border-white/10 text-slate-200 hover:border-amber-400 hover:text-amber-300 transition-all shrink-0"
            >
              {isRtl ? (
                <ArrowRight className="w-3.5 h-3.5" />
              ) : (
                <ArrowLeft className="w-3.5 h-3.5" />
              )}
              <span>{language === 'ar' ? 'معرض الأعمال' : 'Portfolio'}</span>
            </Link>

            <div className="min-w-0">
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-amber-400">
                {mediaBadgeLabel}
              </div>
              <h1 className="text-sm sm:text-base font-bold text-white truncate max-w-[220px] sm:max-w-md">
                {item.title[language]}
              </h1>
            </div>
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={handleCopyLink}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all ${
                copied
                  ? 'bg-emerald-500 text-slate-950'
                  : 'bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-md'
              }`}
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>
                    {language === 'ar' ? 'تم نسخ رابط العرض!' : 'Link Copied!'}
                  </span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>
                    {language === 'ar' ? 'نسخ رابط العرض' : 'Copy Share Link'}
                  </span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={toggleLanguage}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold bg-slate-900 border border-white/10 text-slate-200 hover:border-sky-400 transition-all"
            >
              <Globe className="w-3.5 h-3.5 text-amber-400" />
              <span>{language === 'ar' ? 'EN' : 'العربية'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Dual-Mode Switcher (Live Website <-> PowerPoint Presentation) */}
        {hasDualView && (
          <div className="flex flex-wrap items-center justify-between gap-4 p-2 rounded-2xl bg-slate-900/90 border border-white/10">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveTab('website')}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  activeTab === 'website'
                    ? 'bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-500/20'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                <Globe className="w-4 h-4" />
                <span>
                  {language === 'ar'
                    ? 'معاينة الموقع الحي (Vercel / Live)'
                    : 'Live Website Preview'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('pptx')}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  activeTab === 'pptx'
                    ? 'bg-amber-400 text-slate-950 shadow-lg shadow-amber-500/20'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                <Presentation className="w-4 h-4" />
                <span>
                  {language === 'ar'
                    ? 'عرض PowerPoint التفصيلي (.pptx)'
                    : 'PowerPoint Presentation (.pptx)'}
                </span>
              </button>
            </div>

            {item.pptxPath && (
              <a
                href={item.pptxPath}
                download
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-500/15 border border-sky-500/30 text-sky-300 hover:bg-sky-500/25 text-xs font-bold transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>
                  {language === 'ar' ? 'تحميل العرض (PPTX)' : 'Download PPTX'}
                </span>
              </a>
            )}
          </div>
        )}

        {/* Interactive Viewer Stage */}
        <section className="rounded-3xl border border-white/10 bg-slate-950/90 overflow-hidden shadow-2xl">
          {/* WEBSITE VIEWER */}
          {item.liveUrl &&
            (item.mediaType === 'website' && (!hasDualView || activeTab === 'website')) && (
            <>
              <div className="px-4 sm:px-6 py-3 border-b border-white/10 bg-slate-900/90 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                  </div>
                  <span
                    className="text-xs font-mono text-slate-400 truncate max-w-[200px] sm:max-w-md"
                    dir="ltr"
                  >
                    {item.liveUrl}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <div className="hidden md:flex items-center gap-1 p-1 rounded-xl bg-slate-950 border border-white/10">
                    <button
                      type="button"
                      onClick={() => setViewport('desktop')}
                      className={`p-1.5 rounded-lg ${
                        viewport === 'desktop'
                          ? 'bg-amber-400 text-slate-950'
                          : 'text-slate-400 hover:text-white'
                      }`}
                      title="Desktop"
                    >
                      <Monitor className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewport('tablet')}
                      className={`p-1.5 rounded-lg ${
                        viewport === 'tablet'
                          ? 'bg-amber-400 text-slate-950'
                          : 'text-slate-400 hover:text-white'
                      }`}
                      title="Tablet"
                    >
                      <Tablet className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewport('mobile')}
                      className={`p-1.5 rounded-lg ${
                        viewport === 'mobile'
                          ? 'bg-amber-400 text-slate-950'
                          : 'text-slate-400 hover:text-white'
                      }`}
                      title="Mobile"
                    >
                      <Smartphone className="w-4 h-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setIframeLoading(true);
                      setReloadKey((k) => k + 1);
                    }}
                    className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white"
                    title={language === 'ar' ? 'إعادة تحميل' : 'Reload'}
                  >
                    <RotateCw className="w-4 h-4" />
                  </button>

                  <a
                    href={item.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 text-xs font-bold"
                  >
                    <span>
                      {language === 'ar' ? 'فتح في تبويب جديد' : 'Open Live'}
                    </span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="bg-slate-900/60 p-2 sm:p-4 flex justify-center relative min-h-[72vh]">
                {iframeLoading && (
                  <div className="absolute inset-0 flex items-center justify-center bg-slate-950/70 z-10 pointer-events-none">
                    <div className="w-9 h-9 rounded-full border-2 border-amber-400 border-t-transparent animate-spin" />
                  </div>
                )}
                <div
                  className={`${widthClass} h-[72vh] rounded-2xl overflow-hidden border border-white/10 bg-white shadow-2xl transition-all duration-300`}
                >
                  <iframe
                    key={reloadKey}
                    src={item.liveUrl}
                    title={item.title[language]}
                    className="w-full h-full border-0"
                    onLoad={() => setIframeLoading(false)}
                    sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                  />
                </div>
              </div>
            </>
          )}

          {/* INTERACTIVE SLIDES DECK VIEWER */}
          {item.mediaType === 'slides' && slides.length > 0 && (
            <>
              <div className="px-4 sm:px-6 py-3 border-b border-white/10 bg-slate-900/90 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-300">
                  <Presentation className="w-4 h-4 text-violet-400" />
                  <span>
                    {language === 'ar'
                      ? `الشريحة ${slideIndex + 1} من ${slides.length}`
                      : `Slide ${slideIndex + 1} of ${slides.length}`}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={prevSlide}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white"
                  >
                    {isRtl ? (
                      <ChevronRight className="w-4 h-4" />
                    ) : (
                      <ChevronLeft className="w-4 h-4" />
                    )}
                    <span>{language === 'ar' ? 'السابق' : 'Prev'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={nextSlide}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-xs font-bold text-slate-950"
                  >
                    <span>{language === 'ar' ? 'التالي' : 'Next'}</span>
                    {isRtl ? (
                      <ChevronLeft className="w-4 h-4" />
                    ) : (
                      <ChevronRight className="w-4 h-4" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsFullscreen(true)}
                    className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200"
                    title={language === 'ar' ? 'ملء الشاشة' : 'Fullscreen'}
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Active Slide Canvas */}
              <div className="bg-slate-950 p-4 sm:p-6 flex items-center justify-center">
                <div className="relative w-full max-w-5xl aspect-video rounded-2xl overflow-hidden border border-white/10 bg-black shadow-2xl">
                  <img
                    src={slides[slideIndex]}
                    alt={`${item.title[language]} - Slide ${slideIndex + 1}`}
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>

              {/* Thumbnail Filmstrip */}
              <div className="px-4 py-3 border-t border-white/10 bg-slate-900/70 overflow-x-auto">
                <div className="flex items-center gap-2.5 min-w-max">
                  {slides.map((src, idx) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setSlideIndex(idx)}
                      className={`relative w-24 aspect-video rounded-lg overflow-hidden border-2 transition-all shrink-0 ${
                        idx === slideIndex
                          ? 'border-amber-400 scale-105 shadow-lg shadow-amber-500/20'
                          : 'border-white/10 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={src}
                        alt={`Slide ${idx + 1}`}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      <span className="absolute bottom-1 right-1 bg-slate-950/80 text-[10px] font-mono px-1.5 rounded text-white">
                        {idx + 1}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* POWERPOINT (.PPTX) OFFICE ONLINE VIEWER */}
          {item.pptxPath &&
            (item.mediaType === 'pptx' || (hasDualView && activeTab === 'pptx')) && (
            <>
              <div className="px-4 sm:px-6 py-3 border-b border-white/10 bg-slate-900/90 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-300">
                  <Presentation className="w-4 h-4 text-amber-400" />
                  <span>
                    {language === 'ar'
                      ? 'عارض PowerPoint التفاعلي (للعرض والتصفح)'
                      : 'Interactive PowerPoint Web Viewer (View-Only)'}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={item.pptxPath}
                    download
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-500/15 border border-sky-500/30 text-sky-300 hover:bg-sky-500/25 text-xs font-bold"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>
                      {language === 'ar' ? 'تحميل ملف PPTX' : 'Download PPTX'}
                    </span>
                  </a>
                </div>
              </div>

              <div className="bg-slate-900/60 p-2 sm:p-4 relative min-h-[70vh]">
                <div className="w-full h-[70vh] rounded-2xl overflow-hidden border border-white/10 bg-slate-950">
                  <iframe
                    src={officeEmbedUrl}
                    title={item.title[language]}
                    className="w-full h-full border-0"
                    allowFullScreen
                  />
                </div>
              </div>
            </>
          )}

          {/* VIDEO VIEWER */}
          {item.mediaType === 'video' && item.videoUrl && (
            <div className="bg-black p-4 flex flex-col items-center justify-center">
              <div className="w-full max-w-5xl aspect-video rounded-2xl overflow-hidden border border-white/10">
                {item.videoUrl.endsWith('.mp4') ||
                item.videoUrl.endsWith('.webm') ? (
                  <video
                    src={item.videoUrl}
                    poster={item.coverImage}
                    controls
                    className="w-full h-full"
                  />
                ) : (
                  <iframe
                    src={item.videoUrl}
                    title={item.title[language]}
                    className="w-full h-full border-0"
                    allowFullScreen
                  />
                )}
              </div>
              <div className="mt-3 flex items-center gap-1.5 text-xs text-slate-400">
                <Video className="w-3.5 h-3.5 text-rose-400" />
                <span>{item.subtitle[language]}</span>
              </div>
            </div>
          )}

          {/* IMAGE SHOWCASE */}
          {item.mediaType === 'image' && item.coverImage && (
            <div className="bg-slate-950 p-4 sm:p-8 flex items-center justify-center">
              <img
                src={item.coverImage}
                alt={item.title[language]}
                className="max-h-[75vh] w-auto rounded-2xl border border-white/10 shadow-2xl object-contain"
              />
            </div>
          )}
        </section>

        {/* Project Details & Metadata Card */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 glass-panel p-6 sm:p-8 rounded-3xl border border-white/10 space-y-5">
            <div>
              <span className="text-xs font-bold text-sky-400 bg-sky-500/10 px-3 py-1 rounded-full border border-sky-500/20">
                {item.subtitle[language]} · {item.date}
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-extrabold text-white mt-3">
                {item.title[language]}
              </h2>
            </div>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {item.description[language]}
            </p>

            {item.highlights && item.highlights[language].length > 0 && (
              <ul className="space-y-2.5 pt-2">
                {item.highlights[language].map((h, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-slate-200"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="flex flex-wrap gap-2 pt-2">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-mono font-semibold text-amber-300 bg-slate-900 px-3 py-1 rounded-lg border border-white/10"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Share & Author Card */}
          <div className="lg:col-span-4 glass-panel p-6 rounded-3xl border border-white/10 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-amber-400">
                {language === 'ar' ? 'رابط العرض المباشر' : 'Shareable View Link'}
              </h3>

              <div className="p-3 rounded-xl bg-slate-950 border border-white/10 text-xs font-mono text-slate-300 break-all" dir="ltr">
                {shareUrl}
              </div>

              <div className="flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="w-full py-2.5 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 transition-colors"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>
                    {copied
                      ? language === 'ar'
                        ? 'تم نسخ الرابط!'
                        : 'Copied!'
                      : language === 'ar'
                        ? 'نسخ رابط العرض للمشاركة'
                        : 'Copy Showcase Link'}
                  </span>
                </button>

                {item.pptxPath && (
                  <a
                    href={item.pptxPath}
                    download
                    className="w-full py-2.5 px-4 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/30 text-sky-300 font-bold text-xs flex items-center justify-center gap-2 transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    <span>
                      {language === 'ar'
                        ? 'تحميل عرض PowerPoint (.pptx)'
                        : 'Download PowerPoint (.pptx)'}
                    </span>
                  </a>
                )}

                {item.githubUrl && (
                  <a
                    href={item.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 border border-white/10 text-slate-200 font-bold text-xs flex items-center justify-center gap-2 transition-colors"
                  >
                    <Code2 className="w-4 h-4 text-sky-400" />
                    <span>
                      {language === 'ar' ? 'الكود المصدري على GitHub' : 'Source on GitHub'}
                    </span>
                  </a>
                )}

                <a
                  href="https://wa.me/970597163242"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 font-bold text-xs flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>
                    {language === 'ar' ? 'تواصل مع إبراهيم عبر واتساب' : 'Contact Ibrahim on WhatsApp'}
                  </span>
                </a>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 text-[11px] text-slate-400">
              {language === 'ar'
                ? 'جزء من معرض أعمال إبراهيم مقبل — للعرض والتصفح المباشر.'
                : 'Part of Ibrahim Meqbel Portfolio — dedicated view-only showcase.'}
            </div>
          </div>
        </section>
      </main>

      {/* Fullscreen Lightbox for Slide Decks */}
      {isFullscreen && slides.length > 0 && (
        <div
          className="fixed inset-0 z-[80] bg-black/95 flex flex-col items-center justify-center p-4"
          onClick={() => setIsFullscreen(false)}
        >
          <div
            className="w-full max-w-6xl flex flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={slides[slideIndex]}
              alt={`Slide ${slideIndex + 1}`}
              className="max-h-[82vh] w-auto object-contain rounded-xl"
            />
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={prevSlide}
                className="px-4 py-2 rounded-full bg-slate-800 text-white text-xs font-bold"
              >
                {language === 'ar' ? 'السابق' : 'Prev'}
              </button>
              <span className="text-xs font-mono text-slate-300">
                {slideIndex + 1} / {slides.length}
              </span>
              <button
                type="button"
                onClick={nextSlide}
                className="px-4 py-2 rounded-full bg-amber-400 text-slate-950 text-xs font-bold"
              >
                {language === 'ar' ? 'التالي' : 'Next'}
              </button>
              <button
                type="button"
                onClick={() => setIsFullscreen(false)}
                className="px-4 py-2 rounded-full bg-rose-500/20 text-rose-300 text-xs font-bold"
              >
                {language === 'ar' ? 'إغلاق' : 'Close'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
