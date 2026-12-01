/* Echo: 06 The Breath Mark — twin open #166F64 arcs frame the active review play glyph and rotate 45deg cleanly. */
'use client';

import { useState } from 'react';
import { Play } from 'lucide-react';
import { TESTIMONIALS } from '@/lib/brand';
import { BreathMark } from '@/components/echo/EchoDecorators';

export function Testimonial2() {
  const [index, setIndex] = useState(0);
  const current = TESTIMONIALS[index];

  return (
    <section className="rounded-2xl bg-white border border-[#D9E6E3] p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      {/* Echo: 06 The Breath Mark — twin open #166F64 arcs frame the active review play glyph and rotate 45deg cleanly. */}
      <div className="lg:col-span-4 space-y-2">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#166F64] mb-3">
          Verified Reviews
        </p>
        {TESTIMONIALS.map((item, i) => {
          const active = i === index;
          return (
            <button
              key={item.company}
              type="button"
              onClick={() => setIndex(i)}
              className={`group w-full text-left rounded-2xl border border-[#E1ECE9] px-4 py-3 cursor-pointer flex items-center gap-3.5 transition-colors duration-[260ms] ${
                active ? 'bg-[#E9F3F1]' : 'bg-[#F6F9F8]'
              }`}
            >
              <BreathMark active={active}>
                <Play className="w-3 h-3 text-[#166F64] fill-[#166F64]" />
              </BreathMark>
              <span className="block">
                <span className="block text-sm font-semibold text-[#132A26]">{item.company}</span>
                <span className="block text-xs text-[#4B6762]">{item.author}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="lg:col-span-8 rounded-2xl bg-[#F6F9F8] border border-[#E1ECE9] p-8 md:p-10">
        <blockquote className="text-xl sm:text-2xl font-medium leading-[1.4] tracking-[-0.015em] text-[#132A26]">
          “{current.quote}”
        </blockquote>
        <div className="mt-6 pt-5 border-t border-[#D9E6E3] flex flex-wrap items-center justify-between gap-2 text-sm">
          <span className="font-semibold text-[#132A26]">{current.author}</span>
          <span className="text-[#4B6762]">
            {current.role} · {current.company}
          </span>
        </div>
      </div>
    </section>
  );
}
