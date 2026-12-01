/* Echo: Eucalyptus Droplet marking each step in the 4-step Melbourne onboarding sequence */
import React from 'react';
import { EucalyptusDroplet } from '../echo/EchoPrimitives';

const STEPS = [
  {
    step: '01',
    title: 'Short Enquiry Form',
    time: '2 mins',
    body: 'Share your Melbourne suburb, facility type, and preferred cleaning cadence.',
  },
  {
    step: '02',
    title: 'Discovery Call',
    time: '10 mins',
    body: 'Speak directly with our team about hygiene priorities, access, and eco preferences.',
  },
  {
    step: '03',
    title: 'On-Site Appointment',
    time: 'Same week',
    body: 'We walk your floor together so nothing is guessed or under-scoped.',
  },
  {
    step: '04',
    title: 'Tailored Quote',
    time: 'Within 24 hours',
    body: 'Receive a clear fixed-visit scope with zero lock-in contract clauses.',
  },
] as const;

export function Feature3() {
  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-white p-6 md:p-10">
      {/* Echo: Eucalyptus Droplet at the header of each numbered sequence step */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#E6ECEA] pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-medium tracking-[0.06em] text-[#166F64]">
            Booking Process
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#14201E]">
            Four unhurried steps from enquiry to spotless mornings.
          </h2>
        </div>
        <p className="text-xs font-medium text-[#526460]">
          No lock-in contracts · 24h quote SLA
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((item) => (
          <div
            key={item.step}
            tabIndex={0}
            className="group rounded-2xl border border-[#E6ECEA] bg-[#F7F9F8] p-5 transition-colors duration-[240ms] hover:border-[#166F64]/35 hover:bg-white focus-visible:outline-2 focus-visible:outline-[#166F64]"
          >
            <div className="flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-2 font-semibold tabular-nums text-[#166F64]">
                <EucalyptusDroplet />
                <span>Step {item.step}</span>
              </span>
              <span className="text-[#526460]">{item.time}</span>
            </div>

            <h3 className="mt-4 text-base font-semibold text-[#14201E]">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#526460]">{item.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
