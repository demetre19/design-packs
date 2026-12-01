/* Echo: Canopy Arch gently highlighting active header threshold, Microfibre Fold on action chip */
import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { BRAND } from '@/lib/whistle-brand';
import { CanopyArchCrown } from '../echo/EchoPrimitives';

export function Navbar3() {
  return (
    <header
      tabIndex={0}
      className="group relative overflow-hidden rounded-2xl border border-[#DCE5E2] bg-white px-6 py-4 focus-visible:outline-2 focus-visible:outline-[#166F64]"
    >
      {/* Echo: Canopy Arch centred at top edge of minimalist studio header */}
      <CanopyArchCrown />

      <div className="flex items-center justify-between gap-8">
        <a
          href="#top"
          className="text-base font-semibold tracking-[-0.02em] text-[#14201E] whitespace-nowrap shrink-0"
        >
          {BRAND.shortName}
        </a>

        <nav aria-label="Minimal navigation" className="hidden md:flex items-center gap-6 text-sm font-medium text-[#526460]">
          <a href="#services" className="hover:text-[#166F64] transition-colors whitespace-nowrap shrink-0">Services</a>
          <a href="#values" className="hover:text-[#166F64] transition-colors whitespace-nowrap shrink-0">Our Why</a>
          <a href="#locations" className="hover:text-[#166F64] transition-colors whitespace-nowrap shrink-0">Locations</a>
          <a href="#contact" className="hover:text-[#166F64] transition-colors whitespace-nowrap shrink-0">Contact</a>
        </nav>

        <a
          href="#book"
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCE5E2] bg-[#F7F9F8] px-4 py-2 text-xs font-medium text-[#14201E] hover:border-[#166F64]/45 hover:text-[#166F64] transition-colors whitespace-nowrap shrink-0"
        >
          <span>24h Quote</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-[#166F64]" aria-hidden="true" />
        </a>
      </div>
    </header>
  );
}
