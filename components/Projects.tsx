'use client';

import React, { useState } from 'react';
import { usePortfolioTheme } from './ThemeContext';
import { projectsData } from '@/lib/data';
import { Project } from '@/lib/types';
import ProjectModal from './ProjectModal';
import { ExternalLink, Eye, ArrowUpRight } from 'lucide-react';

export default function Projects() {
  const { t, language, isRtl } = usePortfolioTheme();
  const [activeFilter, setActiveFilter] = useState<'all' | 'uiux' | 'graphic' | 'video'>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filters = [
    { key: 'all', label: t.projects.filterAll },
    { key: 'uiux', label: t.projects.filterUiux },
    { key: 'graphic', label: t.projects.filterGraphic },
  ];

  const filteredProjects = activeFilter === 'all'
    ? projectsData
    : projectsData.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-extrabold uppercase tracking-widest text-sky-400 bg-sky-500/10 px-3 py-1 rounded-full inline-block mb-3 border border-sky-500/20">
            {t.projects.label}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white light:text-slate-900 leading-tight mb-4">
            {t.projects.title}
          </h2>
          <p className="text-slate-400 light:text-slate-600 text-base">
            {t.projects.sub}
          </p>
        </div>

        {/* Filter Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-14">
          {filters.map((filter) => {
            const isActive = activeFilter === filter.key;
            return (
              <button
                key={filter.key}
                onClick={() => setActiveFilter(filter.key as any)}
                className={`px-5 py-2 rounded-full text-xs font-bold transition-all duration-300 ${
                  isActive
                    ? 'bg-gradient-btn text-white shadow-lg shadow-sky-500/20 scale-105'
                    : 'glass-panel text-slate-400 light:text-slate-600 hover:text-white light:hover:text-slate-900 border border-slate-800 light:border-slate-200'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="glass-panel rounded-3xl overflow-hidden border border-slate-800 light:border-slate-200 flex flex-col group transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-sky-500/10"
            >
              {/* Project Image Container */}
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-900">
                <img
                  src={project.image}
                  alt={project.title[language]}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

                {/* Top Category Badge */}
                <div className="absolute top-4 left-4 rtl:left-auto rtl:right-4 z-10">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-sky-300 bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-full border border-sky-400/30">
                    {project.categoryLabel[language]}
                  </span>
                </div>

                {/* Quick View Lightbox Hover Overlay */}
                <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-slate-950/40 backdrop-blur-xs">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="p-3.5 rounded-full bg-sky-500 text-white shadow-xl hover:scale-110 transition-transform"
                    aria-label="Quick View"
                  >
                    <Eye className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Project Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-white light:text-slate-900 group-hover:text-sky-400 transition-colors mb-2">
                    {project.title[language]}
                  </h3>
                  <p className="text-slate-400 light:text-slate-600 text-xs sm:text-sm leading-relaxed line-clamp-3">
                    {project.description[language]}
                  </p>
                </div>

                {/* Project Tags & Action Link */}
                <div className="pt-3 border-t border-slate-800/80 light:border-slate-200/80 flex items-center justify-between">
                  <div className="flex flex-wrap gap-1.5 max-w-[70%]">
                    {project.tags.slice(0, 3).map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] font-semibold text-slate-400 light:text-slate-600 bg-slate-900/80 light:bg-slate-200/80 px-2 py-0.5 rounded-md border border-slate-800"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {project.behanceUrl && (
                    <a
                      href={project.behanceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold text-sky-400 hover:text-sky-300 transition-colors"
                    >
                      <span>Behance</span>
                      <ArrowUpRight className={`w-3.5 h-3.5 ${isRtl ? 'rotate-270' : ''}`} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal Lightbox */}
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </section>
  );
}
