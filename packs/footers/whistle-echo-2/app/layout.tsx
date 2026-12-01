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
  title: 'Whistle Clean Australia — Design System',
  description:
    'Clarity creative direction, Six-Echo system, and 115-component design system for Whistle Clean Australia.',
  openGraph: {
    title: 'Whistle Clean Australia — Design System',
    description:
      'Clarity creative direction, Six-Echo system, and 115-component design system for Whistle Clean Australia.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Whistle Clean Australia — Design System',
    description:
      'Clarity creative direction, Six-Echo system, and 115-component design system for Whistle Clean Australia.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={plusJakarta.variable}>
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#F6F9F8] text-[#132A26] font-sans antialiased selection:bg-[#166F64]/15 selection:text-[#166F64]"
      >
        {children}
      </body>
    </html>
  );
}
