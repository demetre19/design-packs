/* Echo: Eucalyptus Droplet inline beside each accordion question */
'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '@/lib/whistle-brand';
import { EucalyptusDroplet } from '../echo/EchoPrimitives';

export function Faq1() {
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-white p-6 md:p-10">
      {/* Echo: Eucalyptus Droplet expanding cleanly on active/hovered FAQ rows */}
      <div className="mx-auto max-w-3xl">
        <p className="text-xs font-medium tracking-[0.06em] text-[#166F64]">
          Common Questions
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#14201E]">
          Straight answers before we visit your site.
        </h2>

        <div className="mt-7 divide-y divide-[#E6ECEA] border-y border-[#E6ECEA]">
          {FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={faq.question} className="py-4">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  className="group flex w-full items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#166F64]"
                >
                  <span className="inline-flex items-center gap-3 text-sm font-semibold text-[#14201E]">
                    <EucalyptusDroplet active={isOpen} />
                    <span>{faq.question}</span>
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-4 w-4 shrink-0 text-[#526460] transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#166F64]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-3 pl-6 text-sm leading-relaxed text-[#526460]">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
