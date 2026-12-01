/* Echo: 03 The Microfibre Fold — specialist one-off service cards carry bottom-right curved #166F64 folds that lift diagonally. */
'use client';

import { ArrowUpRight } from 'lucide-react';
import { MicrofibreFold } from '@/components/echo/EchoDecorators';

export function Pricing3() {
  const specialistCleans = [
    {
      name: 'End-of-Lease Bond Clean',
      scope: 'Full kitchen, ovens, cabinetry, skirting, bathrooms & interior glazing',
      rate: 'From $390',
      turnaround: 'Same-week Melbourne slots',
    },
    {
      name: 'Carpet Steam Extraction',
      scope: 'Pre-treatment spot lift, thermal extraction & fast-dry eucalyptus finish',
      rate: 'From $180',
      turnaround: 'Certified technicians',
    },
    {
      name: 'Commercial & Retail Window Clean',
      scope: 'Interior and exterior glass, mullions, tracks & ground-level shopfronts',
      rate: 'From $160',
      turnaround: 'Streak-free guarantee',
    },
  ];

  return (
    <section className="rounded-2xl bg-white border border-[#D9E6E3] p-8 md:p-10">
      {/* Echo: 03 The Microfibre Fold — specialist one-off service cards carry bottom-right curved #166F64 folds that lift diagonally. */}
      <div className="flex flex-wrap items-baseline justify-between gap-4 pb-6 border-b border-[#E1ECE9]">
        <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[#132A26]">
          One-off specialist services
        </h2>
        <span className="text-xs font-medium text-[#4B6762]">
          No recurring agreement required
        </span>
      </div>

      <div className="mt-5 space-y-3">
        {specialistCleans.map((item) => (
          <a
            key={item.name}
            href="#book-specialist"
            className="group relative overflow-hidden rounded-2xl bg-[#F6F9F8] border border-[#E1ECE9] p-5 pr-11 flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            <div className="max-w-xl">
              <h3 className="text-base font-semibold text-[#132A26]">{item.name}</h3>
              <p className="mt-1 text-sm text-[#4B6762]">{item.scope}</p>
            </div>
            <div className="flex items-center gap-6 shrink-0">
              <div className="text-left md:text-right">
                <p className="text-base font-semibold text-[#132A26] tabular-nums">{item.rate}</p>
                <p className="text-xs text-[#4B6762]">{item.turnaround}</p>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#166F64]" />
            </div>
            <MicrofibreFold />
          </a>
        ))}
      </div>
    </section>
  );
}
