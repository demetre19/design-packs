/* Echo: 04 The 90-Day Calibration — open #166F64 flanking margin ticks frame the discovery CTA in open air. */
'use client';

import { WHISTLE_BRAND } from '@/lib/brand';
import { CalibrationTicks } from '@/components/echo/EchoDecorators';

export function Navbar2() {
  const links = ['Commercial', 'Medical', 'Childcare', 'Our Why'];

  return (
    <header className="rounded-2xl bg-[#F6F9F8] border border-[#D9E6E3] px-6 h-16 flex items-center justify-between gap-8">
      {/* Echo: 04 The 90-Day Calibration — open #166F64 flanking margin ticks frame the discovery CTA in open air. */}
      <a
        href="#top"
        className="text-base font-semibold tracking-tight text-[#132A26] whitespace-nowrap shrink-0"
      >
        {WHISTLE_BRAND.shortName}
      </a>

      <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4B6762]">
        {links.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
            className="hover:text-[#166F64] transition-colors whitespace-nowrap shrink-0"
          >
            {link}
          </a>
        ))}
      </nav>

      <a
        href="#discovery"
        className="group inline-flex items-center px-3 py-1.5 text-xs font-semibold text-[#132A26] whitespace-nowrap shrink-0"
      >
        <CalibrationTicks>Discovery Call</CalibrationTicks>
      </a>
    </header>
  );
}
