'use client';

import React from 'react';
import { usePortfolioTheme } from './ThemeContext';
import { githubReposData } from '@/lib/data';
import { GitBranch, ExternalLink, Code2, FolderGit2 } from 'lucide-react';

export default function GithubProjects() {
  const { t, language, isRtl } = usePortfolioTheme();

  return (
    <section id="github-projects" className="py-24 relative z-10 bg-slate-100/50 dark:bg-slate-950/60 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="reveal flex flex-col md:flex-row items-center justify-between gap-6 mb-16">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-sky-600 dark:text-sky-400 bg-sky-500/10 px-3 py-1 rounded-full inline-block mb-3 border border-sky-500/20">
              {t.githubSec.label}
            </span>
            <h2 className="text-3xl sm:text-5xl font-serif font-extrabold text-slate-900 dark:text-white leading-tight">
              {t.githubSec.title}
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-base mt-2 font-normal">
              {t.githubSec.sub}
            </p>
          </div>

          <a
            href="https://github.com/ibrahimMeqbe1"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold text-slate-900 dark:text-white bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-sky-500 transition-all shrink-0 shadow-xs"
          >
            <FolderGit2 className="w-4 h-4 text-sky-500" />
            <span>{t.githubSec.viewGithub}</span>
          </a>
        </div>

        {/* GitHub Repos Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {githubReposData.map((repo) => (
            <div
              key={repo.id}
              className="glass-panel p-6 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-950 flex flex-col justify-between group hover:border-sky-500/50 transition-all duration-300 hover:-translate-y-1.5 shadow-xs hover:shadow-sky-500/10"
            >
              <div className="space-y-4">
                {/* Repo Header & Language Tag */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <GitBranch className="w-5 h-5 text-sky-500 group-hover:rotate-12 transition-transform" />
                    <span className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300 truncate max-w-[170px]">
                      {repo.name}
                    </span>
                  </div>

                  <span className="text-[11px] font-bold text-sky-600 dark:text-sky-400 bg-sky-500/10 px-2.5 py-0.5 rounded-full border border-sky-500/20">
                    {repo.language}
                  </span>
                </div>

                {/* Repo Title & Description */}
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors mb-2">
                    {repo.title[language]}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed line-clamp-3">
                    {repo.description[language]}
                  </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {repo.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] font-semibold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-900 px-2 py-0.5 rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Repo Footer Actions */}
              <div className="pt-5 mt-5 border-t border-slate-100 dark:border-white/10 flex items-center justify-between">
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
                >
                  <Code2 className="w-3.5 h-3.5" />
                  <span>{t.githubSec.cloneCode}</span>
                </a>

                {repo.demoUrl && (
                  <a
                    href={repo.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-sky-600 dark:text-sky-400 hover:underline"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
