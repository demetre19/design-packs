/* Echo: 04 The 90-Day Calibration — open #166F64 margin ticks frame footer links without enclosing boxes. */
'use client';

import { WHISTLE_BRAND } from '@/lib/brand';
import { CalibrationTicks } from '@/components/echo/EchoDecorators';

export function Footer2() {
  const links = ['Services', 'Eco Standard', 'Suburbs', 'Reviews', 'Contact'];

  return (
    <footer className="rounded-2xl bg-[#F6F9F8] border border-[#D9E6E3] px-8 py-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
      {/* Echo: 04 The 90-Day Calibration — open #166F64 margin ticks frame footer links without enclosing boxes. */}
      <div className="text-sm font-semibold text-[#132A26] whitespace-nowrap">
        {WHISTLE_BRAND.name}
      </div>

      <nav className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#4B6762]">
        {links.map((label) => (
          <a
            key={label}
            href={`#${label.toLowerCase().replace(/\s+/g, '-')}`}
            className="group inline-flex items-center px-1.5 py-1 text-[#4B6762] hover:text-[#132A26] whitespace-nowrap"
          >
            <CalibrationTicks>{label}</CalibrationTicks>
          </a>
        ))}
      </nav>

      <div className="text-xs text-[#4B6762] tabular-nums whitespace-nowrap">
        {WHISTLE_BRAND.phones[0]}
      </div>
    </footer>
  );
}
