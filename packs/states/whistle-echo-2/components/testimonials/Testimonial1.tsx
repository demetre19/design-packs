/* Echo: 05 The Sunlit Threshold — soft 18-degree morning light beams wash across warm mineral client endorsement strips. */
'use client';

import { Quote } from 'lucide-react';
import { TESTIMONIALS } from '@/lib/brand';
import { SunlitShaft } from '@/components/echo/EchoDecorators';

export function Testimonial1() {
  const featured = TESTIMONIALS.slice(0, 3);

  return (
    <section className="rounded-2xl bg-[#F6F9F8] border border-[#D9E6E3] p-8 md:p-10">
      {/* Echo: 05 The Sunlit Threshold — soft 18-degree morning light beams wash across warm mineral client endorsement strips. */}
      <div className="max-w-xl">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#166F64]">
          Client Stories
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#132A26]">
          Trusted by Melbourne offices, publishers, and studios
        </h2>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        {featured.map((item) => (
          <figure
            key={item.company}
            className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-white to-[#E9F3F1] border border-[#D9E6E3] p-6 flex flex-col justify-between"
          >
            <SunlitShaft />
            <div className="relative z-10">
              <Quote className="w-4 h-4 text-[#166F64]" />
              <blockquote className="mt-4 text-sm leading-[1.65] text-[#132A26]">
                “{item.quote}”
              </blockquote>
            </div>
            <figcaption className="relative z-10 mt-6 pt-4 border-t border-[#D9E6E3]">
              <div className="text-sm font-semibold text-[#132A26]">{item.author}</div>
              <div className="text-xs text-[#4B6762]">
                {item.role} · {item.company}
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
