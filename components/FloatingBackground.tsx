'use client';

import React from 'react';

export default function FloatingBackground() {
  const floatingItems = [
    { text: 'const [ui, setUi] = useState(true);', top: '15%', left: '8%', delay: '0s', duration: '18s' },
    { text: '<React.Component />', top: '28%', right: '10%', delay: '2s', duration: '22s' },
    { text: '🎨 Figma & UI/UX', top: '45%', left: '5%', delay: '4s', duration: '20s' },
    { text: 'npm run dev', top: '60%', right: '7%', delay: '1s', duration: '25s' },
    { text: 'export default function App()', top: '75%', left: '12%', delay: '5s', duration: '19s' },
    { text: '{ async, await }', top: '85%', right: '15%', delay: '3s', duration: '23s' },
    { text: 'dir="rtl" lang="ar"', top: '38%', right: '20%', delay: '6s', duration: '21s' },
    { text: 'TailwindCSS & Next.js 14', top: '68%', left: '22%', delay: '2.5s', duration: '24s' },
    { text: '✦ Wireframe & Prototype', top: '20%', right: '28%', delay: '1.5s', duration: '17s' },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {floatingItems.map((item, idx) => (
        <div
          key={idx}
          className="absolute font-mono text-[11px] sm:text-xs font-semibold px-3 py-1.5 rounded-full bg-slate-200/50 dark:bg-white/[0.03] border border-slate-300/60 dark:border-white/10 text-slate-500 dark:text-amber-300/40 backdrop-blur-xs shadow-xs animate-float"
          style={{
            top: item.top,
            left: item.left,
            right: item.right,
            animationDelay: item.delay,
            animationDuration: item.duration,
          }}
        >
          {item.text}
        </div>
      ))}

      <style jsx>{`
        @keyframes floatAnim {
          0% {
            transform: translateY(0px) rotate(0deg);
            opacity: 0.3;
          }
          50% {
            transform: translateY(-25px) rotate(2deg);
            opacity: 0.6;
          }
          100% {
            transform: translateY(0px) rotate(0deg);
            opacity: 0.3;
          }
        }
        .animate-float {
          animation: floatAnim infinite ease-in-out;
        }
      `}</style>
    </div>
  );
}
