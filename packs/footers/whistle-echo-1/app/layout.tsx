import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Whistle Clean Australia — Design System & 44-Component Base',
  description:
    'Complete Foundation, six-Echo interaction vocabulary, and 44-component React + Tailwind base system for Whistle Clean Australia.',
  openGraph: {
    title: 'Whistle Clean Australia — Design System & 44-Component Base',
    description:
      'Complete Foundation, six-Echo interaction vocabulary, and 44-component React + Tailwind base system for Whistle Clean Australia.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Whistle Clean Australia — Design System & 44-Component Base',
    description:
      'Complete Foundation, six-Echo interaction vocabulary, and 44-component React + Tailwind base system for Whistle Clean Australia.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={plusJakarta.variable} suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className="bg-[#F7F9F8] text-[#14201E] font-sans antialiased selection:bg-[#166F64]/15 selection:text-[#166F64]"
      >
        {children}
      </body>
    </html>
  );
}
