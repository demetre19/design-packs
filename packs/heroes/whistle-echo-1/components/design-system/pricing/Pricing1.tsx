/* Echo: Canopy Arch crowning the featured tier, Breath of Clearance on tier CTAs */
import React from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { PRICING_TIERS } from '@/lib/whistle-brand';
import { BreathButton, CanopyArchCrown } from '../echo/EchoPrimitives';

export function Pricing1() {
  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-white p-6 md:p-10">
      {/* Echo: Canopy Arch on the recommended Workplace & Medical tier, Breath of Clearance on CTAs */}
      <div className="max-w-2xl">
        <p className="text-xs font-medium tracking-[0.06em] text-[#166F64]">
          Transparent Visit Estimates
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#14201E]">
          Flexible agreements with zero lock-in clauses.
        </h2>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
        {PRICING_TIERS.map((tier) => (
          <div
            key={tier.name}
            tabIndex={0}
            className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-6 focus-visible:outline-2 focus-visible:outline-[#166F64] ${
              tier.featured
                ? 'border-[#166F64]/45 bg-[#F4F8F6]'
                : 'border-[#E6ECEA] bg-[#F7F9F8]'
            }`}
          >
            {tier.featured && <CanopyArchCrown />}

            <div>
              <div className="flex items-center justify-between text-xs text-[#526460]">
                <span className="font-medium text-[#166F64]">{tier.cadence}</span>
                {tier.featured && <span className="font-medium text-[#14201E]">Most Popular</span>}
              </div>

              <h3 className="mt-3 text-lg font-semibold text-[#14201E]">{tier.name}</h3>
              <div className="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <span className="text-2xl font-semibold tabular-nums tracking-[-0.02em] text-[#14201E] whitespace-nowrap">
                  {tier.priceHint}
                </span>
                <span className="text-xs text-[#526460] whitespace-nowrap">{tier.unit}</span>
              </div>
              <p className="mt-2 text-sm text-[#526460]">{tier.description}</p>

              <ul className="mt-6 space-y-2.5 border-t border-[#DCE5E2] pt-5 text-sm text-[#14201E]">
                {tier.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#166F64]" aria-hidden="true" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <BreathButton href="#quote" className="w-full">
                <span>Request Site Quote</span>
                <ArrowUpRight className="h-4 w-4 text-[#166F64]" aria-hidden="true" />
              </BreathButton>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
