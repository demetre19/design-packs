/* Echo: Microfibre Fold on once-off specialist service cards, Whistle Curve on discovery call bar */
import React from 'react';
import { ArrowUpRight, PhoneCall } from 'lucide-react';
import { BRAND } from '@/lib/whistle-brand';
import { MicrofibreFoldCorner, WhistleCurveMark } from '../echo/EchoPrimitives';

const SPECIALIST = [
  {
    name: 'End-of-Lease Commercial Clean',
    guide: 'From $390',
    scope: 'Full kitchen, amenities, glass partitions, and bond inspection sign-off.',
  },
  {
    name: 'Carpet Steam Restoration',
    guide: 'From $210',
    scope: 'Hot-water extraction across open-plan office floors and reception zones.',
  },
  {
    name: 'Atrium & Storefront Glass',
    guide: 'From $180',
    scope: 'Interior and exterior streak-free window detailing across inner Melbourne.',
  },
] as const;

export function Pricing3() {
  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-[#F7F9F8] p-6 md:p-10">
      {/* Echo: Microfibre Fold on specialist pricing cards, Whistle Curve on direct call banner */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-medium tracking-[0.06em] text-[#166F64]">
            Once-Off & Specialist Services
          </p>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-[#14201E]">
            Fixed-scope pricing for one-off resets.
          </h2>
        </div>

        <a
          href={`tel:${BRAND.phones[1].replace(/[^0-9]/g, '')}`}
          className="group inline-flex items-center gap-2.5 self-start rounded-xl border border-[#DCE5E2] bg-white px-4 py-2.5 text-xs font-medium text-[#14201E] hover:border-[#166F64]/45 hover:text-[#166F64] transition-colors whitespace-nowrap"
        >
          <PhoneCall className="h-3.5 w-3.5 text-[#166F64]" aria-hidden="true" />
          <span>{BRAND.phones[1]}</span>
          <WhistleCurveMark />
        </a>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-3">
        {SPECIALIST.map((item) => (
          <a
            key={item.name}
            href="#specialist-quote"
            className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#DCE5E2] bg-white p-6 pb-10 transition-colors duration-[220ms] hover:border-[#166F64]/40 focus-visible:outline-2 focus-visible:outline-[#166F64]"
          >
            <div>
              <p className="text-xl font-semibold tabular-nums text-[#166F64]">
                {item.guide}
              </p>
              <h3 className="mt-2 text-base font-semibold text-[#14201E]">{item.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#526460]">{item.scope}</p>
            </div>
            <MicrofibreFoldCorner icon={<ArrowUpRight className="h-3.5 w-3.5" />} />
          </a>
        ))}
      </div>
    </section>
  );
}
