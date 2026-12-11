import type { Metadata } from 'next';
import { Outfit, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-outfit',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['500', '700'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Neon Tetris — Tek Dosya HTML5 Tetris Oyunu',
  description:
    'Hiçbir harici kütüphane kullanmadan, tek bir HTML dosyasında çalışan HTML5 Canvas ve Web Audio API tabanlı Türkçe Tetris oyunu.',
  openGraph: {
    title: 'Neon Tetris — Tek Dosya HTML5 Tetris Oyunu',
    description:
      'Hiçbir harici kütüphane kullanmadan, tek bir HTML dosyasında çalışan HTML5 Canvas ve Web Audio API tabanlı Türkçe Tetris oyunu.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Neon Tetris — Tek Dosya HTML5 Tetris Oyunu',
    description:
      'Hiçbir harici kütüphane kullanmadan, tek bir HTML dosyasında çalışan HTML5 Canvas ve Web Audio API tabanlı Türkçe Tetris oyunu.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={`${outfit.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-[#070b14] text-slate-50 antialiased font-sans" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
