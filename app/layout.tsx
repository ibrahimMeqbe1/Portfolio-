import type { Metadata } from 'next';
import { Inter, Cairo, Cormorant_Garamond } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeContext';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  variable: '--font-cairo',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-cormorant',
});

export const metadata: Metadata = {
  title: 'Ibrahim Meqbel | Frontend Engineer, QA Specialist & UI/UX Designer',
  description:
    'Portfolio of Ibrahim Meqbel — Frontend Engineer (React, Next.js, Vue 3, TypeScript), QA Specialist & UI/UX Designer from Gaza, Palestine. Builder of Ministry of National Economy platforms, Nasaq, and Co-founder of Osta App (Acquired).',
  keywords: [
    'Ibrahim Meqbel',
    'Frontend Engineer',
    'QA Engineer',
    'React',
    'Next.js',
    'Vue 3',
    'TypeScript',
    'Tailwind CSS',
    'Playwright',
    'Vitest',
    'UI/UX Design',
    'Figma',
    'Osta App',
    'Nasaq',
    'Wafir Platform',
    'Gaza',
    'Palestine',
  ],
  icons: {
    icon: '/logo.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${inter.variable} ${cairo.variable} ${cormorant.variable} dark`}
    >
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7727861211870198"
          crossOrigin="anonymous"
        />
      </head>
      <body className="antialiased selection:bg-amber-500 selection:text-slate-950 bg-[var(--bg-primary)] text-[var(--text-main)]">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
