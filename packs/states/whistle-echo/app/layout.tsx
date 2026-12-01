import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Whistle Clean Australia — Design System & Base Components',
  description:
    'Complete 44-component design system and six-fold Echo foundation for Whistle Clean Australia.',
  openGraph: {
    title: 'Whistle Clean Australia — Design System & Base Components',
    description:
      'Complete 44-component design system and six-fold Echo foundation for Whistle Clean Australia.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Whistle Clean Australia — Design System & Base Components',
    description:
      'Complete 44-component design system and six-fold Echo foundation for Whistle Clean Australia.',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className="min-h-screen bg-[#F8FBFA] text-[#122623] antialiased selection:bg-[#166F64]/15 selection:text-[#166F64]"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
