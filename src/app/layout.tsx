// src/app/layout.tsx
import '../styles/globals.css';
import { ReactNode } from 'react';
import { Instrument_Serif, Figtree } from 'next/font/google';
import type { Metadata } from 'next';

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-serif-display',
});

const figtree = Figtree({
  subsets: ['latin'],
  variable: '--font-sans-body',
});

export const metadata: Metadata = {
  title: 'Anderson Whittle — Founder & Engineer',
  description:
    'Anderson Whittle is the CEO and co-founder of WYEA, which checks reinsurance and MGA contracts against the client\'s records for fronting carriers, reinsurers, MGAs and program administrators.',
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className={`${instrumentSerif.variable} ${figtree.variable}`}>
      <body className="bg-black text-white font-sans antialiased">{children}</body>
    </html>
  );
}
