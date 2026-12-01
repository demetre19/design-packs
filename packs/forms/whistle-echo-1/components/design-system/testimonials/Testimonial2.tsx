/* Echo: Canopy Arch crowning the featured client endorsement, Eucalyptus Droplet on selector buttons */
'use client';

import React, { useState } from 'react';
import { TESTIMONIALS } from '@/lib/whistle-brand';
import { CanopyArchCrown, EucalyptusDroplet } from '../echo/EchoPrimitives';

export function Testimonial2() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = TESTIMONIALS[activeIdx] ?? TESTIMONIALS[0];

  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-white p-6 md:p-10">
      {/* Echo: Canopy Arch on the spotlight quote frame, Eucalyptus Droplet on client switcher */}
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <div
          tabIndex={0}
          className="group relative overflow-hidden rounded-2xl border border-[#DCE5E2] bg-[#F4F8F6] p-8 lg:col-span-8 focus-visible:outline-2 focus-visible:outline-[#166F64]"
        >
          <CanopyArchCrown />
          <p className="text-xs font-medium tracking-[0.06em] text-[#166F64]">
            Verified Melbourne Client
          </p>
          <blockquote className="mt-4 text-xl leading-[1.45] font-medium tracking-[-0.01em] text-[#14201E] md:text-2xl">
            &ldquo;{current.quote}&rdquo;
          </blockquote>
          <p className="mt-6 text-sm font-semibold text-[#14201E]">
            {current.author}{' '}
            <span className="font-normal text-[#526460]">
              · {current.role}, {current.company}
            </span>
          </p>
        </div>

        <div className="space-y-2.5 lg:col-span-4">
          {TESTIMONIALS.map((item, idx) => {
            const selected = idx === activeIdx;
            return (
              <button
                key={item.company}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`group flex w-full items-center gap-3 rounded-xl border px-4 py-3.5 text-left transition-colors cursor-pointer ${
                  selected
                    ? 'border-[#166F64]/40 bg-[#F4F8F6]'
                    : 'border-[#E6ECEA] bg-white hover:bg-[#F7F9F8]'
                }`}
              >
                <EucalyptusDroplet active={selected} />
                <div>
                  <p className="text-sm font-semibold text-[#14201E]">{item.company}</p>
                  <p className="text-xs text-[#526460]">{item.author}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
