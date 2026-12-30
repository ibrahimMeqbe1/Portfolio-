'use client';

import React, { useEffect } from 'react';
import { Project } from '@/lib/types';
import { usePortfolioTheme } from './ThemeContext';
import {
  X,
  ExternalLink,
  Tag,
  Sparkles,
  Video,
  CheckCircle2,
  MonitorPlay,
  Code2,
} from 'lucide-react';
import { Icon } from '@iconify/react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onOpenLivePreview?: (project: Project) => void;
}

export default function ProjectModal({
  project,
  onClose,
  onOpenLivePreview,
}: ProjectModalProps) {
  const { t, language } = usePortfolioTheme();

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="glass-panel w-full max-w-3xl rounded-3xl border border-slate-700 light:border-slate-300 overflow-hidden shadow-2xl relative max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-6 border-b border-slate-800 light:border-slate-200 flex items-center justify-between gap-4 bg-slate-900/60 light:bg-slate-100/60">
          <div>
            <span className="text-xs font-bold text-sky-400 bg-sky-500/10 px-3 py-1 rounded-full border border-sky-500/20">
              {project.categoryLabel[language]}
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-white light:text-slate-900 mt-2">
              {project.title[language]}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full bg-slate-800 light:bg-slate-200 text-slate-400 hover:text-white light:hover:text-slate-900 transition-colors shrink-0"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content Scroll Area */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* Project Image Box (if available) */}
          {project.image && (
            <div className="w-full rounded-2xl overflow-hidden border border-slate-800 light:border-slate-200 bg-slate-900">
              <img
                src={project.image}
                alt={project.title[language]}
                className="w-full h-auto max-h-96 object-cover object-top"
                loading="lazy"
              />
            </div>
          )}

          {/* Metrics Strip (if available) */}
          {project.metrics && project.metrics.length > 0 && (
            <div className="grid grid-cols-3 gap-3">
              {project.metrics.map((m, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl bg-slate-900/80 light:bg-slate-100 border border-white/10 light:border-slate-200 p-4 text-center"
                >
                  <div className="text-2xl font-black text-amber-400">
                    {m.value}
                  </div>
                  <div className="text-xs font-semibold text-slate-400 light:text-slate-600 mt-0.5">
                    {m.label[language]}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Type Badge */}
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
            <span className="text-sm font-semibold text-slate-300 light:text-slate-700">
              {project.type[language]}
            </span>
          </div>

          {/* Description */}
          <p className="text-slate-300 light:text-slate-700 leading-relaxed text-base">
            {project.longDescription
              ? project.longDescription[language]
              : project.description[language]}
          </p>

          {/* Key Highlights */}
          {project.highlights && project.highlights[language].length > 0 && (
            <div className="rounded-2xl bg-slate-900/60 light:bg-slate-100 border border-white/10 light:border-slate-200 p-5 space-y-3">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-emerald-400">
                {t.projects.highlightsTitle}
              </h4>
              <ul className="space-y-2.5">
                {project.highlights[language].map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-slate-200 light:text-slate-700"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Tags */}
          <div className="flex flex-wrap gap-2 pt-2">
            {project.tags.map((tag, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-slate-800/80 light:bg-slate-200/80 text-xs font-semibold text-amber-300 light:text-amber-700 border border-slate-700 light:border-slate-300"
              >
                <Tag className="w-3 h-3" />
                <span>{tag}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Modal Footer / Actions */}
        <div className="p-6 border-t border-slate-800 light:border-slate-200 bg-slate-900/60 light:bg-slate-100/60 flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-3 flex-wrap">
            {project.demoUrl && onOpenLivePreview && (
              <button
                type="button"
                onClick={() => onOpenLivePreview(project)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 shadow-md transition-all"
              >
                <MonitorPlay className="w-4 h-4" />
                <span>{t.projects.livePreview}</span>
              </button>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold text-white bg-slate-800 border border-sky-500/40 hover:bg-slate-700 shadow-md transition-all"
              >
                <Code2 className="w-4 h-4 text-sky-400" />
                <span>GitHub ↗</span>
              </a>
            )}

            {project.tiktokUrl && (
              <a
                href={project.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold text-white bg-slate-900 border border-rose-500/40 hover:bg-rose-950/40 shadow-md transition-all"
              >
                <Icon icon="ic:baseline-tiktok" className="text-lg text-rose-400" />
                <span>TikTok Channel ↗</span>
              </a>
            )}

            {project.youtubeUrl && (
              <a
                href={project.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold text-white bg-rose-600 hover:bg-rose-500 shadow-md transition-all"
              >
                <Video className="w-4 h-4" />
                <span>YouTube Channel ↗</span>
              </a>
            )}

            {project.behanceUrl && (
              <a
                href={project.behanceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold text-slate-950 bg-gradient-btn shadow-md transition-all"
              >
                <span>{t.projects.viewBehance}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-full text-xs font-bold text-slate-300 light:text-slate-700 bg-slate-800 light:bg-slate-200 hover:bg-slate-700 transition-all"
          >
            {t.projects.modalClose}
          </button>
        </div>
      </div>
    </div>
  );
}
