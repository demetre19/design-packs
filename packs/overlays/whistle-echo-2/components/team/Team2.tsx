/* Echo: 02 The Eucalyptus Plume — translucent botanical plumes bloom softly from the top-right corner of value rows. */
'use client';

import { CORE_VALUES } from '@/lib/brand';
import { EucalyptusPlume } from '@/components/echo/EchoDecorators';

export function Team2() {
  return (
    <section className="rounded-2xl bg-[#F6F9F8] border border-[#D9E6E3] p-8 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Echo: 02 The Eucalyptus Plume — translucent botanical plumes bloom softly from the top-right corner of value rows. */}
      <div className="lg:col-span-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#166F64]">
          Core Values
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#132A26]">
          Built to give cleaners respect, clarity, and pride
        </h2>
        <p className="mt-3 text-sm leading-[1.65] text-[#4B6762]">
          Every routine is guided by five core commitments shared between our leadership team,
          cleaners, and Melbourne clients.
        </p>
      </div>

      <div className="lg:col-span-7 space-y-2.5">
        {CORE_VALUES.map((val, i) => (
          <div
            key={val.title}
            className="group relative overflow-hidden rounded-2xl bg-white border border-[#D9E6E3] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
          >
            <EucalyptusPlume />
            <div className="relative z-10 flex items-center gap-3">
              <span className="text-xs font-semibold text-[#166F64] tabular-nums">
                0{i + 1}
              </span>
              <span className="text-sm font-semibold text-[#132A26]">{val.title}</span>
            </div>
            <span className="relative z-10 text-xs text-[#4B6762]">{val.detail}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
