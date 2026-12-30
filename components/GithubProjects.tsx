'use client';

import React, { useMemo, useState } from 'react';
import { usePortfolioTheme } from './ThemeContext';
import { githubReposData } from '@/lib/data';
import { GithubRepo } from '@/lib/types';
import LivePreviewModal from './LivePreviewModal';
import {
  GitBranch,
  Code2,
  FolderGit2,
  MonitorPlay,
  Star,
  Search,
  ExternalLink,
  CheckCircle2,
  Calendar,
} from 'lucide-react';

type RepoFilter = 'all' | 'live' | 'web' | 'qa' | 'mobile' | 'automation';

export default function GithubProjects() {
  const { t, language } = usePortfolioTheme();
  const [filter, setFilter] = useState<RepoFilter>('all');
  const [query, setQuery] = useState('');
  const [previewRepo, setPreviewRepo] = useState<GithubRepo | null>(null);

  const filterOptions: { key: RepoFilter; label: string }[] = [
    { key: 'all', label: t.githubSec.filterAll },
    { key: 'live', label: t.githubSec.filterLive },
    { key: 'web', label: t.githubSec.filterWeb },
    { key: 'qa', label: t.githubSec.filterQa },
    { key: 'mobile', label: t.githubSec.filterMobile },
    { key: 'automation', label: t.githubSec.filterAutomation },
  ];

  const filteredRepos = useMemo(() => {
    const q = query.trim().toLowerCase();
    return githubReposData.filter((repo) => {
      const matchesFilter =
        filter === 'all'
          ? true
          : filter === 'live'
            ? Boolean(repo.demoUrl)
            : repo.category === filter;

      if (!matchesFilter) return false;
      if (!q) return true;

      return (
        repo.name.toLowerCase().includes(q) ||
        repo.title[language].toLowerCase().includes(q) ||
        repo.description[language].toLowerCase().includes(q) ||
        repo.language.toLowerCase().includes(q) ||
        repo.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    });
  }, [filter, query, language]);

  return (
    <section
      id="github"
      className="py-24 relative z-10 bg-slate-950/60 light:bg-slate-100/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-sky-400 bg-sky-500/10 px-3 py-1 rounded-full inline-block mb-3 border border-sky-500/20">
              {t.githubSec.label}
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-extrabold text-white light:text-slate-900 leading-tight">
              {t.githubSec.title}
            </h2>
            <p className="text-slate-400 light:text-slate-600 text-sm sm:text-base mt-2 max-w-2xl">
              {t.githubSec.sub}
            </p>
          </div>

          <a
            href="https://github.com/ibrahimMeqbe1"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold text-white light:text-slate-900 bg-slate-900 light:bg-slate-200 border border-slate-700 light:border-slate-300 hover:border-sky-400 transition-all shrink-0 shadow-md"
          >
            <FolderGit2 className="w-4 h-4 text-sky-400" />
            <span>{t.githubSec.viewGithub}</span>
          </a>
        </div>

        {/* Filter Bar & Search */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-10">
          <div className="flex flex-wrap items-center gap-2">
            {filterOptions.map((opt) => {
              const active = filter === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setFilter(opt.key)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                    active
                      ? 'bg-sky-500 text-slate-950 shadow-lg shadow-sky-500/25'
                      : 'glass-panel text-slate-300 light:text-slate-700 hover:text-sky-400 border border-white/10'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 left-3.5 rtl:left-auto rtl:right-3.5 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.githubSec.searchPlaceholder}
              className="w-full pl-10 pr-4 rtl:pl-4 rtl:pr-10 py-2.5 rounded-full bg-slate-900/80 light:bg-white border border-slate-700 light:border-slate-300 text-xs text-white light:text-slate-900 placeholder-slate-400 focus:outline-none focus:border-sky-400 transition-colors"
            />
          </div>
        </div>

        {/* GitHub Repos Grid */}
        {filteredRepos.length === 0 ? (
          <div className="glass-panel rounded-2xl p-12 text-center text-sm text-slate-400">
            {t.githubSec.noResults}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRepos.map((repo) => (
              <div
                key={repo.id}
                className="glass-panel p-6 rounded-2xl border border-slate-800 light:border-slate-200 flex flex-col justify-between group hover:border-sky-500/40 transition-all duration-300 hover:-translate-y-1.5 shadow-lg hover:shadow-sky-500/10"
              >
                <div className="space-y-4">
                  {/* Repo Header & Language Tag */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <GitBranch className="w-4 h-4 text-sky-400 group-hover:rotate-12 transition-transform shrink-0" />
                      <span
                        className="text-xs font-mono font-bold text-slate-300 light:text-slate-700 truncate"
                        dir="ltr"
                      >
                        {repo.name}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {repo.stars ? (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">
                          <Star className="w-2.5 h-2.5 fill-amber-400" />
                          {repo.stars}
                        </span>
                      ) : null}
                      <span className="text-[11px] font-bold text-sky-400 bg-sky-500/10 px-2.5 py-0.5 rounded-full border border-sky-500/20">
                        {repo.language}
                      </span>
                    </div>
                  </div>

                  {/* Repo Title & Description */}
                  <div>
                    <h3 className="text-lg font-bold text-white light:text-slate-900 group-hover:text-sky-400 transition-colors mb-2 leading-snug">
                      {repo.title[language]}
                    </h3>
                    <p className="text-slate-400 light:text-slate-600 text-xs leading-relaxed">
                      {repo.description[language]}
                    </p>
                  </div>

                  {/* Key Highlights */}
                  {repo.highlights && repo.highlights[language].length > 0 && (
                    <ul className="space-y-1.5 pt-1">
                      {repo.highlights[language].slice(0, 2).map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-1.5 text-[11px] text-slate-300 light:text-slate-700"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Tags & Date */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <div className="flex flex-wrap gap-1.5">
                      {repo.tags.slice(0, 4).map((tag, idx) => (
                        <span
                          key={idx}
                          className="text-[10px] font-semibold text-slate-400 light:text-slate-600 bg-slate-900 light:bg-slate-200 px-2 py-0.5 rounded-md"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-[10px] font-mono text-slate-500">
                      <Calendar className="w-3 h-3" />
                      {repo.updatedAt}
                    </span>
                  </div>
                </div>

                {/* Repo Footer Actions */}
                <div className="pt-5 mt-5 border-t border-slate-800/80 light:border-slate-200/80 flex items-center justify-between gap-2 flex-wrap">
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-300 light:text-slate-700 hover:text-sky-400 transition-colors"
                  >
                    <Code2 className="w-3.5 h-3.5" />
                    <span>{t.githubSec.cloneCode}</span>
                  </a>

                  {repo.demoUrl && (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setPreviewRepo(repo)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 px-3 py-1.5 rounded-full transition-all shadow-sm"
                      >
                        <MonitorPlay className="w-3.5 h-3.5" />
                        <span>{t.githubSec.livePreviewBtn}</span>
                      </button>

                      <a
                        href={repo.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-full text-emerald-400 hover:text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 transition-all"
                        title={t.githubSec.liveDemo}
                        aria-label={t.githubSec.liveDemo}
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Interactive Live Preview Modal */}
      {previewRepo && previewRepo.demoUrl && (
        <LivePreviewModal
          title={previewRepo.title[language]}
          url={previewRepo.demoUrl}
          githubUrl={previewRepo.url}
          onClose={() => setPreviewRepo(null)}
        />
      )}
    </section>
  );
}
