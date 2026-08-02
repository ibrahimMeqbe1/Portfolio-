import type { Metadata } from 'next';
import { Inter, Cairo } from 'next/font/google';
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

export const metadata: Metadata = {
  title: 'Ibrahim Meqbel | Portfolio - UI/UX Designer & Content Producer',
  description:
    'Portfolio of Ibrahim Meqbel — UI/UX Designer, Digital Content Producer, and Applied IT Specialist from Gaza, Palestine. Co-founder of Osta App.',
  keywords: [
    'Ibrahim Meqbel',
    'UI/UX Design',
    'Figma',
    'Osta App',
    'Portfolio',
    'Next.js',
    'Gaza',
    'Palestine',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={`${inter.variable} ${cairo.variable}`}>
      <body className="antialiased selection:bg-sky-500 selection:text-white">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
