import './globals.css';
import type { Metadata, Viewport } from 'next';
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
    'Take a photo of a leaf to identify possible diseases and get care recommendations.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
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
      <body className="flex flex-col min-h-screen bg-linen text-forest-ink font-sans antialiased overflow-x-hidden selection:bg-eucalyptus selection:text-forest-ink pb-[env(safe-area-inset-bottom)]">
        <Navbar />
        <main className="flex-1 max-w-[1120px] w-full mx-auto px-6 sm:px-8 lg:px-12 py-8 sm:py-12 lg:py-16 short:py-4">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
