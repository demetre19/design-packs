/* Echo: Numbered onboarding steps reveal a continuous lateral #166F64 squeegee pass along each horizontal band. */
'use client';

import { PROCESS_STEPS } from '@/lib/brand';

export function Feature3() {
  return (
    <section className="rounded-2xl bg-white border border-[#D9E6E3] p-8 md:p-10">
      {/* Echo: Numbered onboarding steps reveal a continuous lateral #166F64 squeegee pass along each horizontal band. */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E1ECE9]">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#166F64]">
            24-Hour Onboarding
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#132A26]">
            Four deliberate steps from enquiry to spotless hand-over
          </h2>
        </div>
        <span className="text-xs font-medium text-[#4B6762]">Zero lock-in agreements</span>
      </div>

      <ol className="mt-6 space-y-3">
        {PROCESS_STEPS.map((item) => (
          <li
            key={item.step}
            className="group relative overflow-hidden rounded-xl bg-[#F6F9F8] border border-[#E1ECE9] px-6 py-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-full bg-[#166F64]/[0.07] border-r-2 border-[#166F64] -translate-x-[calc(100%-2px)] group-hover:translate-x-0 transition-transform duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            />
            <span className="relative z-10 md:col-span-1 text-sm font-semibold text-[#166F64] tabular-nums">
              {item.step}
            </span>
            <h3 className="relative z-10 md:col-span-4 text-base font-semibold text-[#132A26]">
              {item.title}
            </h3>
            <p className="relative z-10 md:col-span-7 text-sm text-[#4B6762] leading-relaxed">
              {item.detail}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
