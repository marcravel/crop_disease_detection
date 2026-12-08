import './globals.css';
import type { Metadata } from 'next';
import { Inter, Newsreader, Fragment_Mono } from 'next/font/google';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-akkurat',
  display: 'swap',
});

const newsreader = Newsreader({
  subsets: ['latin'],
  weight: ['300'],
  style: ['normal', 'italic'],
  variable: '--font-newsreader',
  display: 'swap',
  adjustFontFallback: false,
});

const fragmentMono = Fragment_Mono({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-fragment-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Agrilens — Leaf Disease Check',
  description:
    'Upload or photograph a tomato, potato, or bell pepper leaf to check for 15 crop conditions with field care guidance.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${newsreader.variable} ${fragmentMono.variable}`}
    >
      <body className="flex flex-col min-h-screen bg-linen text-forest-ink font-sans antialiased overflow-x-hidden selection:bg-eucalyptus selection:text-forest-ink">
        <Navbar />
        <main className="flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-6 lg:px-12 py-6 sm:py-10 lg:py-12">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
