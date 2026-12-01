/* Echo: Breath of Clearance on footer CTA button, Microfibre Sweep on suburb quick links */
import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { BRAND } from '@/lib/whistle-brand';
import { BreathButton, SweepSheenOverlay } from '../echo/EchoPrimitives';

export function Footer2() {
  return (
    <footer className="rounded-3xl border border-[#DCE5E2] bg-[#F7F9F8] p-8 md:p-12">
      {/* Echo: Breath of Clearance on primary footer quote CTA, Microfibre Sweep on suburb links */}
      <div className="flex flex-col justify-between gap-6 border-b border-[#DCE5E2] pb-8 md:flex-row md:items-center">
        <div>
          <p className="text-xl font-semibold tracking-[-0.02em] text-[#14201E]">
            {BRAND.name}
          </p>
          <p className="mt-1 text-sm text-[#526460]">
            Serving inner Melbourne workplaces with eucalyptus-based care since {BRAND.founded}.
          </p>
        </div>
        <BreathButton href="#quote">
          <span>Get a 24h Quote</span>
          <ArrowUpRight className="h-4 w-4 text-[#166F64]" aria-hidden="true" />
        </BreathButton>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-6">
        {BRAND.suburbs.slice(0, 6).map((suburb) => (
          <a
            key={suburb}
            href={`#${suburb.toLowerCase().replace(/\s+/g, '-')}`}
            className="group relative overflow-hidden rounded-xl border border-[#DCE5E2] bg-white px-3.5 py-2.5 text-xs font-medium text-[#14201E] hover:border-[#166F64]/40 hover:text-[#166F64] transition-colors"
          >
            <SweepSheenOverlay />
            <span className="relative z-10">{suburb}</span>
          </a>
        ))}
      </div>

      <div className="mt-8 flex flex-col justify-between gap-2 text-xs text-[#526460] sm:flex-row">
        <span>{BRAND.officeAddress}</span>
        <span>{BRAND.email} · {BRAND.phones[1]}</span>
      </div>
    </footer>
  );
}
