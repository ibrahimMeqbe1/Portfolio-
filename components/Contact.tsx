'use client';

import React, { useState } from 'react';
import { usePortfolioTheme } from './ThemeContext';
import { Mail, Phone, ExternalLink, Copy, Check, Send, Sparkles } from 'lucide-react';

export default function Contact() {
  const { t } = usePortfolioTheme();
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 4000);
  };

  const contactLinks = [
    {
      id: 'email',
      icon: Mail,
      label: t.contact.emailLabel,
      value: 'ibrahimmeqbel2@gmail.com',
      action: 'copy',
      href: 'mailto:ibrahimmeqbel2@gmail.com',
    },
    {
      id: 'phone',
      icon: Phone,
      label: t.contact.phoneLabel,
      value: '+970 59 716 3242',
      action: 'copy',
      href: 'tel:+970597163242',
    },
    {
      id: 'behance',
      icon: ExternalLink,
      label: t.contact.behanceLabel,
      value: 'behance.net/ibrahimmeqbel',
      action: 'link',
      href: 'https://www.behance.net/ibrahimmeqbel',
    },
    {
      id: 'github',
      icon: ExternalLink,
      label: t.contact.githubLabel,
      value: 'github.com/ibrahimMeqbe1',
      action: 'link',
      href: 'https://github.com/ibrahimMeqbe1',
    },
    {
      id: 'fiverr',
      icon: ExternalLink,
      label: t.contact.fiverrLabel,
      value: 'fiverr.com/ibrahimmeqbel',
      action: 'link',
      href: 'http://www.fiverr.com/ibrahimmeqbel',
    },
  ];

  return (
    <section id="contact" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-extrabold uppercase tracking-widest text-sky-400 bg-sky-500/10 px-3 py-1 rounded-full inline-block mb-3 border border-sky-500/20">
            {t.contact.label}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white light:text-slate-900 leading-tight mb-4">
            {t.contact.title}
          </h2>
          <p className="text-slate-400 light:text-slate-600 text-base">
            {t.contact.sub}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Contact Details Column (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            {contactLinks.map((item) => {
              const Icon = item.icon;
              const isCopied = copiedField === item.id;
              return (
                <div
                  key={item.id}
                  className="glass-panel p-5 rounded-2xl border border-slate-800 light:border-slate-200 flex items-center justify-between group"
                >
                  <a
                    href={item.href}
                    target={item.action === 'link' ? '_blank' : '_self'}
                    rel="noreferrer"
                    className="flex items-center gap-4 flex-1 min-w-0"
                  >
                    <div className="p-3 rounded-xl bg-sky-500/10 text-sky-400 group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="truncate">
                      <p className="text-xs font-semibold text-slate-400 light:text-slate-600">
                        {item.label}
                      </p>
                      <p className="text-sm font-bold text-white light:text-slate-900 truncate">
                        {item.value}
                      </p>
                    </div>
                  </a>

                  {item.action === 'copy' && (
                    <button
                      onClick={() => copyToClipboard(item.value, item.id)}
                      className="p-2 rounded-lg bg-slate-900 light:bg-slate-200 text-slate-400 hover:text-sky-400 transition-colors ml-2"
                      title="Copy to clipboard"
                    >
                      {isCopied ? (
                        <Check className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          {/* Contact Form Column (7 cols) */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-8 rounded-3xl border border-slate-800 light:border-slate-200 relative overflow-hidden">
              <h3 className="text-xl font-bold text-white light:text-slate-900 mb-6 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-sky-400" />
                <span>{t.contact.formTitle}</span>
              </h3>

              {formSubmitted ? (
                <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-2 animate-fadeIn">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto text-xl font-bold">
                    ✓
                  </div>
                  <h4 className="text-base font-bold text-emerald-400">
                    {t.contact.successMsg}
                  </h4>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 light:text-slate-700 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder={t.contact.namePlaceholder}
                      className="w-full px-4 py-3 rounded-xl bg-slate-900/80 light:bg-slate-100 border border-slate-800 light:border-slate-300 text-white light:text-slate-900 focus:outline-none focus:border-sky-400 text-sm transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 light:text-slate-700 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder={t.contact.emailPlaceholder}
                      className="w-full px-4 py-3 rounded-xl bg-slate-900/80 light:bg-slate-100 border border-slate-800 light:border-slate-300 text-white light:text-slate-900 focus:outline-none focus:border-sky-400 text-sm transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 light:text-slate-700 mb-2">
                      Message
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder={t.contact.messagePlaceholder}
                      className="w-full px-4 py-3 rounded-xl bg-slate-900/80 light:bg-slate-100 border border-slate-800 light:border-slate-300 text-white light:text-slate-900 focus:outline-none focus:border-sky-400 text-sm transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-bold text-white bg-gradient-btn shadow-lg hover:shadow-sky-500/25 transition-all"
                  >
                    <Send className="w-4 h-4" />
                    <span>{t.contact.submitBtn}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
