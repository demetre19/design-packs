/* Echo: Canopy Arch crowning the architectural studio showcase frame, Eucalyptus Droplet on suburb tags */
import React from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { BRAND } from '@/lib/whistle-brand';
import { CanopyArchCrown, EucalyptusDroplet } from '../echo/EchoPrimitives';

export function Hero4() {
  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-[#F7F9F8] p-6 md:p-10">
      {/* Echo: Canopy Arch on featured showcase plate, Eucalyptus Droplet on suburb links */}
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.06em] text-[#166F64]">
              Fresh Air & Architectural Glass Care
            </p>
            <h2 className="mt-2 text-[clamp(1.85rem,3.2vw,2.75rem)] leading-[1.12] font-semibold tracking-[-0.025em] text-[#14201E] text-balance">
              Spaces left energised before your team walks in.
            </h2>
          </div>

          <a
            href="#quote"
            className="inline-flex items-center gap-2 self-start rounded-xl bg-[#166F64] px-5 py-3 text-sm font-medium text-white hover:bg-[#125B52] transition-colors whitespace-nowrap shrink-0 md:self-auto"
          >
            <span>Book Office Clean</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Media-forward CSS/SVG architectural showcase plate */}
        <div
          tabIndex={0}
          className="group relative mt-8 overflow-hidden rounded-2xl border border-[#DCE5E2] bg-white p-6 md:p-10 focus-visible:outline-2 focus-visible:outline-[#166F64]"
        >
          <CanopyArchCrown />

          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
            <div className="md:col-span-7">
              <svg
                aria-hidden="true"
                viewBox="0 0 480 220"
                className="w-full rounded-xl border border-[#E6ECEA] bg-[#F7F9F8]"
              >
                <rect width="480" height="220" fill="#F7F9F8" />
                <rect x="24" y="24" width="132" height="172" rx="8" fill="#FFFFFF" stroke="#DCE5E2" />
                <rect x="174" y="24" width="132" height="172" rx="8" fill="#FFFFFF" stroke="#DCE5E2" />
                <rect x="324" y="24" width="132" height="172" rx="8" fill="#EBF3F0" stroke="#DCE5E2" />
                <path d="M56 24L18 196H92L130 24H56Z" fill="#166F64" fillOpacity="0.06" />
                <path d="M206 24L168 196H242L280 24H206Z" fill="#166F64" fillOpacity="0.05" />
                <circle cx="390" cy="110" r="34" fill="#166F64" fillOpacity="0.12" />
                <path d="M378 110L387 119L404 100" stroke="#166F64" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>

            <div className="space-y-4 md:col-span-5">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-[#166F64]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Tree Nation Partner</span>
              </div>
              <p className="text-lg font-medium leading-snug text-[#14201E]">
                Every visit plants one tree—18,200+ planted across 11 countries.
              </p>
              <div className="flex flex-wrap gap-x-5 gap-y-2 pt-2">
                {BRAND.suburbs.slice(0, 4).map((suburb) => (
                  <a
                    key={suburb}
                    href={`#${suburb.toLowerCase().replace(/\s+/g, '-')}`}
                    className="group/item inline-flex items-center gap-1.5 text-xs font-medium text-[#526460] hover:text-[#166F64] transition-colors"
                  >
                    <EucalyptusDroplet />
                    <span>{suburb}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
