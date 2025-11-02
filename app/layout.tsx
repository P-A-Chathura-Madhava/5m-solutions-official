import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Toaster } from '@/components/ui/sonner';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'NovaSoft Studios - Web Design & Software Development',
  description: 'Crafting Digital Experiences that Inspire. Transform your ideas into stunning websites and powerful software solutions.',
  keywords: 'web design, software development, mobile apps, UI/UX design, branding, SEO',
  authors: [{ name: 'NovaSoft Studios' }],
  openGraph: {
    title: 'NovaSoft Studios - Web Design & Software Development',
    description: 'Crafting Digital Experiences that Inspire',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>
        {children}
        <Toaster position="top-right" />
      </body>
    </html>
  );
}
