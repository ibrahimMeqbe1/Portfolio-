'use client';

import React, { useEffect, useState } from 'react';
import { usePortfolioTheme } from './ThemeContext';
import { Terminal, ShieldCheck, Cpu, Zap } from 'lucide-react';

const manifestoLinesEn = [
  "Crafting high-performance Frontend architectures with React & TypeScript.",
  "Translating complex enterprise workflows into calm, intuitive digital spaces.",
  "Low-latency tranquility keeps interfaces responsive even under high data volume.",
  "Co-founder of Osta App (Acquired) — balancing product design, user strategy, and execution.",
  "Artisanal digital craftsmanship rewards precision, speed, and sharp editorial focus.",
];

const manifestoLinesAr = [
  "هندسة وتطوير واجهات فرونت إند عالية الكفاءة باستعمال React و TypeScript.",
  "تحويل الأنظمة البرمجية المعقدة إلى مساحات رقمية سلسة وهادئة.",
  "سرعة الاستجابة الهادئة تضمن سلاسة الواجهات حتى تحت أشد ضغوط البيانات.",
  "الشريك المؤسس لتطبيق أسطى (المُستحوذ عليه) — دمج بين إستراتيجية المنتج والتصميم المتقن.",
  "البرمجة الإبداعية تكافئ الدقة، السرعة، والتركيز الجمالي العالي.",
];

export default function CodeConsole() {
  const { language } = usePortfolioTheme();
  const [terminalText, setTerminalText] = useState("");
  const lines = language === 'ar' ? manifestoLinesAr : manifestoLinesEn;

  useEffect(() => {
    let cancelled = false;
    let lineIndex = 0;
    let charIndex = 0;
    let completedText = "";

    const tick = () => {
      if (cancelled) return;
      if (lineIndex >= lines.length) return;

      const currentLine = lines[lineIndex];
      const currentProgress = currentLine.slice(0, charIndex + 1);
      setTerminalText(`${completedText}${lineIndex > 0 ? "\n\n" : ""}${currentProgress}`);

      charIndex += 1;

      if (charIndex < currentLine.length) {
        window.setTimeout(tick, 22);
      } else {
        completedText += `${lineIndex > 0 ? "\n\n" : ""}${currentLine}`;
        lineIndex += 1;
        charIndex = 0;
        window.setTimeout(tick, 700);
      }
    };

    tick();

    return () => {
      cancelled = true;
    };
  }, [language]);

  return (
    <section className="px-0 py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="reveal mb-10 flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-amber-600 dark:text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full inline-block mb-3 border border-amber-500/20">
              The Code Console
            </span>
            <h2 className="text-3xl sm:text-5xl font-serif font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
              {language === 'ar' ? 'منطق البرمجة والتصميم المباشر' : 'A developer manifesto written in real time.'}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {language === 'ar'
              ? 'مبادئ وأسس التطوير تظهر في كونسول تفاعلي مباشر يجمع بين الدقة البرمجية وجماليات الواجهات.'
              : 'The engineering principles appear as a live terminal inside a clean window with subtle glow.'}
          </p>
        </div>

        {/* Console Box */}
        <div className="reveal mx-auto w-full overflow-hidden rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-950 shadow-xl shadow-slate-200/50 dark:shadow-none">
          {/* Bar */}
          <div className="flex items-center justify-between gap-4 border-b border-slate-200 dark:border-white/10 bg-slate-100/60 dark:bg-white/[0.03] px-6 py-4">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-rose-500/80 inline-block" />
              <span className="h-3 w-3 rounded-full bg-amber-500/80 inline-block" />
              <span className="h-3 w-3 rounded-full bg-emerald-500/80 inline-block" />
            </div>
            <div className="text-[11px] font-mono font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400 flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5" />
              <span>{language === 'ar' ? 'لوحة تحكم المنطق الحية' : 'NOCTURNAL LOGIC CONSOLE'}</span>
            </div>
            <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping inline-block" />
              <span>LIVE</span>
            </div>
          </div>

          <div className="grid gap-8 p-6 md:grid-cols-12 md:p-8">
            {/* Terminal View (7 cols) */}
            <div className="md:col-span-7 relative min-h-[300px] overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-900 text-amber-200 p-6 font-mono text-xs sm:text-sm leading-relaxed shadow-inner">
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),transparent_24%)]" />
              <div className="relative z-10 mb-4 text-[10px] font-bold uppercase tracking-widest text-amber-400/80 flex items-center gap-1">
                <span>❯ {language === 'ar' ? 'سجل العمليات:' : 'EXECUTING MANIFESTO:'}</span>
              </div>
              <pre className="relative z-10 whitespace-pre-wrap break-words font-mono text-amber-300 leading-relaxed">
                {terminalText}
              </pre>
              <span className="relative z-10 inline-block h-4 w-2 bg-amber-400 ml-1 animate-pulse-fast align-middle" />
            </div>

            {/* Metrics Stack (5 cols) */}
            <div className="md:col-span-5 flex flex-col gap-4">
              <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.04] p-5 glass-panel">
                <div className="text-[10px] font-extrabold uppercase tracking-widest text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-amber-500" />
                  <span>{language === 'ar' ? 'سرعة الاستجابة' : 'LATENCY POSTURE'}</span>
                </div>
                <div className="mt-2 text-3xl sm:text-4xl font-serif font-black text-slate-900 dark:text-white">
                  {language === 'ar' ? 'فائقة السرعة' : 'Low Latency'}
                </div>
                <p className="mt-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {language === 'ar'
                    ? 'واجهات وتطبيقات مصممة للسرعة الفائقة دون التنازل عن جمالية التصميم.'
                    : 'Interfaces tuned for lightning speed without abandoning warmth or editorial focus.'}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.04] p-5 glass-panel">
                <div className="text-[10px] font-extrabold uppercase tracking-widest text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-sky-500" />
                  <span>{language === 'ar' ? 'معايير الأنظمة والمؤسسات' : 'ENTERPRISE STANDARDS'}</span>
                </div>
                <div className="mt-2 text-3xl sm:text-4xl font-serif font-black text-slate-900 dark:text-white">
                  {language === 'ar' ? '100% إنتاجية' : 'Production Grade'}
                </div>
                <p className="mt-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {language === 'ar'
                    ? 'أنظمة ولوحات تحكم ويب آمنة تتبع أفضل المعايير العالمية المعتمدة.'
                    : 'Built following international component-based architecture and RTL accessibility.'}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.04] p-5 glass-panel">
                <div className="text-[10px] font-extrabold uppercase tracking-widest text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5 text-emerald-500" />
                  <span>{language === 'ar' ? 'جودة وتكامل الكود' : 'ENGINEERING CRAFT'}</span>
                </div>
                <div className="mt-2 text-3xl sm:text-4xl font-serif font-black text-slate-900 dark:text-white">
                  React & TS
                </div>
                <p className="mt-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {language === 'ar'
                    ? 'كود موثوق، قابل لإعادة الاستخدام، وسهل التطوير والصيانة.'
                    : 'Clean, maintainable, and scalable component architecture.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
