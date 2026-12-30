'use client';

import React, { useState } from 'react';
import { usePortfolioTheme } from './ThemeContext';
import { projectsData } from '@/lib/data';
import { Project } from '@/lib/types';
import ProjectModal from './ProjectModal';
import LivePreviewModal from './LivePreviewModal';
import { Eye, ArrowUpRight, MonitorPlay, Layers } from 'lucide-react';

const accentGradients = {
  amber: 'from-amber-500/20 via-slate-900 to-slate-950',
  emerald: 'from-emerald-500/20 via-slate-900 to-slate-950',
  sky: 'from-sky-500/20 via-slate-900 to-slate-950',
  violet: 'from-violet-500/20 via-slate-900 to-slate-950',
  rose: 'from-rose-500/20 via-slate-900 to-slate-950',
};

const accentMetricText = {
  amber: 'text-amber-400',
  emerald: 'text-emerald-400',
  sky: 'text-sky-400',
  violet: 'text-violet-400',
  rose: 'text-rose-400',
};

export default function Projects() {
  const { t, language, isRtl } = usePortfolioTheme();
  const [activeFilter, setActiveFilter] = useState<
    'all' | 'web' | 'uiux' | 'graphic' | 'video'
  >('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [livePreviewProject, setLivePreviewProject] = useState<Project | null>(
    null
  );

  const filters: {
    key: 'all' | 'web' | 'uiux' | 'graphic' | 'video';
    label: string;
  }[] = [
    { key: 'all', label: t.projects.filterAll },
    { key: 'web', label: t.projects.filterWeb },
    { key: 'uiux', label: t.projects.filterUiux },
    { key: 'graphic', label: t.projects.filterGraphic },
    { key: 'video', label: t.projects.filterVideo },
  ];

  const filteredProjects =
    activeFilter === 'all'
      ? projectsData
      : projectsData.filter((p) => p.category === activeFilter);

  return (
    <section
      id="projects"
      className="py-24 relative z-10 bg-gradient-to-b from-slate-950 via-slate-900/60 to-slate-950 light:from-slate-100 light:via-white light:to-slate-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="reveal mb-12 flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full inline-block mb-3 border border-amber-500/20">
              {t.projects.label}
            </span>
            <h2 className="text-3xl sm:text-5xl font-serif font-extrabold text-white light:text-slate-900 leading-tight">
              {t.projects.title}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-300 light:text-slate-700">
            {t.projects.sub}
          </p>
        </div>

        {/* Filter Category Tabs */}
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 mb-12">
          {filters.map((filter) => {
            const isActive = activeFilter === filter.key;
            return (
              <button
                key={filter.key}
                type="button"
                onClick={() => setActiveFilter(filter.key)}
                className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all duration-300 ${
                  isActive
                    ? 'bg-gradient-btn text-slate-950 shadow-lg shadow-amber-500/20 scale-105'
                    : 'glass-panel text-slate-300 light:text-slate-700 hover:text-amber-400 border border-white/10'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => {
            const accent = project.accent ?? 'amber';
            return (
              <article
                key={project.id}
                className="glass-panel rounded-3xl overflow-hidden border border-white/10 flex flex-col group transition-all duration-500 hover:-translate-y-2.5 hover:border-amber-400/50 hover:shadow-2xl hover:shadow-amber-500/10 relative"
              >
                {/* Glow Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-amber-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                {/* Project Visual / Engineering Preview Container */}
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-950">
                  {project.image ? (
                    <>
                      <img
                        src={project.image}
                        alt={project.title[language]}
                        className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent opacity-85 group-hover:opacity-60 transition-opacity" />
                    </>
                  ) : (
                    <div
                      className={`w-full h-full bg-gradient-to-br ${accentGradients[accent]} p-5 flex flex-col justify-between relative`}
                    >
                      {/* Mini Browser Chrome */}
                      <div className="flex items-center justify-between pt-9">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-rose-500/70" />
                          <span className="w-2.5 h-2.5 rounded-full bg-amber-500/70" />
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
                        </div>
                        <Layers className="w-4 h-4 text-white/30" />
                      </div>

                      {/* Verified Metrics Preview */}
                      {project.metrics && project.metrics.length > 0 && (
                        <div className="grid grid-cols-3 gap-2 mt-auto">
                          {project.metrics.map((m, idx) => (
                            <div
                              key={idx}
                              className="rounded-xl bg-slate-950/75 border border-white/10 p-2.5 text-center backdrop-blur-md"
                            >
                              <div
                                className={`text-base sm:text-lg font-black ${accentMetricText[accent]}`}
                              >
                                {m.value}
                              </div>
                              <div className="text-[10px] text-slate-400 font-semibold truncate">
                                {m.label[language]}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Top Category Badge */}
                  <div className="absolute top-4 left-4 rtl:left-auto rtl:right-4 z-10">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-300 bg-slate-950/85 backdrop-blur-md px-3 py-1 rounded-full border border-amber-400/30">
                      {project.categoryLabel[language]}
                    </span>
                  </div>

                  {/* Quick View / Live Preview Hover Buttons */}
                  <div className="absolute inset-0 z-20 flex items-center justify-center gap-2.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-slate-950/60 backdrop-blur-xs px-4">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="px-4 py-2.5 rounded-full bg-amber-400 text-slate-950 shadow-xl hover:scale-105 transition-transform font-bold flex items-center gap-1.5 text-xs"
                    >
                      <Eye className="w-4 h-4" />
                      <span>{t.projects.viewDetails}</span>
                    </button>

                    {project.demoUrl && (
                      <button
                        type="button"
                        onClick={() => setLivePreviewProject(project)}
                        className="px-4 py-2.5 rounded-full bg-emerald-400 text-slate-950 shadow-xl hover:scale-105 transition-transform font-bold flex items-center gap-1.5 text-xs"
                      >
                        <MonitorPlay className="w-4 h-4" />
                        <span>{t.projects.livePreview}</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Project Body */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4 relative z-10">
                  <div>
                    <h3 className="text-lg sm:text-xl font-serif font-bold text-white light:text-slate-900 group-hover:text-amber-400 transition-colors mb-2 leading-snug">
                      {project.title[language]}
                    </h3>
                    <p className="text-slate-300 light:text-slate-600 text-xs sm:text-sm leading-relaxed line-clamp-3">
                      {project.description[language]}
                    </p>
                  </div>

                  {/* Project Tags & Action Links */}
                  <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5 max-w-[60%]">
                      {project.tags.slice(0, 3).map((tag, idx) => (
                        <span
                          key={idx}
                          className="text-[10px] font-mono font-semibold text-amber-300/90 light:text-amber-800 bg-slate-900 light:bg-amber-50 px-2 py-0.5 rounded-md border border-white/5 light:border-amber-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-2 flex-wrap justify-end">
                      {project.demoUrl && (
                        <button
                          type="button"
                          onClick={() => setLivePreviewProject(project)}
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-400 hover:text-emerald-300 transition-colors"
                        >
                          <MonitorPlay className="w-3.5 h-3.5" />
                          <span>{t.projects.livePreview}</span>
                        </button>
                      )}

                      {project.tiktokUrl && (
                        <a
                          href={project.tiktokUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-400 hover:text-rose-300 transition-colors"
                        >
                          <span>TikTok</span>
                          <ArrowUpRight
                            className={`w-3 h-3 ${isRtl ? 'rotate-270' : ''}`}
                          />
                        </a>
                      )}

                      {project.youtubeUrl && (
                        <a
                          href={project.youtubeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-red-400 hover:text-red-300 transition-colors"
                        >
                          <span>YouTube</span>
                          <ArrowUpRight
                            className={`w-3 h-3 ${isRtl ? 'rotate-270' : ''}`}
                          />
                        </a>
                      )}

                      {project.behanceUrl && !project.tiktokUrl && (
                        <a
                          href={project.behanceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-400 hover:text-amber-300 transition-colors"
                        >
                          <span>Behance</span>
                          <ArrowUpRight
                            className={`w-3 h-3 ${isRtl ? 'rotate-270' : ''}`}
                          />
                        </a>
                      )}

                      {project.githubUrl &&
                        !project.demoUrl &&
                        !project.behanceUrl &&
                        !project.youtubeUrl &&
                        !project.tiktokUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[11px] font-bold text-sky-400 hover:text-sky-300 transition-colors"
                          >
                            <span>GitHub</span>
                            <ArrowUpRight
                              className={`w-3 h-3 ${isRtl ? 'rotate-270' : ''}`}
                            />
                          </a>
                        )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Details Modal Lightbox */}
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onOpenLivePreview={(project) => {
            setSelectedProject(null);
            setLivePreviewProject(project);
          }}
        />

        {/* Interactive Live Preview Modal */}
        {livePreviewProject && livePreviewProject.demoUrl && (
          <LivePreviewModal
            title={livePreviewProject.title[language]}
            url={livePreviewProject.demoUrl}
            githubUrl={livePreviewProject.githubUrl}
            onClose={() => setLivePreviewProject(null)}
          />
        )}
      </div>
    </section>
  );
}
