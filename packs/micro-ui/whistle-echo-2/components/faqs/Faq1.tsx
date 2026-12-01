/* Echo: 04 The 90-Day Calibration — open #166F64 flanking margin ticks bracket open FAQ questions in clean space. */
'use client';

import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { FAQ_ITEMS } from '@/lib/brand';
import { CalibrationTicks } from '@/components/echo/EchoDecorators';

export function Faq1() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section className="rounded-2xl bg-white border border-[#D9E6E3] p-8 md:p-10">
      {/* Echo: 04 The 90-Day Calibration — open #166F64 flanking margin ticks bracket open FAQ questions in clean space. */}
      <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[#132A26]">
        Common questions from Melbourne workplace managers
      </h2>

      <div className="mt-6 space-y-2.5">
        {FAQ_ITEMS.map((item, i) => {
          const isOpen = openIndex === i;
          return (
            <div
              key={item.q}
              className="rounded-2xl bg-[#F6F9F8] border border-[#E1ECE9] overflow-hidden"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? -1 : i)}
                className="group w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
              >
                <span className="text-sm font-semibold text-[#132A26]">
                  {isOpen ? <CalibrationTicks active>{item.q}</CalibrationTicks> : item.q}
                </span>
                {isOpen ? (
                  <Minus className="w-4 h-4 text-[#166F64] shrink-0" />
                ) : (
                  <Plus className="w-4 h-4 text-[#166F64] shrink-0" />
                )}
              </button>
              {isOpen && (
                <div className="px-5 pb-5 pt-1 text-sm leading-[1.6] text-[#4B6762]">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
