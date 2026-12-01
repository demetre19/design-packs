/* Echo: Breath of Clearance framing primary quote CTA beside quiet Melbourne phone reference */
import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { BRAND } from '@/lib/whistle-brand';
import { BreathButton } from '../echo/EchoPrimitives';

export function Cta1() {
  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-[#F4F8F6] px-6 py-12 md:px-12">
      {/* Echo: Breath of Clearance on the centered quote CTA */}
      <div className="mx-auto flex max-w-4xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div>
          <p className="text-xs font-medium tracking-[0.06em] text-[#166F64]">
            24-Hour Quote Turnaround
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#14201E]">
            Ready for brighter, calmer Melbourne mornings?
          </h2>
          <p className="mt-1.5 text-sm text-[#526460]">
            No lock-in contracts · Call {BRAND.phones[1]} or book a 10-minute site walk.
          </p>
        </div>

        <BreathButton href="#quote">
          <span>Book Your Walk-Through</span>
          <ArrowUpRight className="h-4 w-4 text-[#166F64]" aria-hidden="true" />
        </BreathButton>
      </div>
    </section>
  );
}
