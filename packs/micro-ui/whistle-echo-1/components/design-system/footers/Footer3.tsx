/* Echo: Whistle Curve beside direct footer phone link */
import React from 'react';
import { BRAND } from '@/lib/whistle-brand';
import { WhistleCurveMark } from '../echo/EchoPrimitives';

export function Footer3() {
  return (
    <footer className="rounded-3xl border border-[#DCE5E2] bg-white px-6 py-8 md:px-10">
      {/* Echo: Whistle Curve on quiet single-row editorial footer action */}
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div className="space-y-1">
          <p className="text-sm font-semibold text-[#14201E]">{BRAND.name}</p>
          <p className="text-xs text-[#526460]">
            Truganina HQ · South Melbourne · 18,200+ Trees Planted
          </p>
        </div>

        <nav aria-label="Footer quick links" className="flex flex-wrap gap-6 text-xs font-medium text-[#526460]">
          <a href="#services" className="hover:text-[#166F64] transition-colors">Services</a>
          <a href="#values" className="hover:text-[#166F64] transition-colors">Values</a>
          <a href="#reviews" className="hover:text-[#166F64] transition-colors">Reviews</a>
          <a href="#careers" className="hover:text-[#166F64] transition-colors">Careers</a>
        </nav>

        <a
          href={`tel:${BRAND.phones[1].replace(/[^0-9]/g, '')}`}
          className="group inline-flex items-center gap-2 text-xs font-semibold text-[#166F64] whitespace-nowrap"
        >
          <span>{BRAND.phones[1]}</span>
          <WhistleCurveMark />
        </a>
      </div>
    </footer>
  );
}
