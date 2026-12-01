/* Echo: 05 The Sunlit Threshold — 18-degree daylight beam passes smoothly across each ingredient index row. */
'use client';

import { ArrowRight } from 'lucide-react';
import { NATURAL_GUIDES } from '@/lib/brand';
import { SunlitShaft } from '@/components/echo/EchoDecorators';

export function Blog3() {
  return (
    <section className="rounded-2xl bg-white border border-[#D9E6E3] p-8 md:p-10">
      {/* Echo: 05 The Sunlit Threshold — 18-degree daylight beam passes smoothly across each ingredient index row. */}
      <h2 className="text-xl font-semibold tracking-[-0.02em] text-[#132A26]">
        Ingredient &amp; Dilution Index
      </h2>
      <div className="mt-6 space-y-2.5">
        {NATURAL_GUIDES.map((guide, i) => (
          <a
            key={guide.slug}
            href={`#${guide.slug}`}
            className="group relative overflow-hidden rounded-2xl bg-[#EEF5F3] border border-[#D9E6E3] px-5 py-4 flex flex-wrap items-center justify-between gap-4"
          >
            <SunlitShaft />
            <div className="relative z-10 flex items-center gap-4">
              <span className="text-xs font-semibold text-[#166F64] tabular-nums">
                0{i + 1}
              </span>
              <span className="text-sm font-semibold text-[#132A26]">{guide.title}</span>
            </div>
            <div className="relative z-10 flex items-center gap-4 text-xs text-[#4B6762]">
              <span>{guide.category}</span>
              <span>·</span>
              <span>{guide.readTime}</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#166F64]" />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
