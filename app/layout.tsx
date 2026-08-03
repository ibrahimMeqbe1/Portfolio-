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
  title: 'إبراهيم مقبل | Ibrahim Meqbel — Frontend Engineer & UI/UX Designer',
  description:
    'الموقع الشخصي للمهندس إبراهيم مقبل — مهندس فرونت إند، مصمم واجهات UI/UX، ومنتج محتوى مرئي. الشريك المؤسس لتطبيق أسطى (تم الاستحواذ عليه).',
  keywords: [
    'إبراهيم مقبل',
    'Ibrahim Meqbel',
    'Frontend Developer',
    'React',
    'TypeScript',
    'UI/UX Design',
    'Figma',
    'Osta App',
    'Next.js',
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
      className={`${inter.variable} ${cairo.variable} ${cormorant.variable} light`}
    >
      <body className="antialiased selection:bg-amber-500 selection:text-white bg-[#f8fafc] text-slate-900">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
