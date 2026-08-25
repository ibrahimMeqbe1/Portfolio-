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
  title: 'Ibrahim Meqbel | Frontend Engineer & UI/UX Designer',
  description:
    'Nocturnal digital portfolio of Ibrahim Meqbel — Frontend Engineer, UI/UX Designer & Content Creator from Gaza, Palestine. Co-founder of Osta App (Acquired).',
  keywords: [
    'Ibrahim Meqbel',
    'Frontend Developer',
    'React',
    'TypeScript',
    'UI/UX Design',
    'Figma',
    'Osta App',
    'Next.js',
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
      <body className="antialiased selection:bg-amber-500 selection:text-slate-950 bg-[#0b0e12] text-white">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
