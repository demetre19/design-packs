/* Echo: Microfibre Sweep on two-column FAQ question cards, Breath of Clearance on contact button */
import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { FAQS } from '@/lib/whistle-brand';
import { BreathButton, SweepSheenOverlay, SweepTab } from '../echo/EchoPrimitives';

export function Faq2() {
  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-[#F7F9F8] p-6 md:p-10">
      {/* Echo: Breath of Clearance on side contact CTA, Microfibre Sweep across FAQ cards */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="text-xs font-medium tracking-[0.06em] text-[#166F64]">
            Service Clarity
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#14201E]">
            Everything you need to know about our terms.
          </h2>
          <div className="mt-6">
            <BreathButton href="#contact">
              <span>Ask Ivan Directly</span>
              <ArrowUpRight className="h-4 w-4 text-[#166F64]" aria-hidden="true" />
            </BreathButton>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
          {FAQS.map((faq) => (
            <div
              key={faq.question}
              tabIndex={0}
              className="group relative flex items-start gap-3 overflow-hidden rounded-2xl border border-[#DCE5E2] bg-white p-5 focus-visible:outline-2 focus-visible:outline-[#166F64]"
            >
              <SweepSheenOverlay />
              <SweepTab />
              <div className="relative z-10">
                <h3 className="text-sm font-semibold text-[#14201E]">{faq.question}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#526460]">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
