/* Echo: Microfibre Sweep on editorial quote strip rows */
import React from 'react';
import { SweepSheenOverlay, SweepTab } from '../echo/EchoPrimitives';

const LONGFORM_VOICES = [
  {
    name: 'Bob G.',
    org: 'Atomos · Head of Content Production',
    quote:
      'Whistle Clean cleaned our premises three times a week. Their work and staff were first rate—honest, friendly, and prompt whenever extra needs came up.',
  },
  {
    name: 'Steven Gringlas',
    org: 'Yellow Desk · Coworking Founder',
    quote:
      'I particularly appreciate the check-ins every 60 to 90 days with our account manager. Way more consistent than any cleaning company we used previously.',
  },
] as const;

export function Testimonial3() {
  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-[#F7F9F8] p-6 md:p-10">
      {/* Echo: Microfibre Sweep passing cleanly across long-form review rows */}
      <div className="flex flex-col justify-between gap-2 pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-medium tracking-[0.06em] text-[#166F64]">
            Long-Term Partnerships
          </p>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-[#14201E]">
            Consistent care confirmed 90 days at a time.
          </h2>
        </div>
      </div>

      <div className="space-y-4">
        {LONGFORM_VOICES.map((item) => (
          <article
            key={item.name}
            tabIndex={0}
            className="group relative flex items-start gap-4 overflow-hidden rounded-2xl border border-[#DCE5E2] bg-white p-6 focus-visible:outline-2 focus-visible:outline-[#166F64]"
          >
            <SweepSheenOverlay />
            <SweepTab />
            <div className="relative z-10">
              <p className="text-base leading-relaxed text-[#14201E]">
                &ldquo;{item.quote}&rdquo;
              </p>
              <p className="mt-3 text-xs font-medium text-[#526460]">
                <span className="font-semibold text-[#166F64]">{item.name}</span> · {item.org}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
