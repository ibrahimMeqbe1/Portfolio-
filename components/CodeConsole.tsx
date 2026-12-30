'use client';

import React, { useEffect, useState } from 'react';
import { usePortfolioTheme } from './ThemeContext';
import { Terminal, ShieldCheck, Cpu, Zap } from 'lucide-react';

const manifestoLinesEn = [
  "Crafting high-performance Frontend architectures with React, Next.js, Vue 3 & TypeScript.",
  "Delivering 42% of Ministry Media Portal commits & 258+ automated QA tests (99.2% pass).",
  "Translating complex national & humanitarian workflows into calm, accessible RTL Arabic interfaces.",
  "Co-founder of Osta App (Acquired) — balancing product design, user strategy, and execution.",
  "Zero console errors, Lighthouse 93 accessibility, and resilient production craftsmanship.",
];

const manifestoLinesAr = [
  "هندسة وتطوير واجهات أمامية عالية الكفاءة باستخدام React و Next.js و Vue 3 و TypeScript.",
  "تحقيق 42% من كوميتات بوابة الوزارة وبناء وتشغيل +258 اختبار جودة آلي (نجاح 99.2%).",
  "تحويل الأنظمة الوطنية والإنسانية المعقدة إلى واجهات عربية RTL سلسة وسريعة الاستجابة.",
  "الشريك المؤسس لتطبيق أسطى (المُستحوذ عليه) — دمج بين إستراتيجية المنتج والتصميم المتقن.",
  "صفر أخطاء في وحدة التحكم، وصولية Lighthouse 93، وكود إنتاجي موثوق وقابل للتوسع.",
];

export default function CodeConsole() {
  const { language } = usePortfolioTheme();
  const [terminalText, setTerminalText] = useState("");

  useEffect(() => {
    const lines = language === 'ar' ? manifestoLinesAr : manifestoLinesEn;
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
            <span className="text-xs font-extrabold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full inline-block mb-3 border border-amber-500/20">
              The Code Console
            </span>
            <h2 className="text-3xl sm:text-5xl font-serif font-extrabold tracking-tight text-white light:text-slate-900 leading-tight">
              {language === 'ar' ? 'منطق البرمجة والتصميم المباشر' : 'A developer manifesto written in real time.'}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-300 light:text-slate-700">
            {language === 'ar'
              ? 'مبادئ وأسس التطوير تظهر في كونسول تفاعلي مباشر يجمع بين الدقة البرمجية وجماليات الواجهات.'
              : 'The engineering principles appear as a live terminal inside a warm glass window with lantern-like glow.'}
          </p>
        </div>

        {/* Console Box */}
        <div className="reveal mx-auto w-full overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-slate-900/90 via-slate-950/95 to-slate-950 shadow-2xl shadow-amber-500/5">
          {/* Bar */}
          <div className="flex items-center justify-between gap-4 border-b border-white/10 bg-white/[0.03] px-6 py-4">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-rose-500/70 inline-block" />
              <span className="h-3 w-3 rounded-full bg-amber-500/70 inline-block" />
              <span className="h-3 w-3 rounded-full bg-emerald-500/70 inline-block" />
            </div>
            <div className="text-[11px] font-mono font-bold uppercase tracking-widest text-amber-400/90 flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-amber-400" />
              <span>{language === 'ar' ? 'لوحة تحكم المنطق الحية' : 'NOCTURNAL LOGIC CONSOLE'}</span>
            </div>
            <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
              <span>LIVE</span>
            </div>
          </div>

          <div className="grid gap-8 p-6 md:grid-cols-12 md:p-8">
            {/* Terminal View (7 cols) */}
            <div className="md:col-span-7 relative min-h-[300px] overflow-hidden rounded-2xl border border-white/10 bg-slate-950/80 p-6 font-mono text-xs sm:text-sm leading-relaxed">
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),transparent_24%)]" />
              <div className="relative z-10 mb-4 text-[10px] font-bold uppercase tracking-widest text-amber-400/70 flex items-center gap-1">
                <span>❯ {language === 'ar' ? 'سجل العمليات:' : 'EXECUTING MANIFESTO:'}</span>
              </div>
              <pre className="relative z-10 whitespace-pre-wrap break-words font-mono text-amber-200/90 leading-relaxed">
                {terminalText}
              </pre>
              <span className="relative z-10 inline-block h-4 w-2 bg-amber-400 ml-1 animate-pulse-fast align-middle" />
            </div>

            {/* Metrics Stack (5 cols) */}
            <div className="md:col-span-5 flex flex-col gap-4">
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 glass-panel">
                <div className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-amber-400" />
                  <span>{language === 'ar' ? 'سرعة الاستجابة' : 'LATENCY POSTURE'}</span>
                </div>
                <div className="mt-2 text-3xl sm:text-4xl font-serif font-black text-white light:text-slate-900">
                  {language === 'ar' ? 'فائقة السرعة' : 'Low Latency'}
                </div>
                <p className="mt-2 text-xs text-slate-300 light:text-slate-600 leading-relaxed">
                  {language === 'ar'
                    ? 'واجهات وتطبيقات مصممة للسرعة الفائقة دون التنازل عن جمالية التصميم.'
                    : 'Interfaces tuned for lightning speed without abandoning warmth or editorial focus.'}
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 glass-panel">
                <div className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-sky-400" />
                  <span>{language === 'ar' ? 'معايير الأنظمة الحكومية' : 'ENTERPRISE & GOVT STANDARDS'}</span>
                </div>
                <div className="mt-2 text-3xl sm:text-4xl font-serif font-black text-white light:text-slate-900">
                  {language === 'ar' ? '100% إنتاجية' : 'Production Grade'}
                </div>
                <p className="mt-2 text-xs text-slate-300 light:text-slate-600 leading-relaxed">
                  {language === 'ar'
                    ? 'أنظمة ولوحات تحكم ويب آمنة تتبع أفضل المعايير العالمية المعتمدة.'
                    : 'Built following international component-based architecture and RTL accessibility.'}
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 glass-panel">
                <div className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{language === 'ar' ? 'جودة وتكامل الكود' : 'ENGINEERING CRAFT'}</span>
                </div>
                <div className="mt-2 text-3xl sm:text-4xl font-serif font-black text-white light:text-slate-900">
                  React · Vue · TS
                </div>
                <p className="mt-2 text-xs text-slate-300 light:text-slate-600 leading-relaxed">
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
