/* Echo: Microfibre Fold on client testimonial cards */
import React from 'react';
import { Quote } from 'lucide-react';
import { TESTIMONIALS } from '@/lib/whistle-brand';
import { MicrofibreFoldCorner } from '../echo/EchoPrimitives';

export function Testimonial1() {
  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-white p-6 md:p-10">
      {/* Echo: Microfibre Fold tucked cleanly into each client proof card */}
      <div className="max-w-2xl">
        <p className="text-xs font-medium tracking-[0.06em] text-[#166F64]">
          Client Voices · Melbourne
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#14201E]">
          Trusted across studios, publishers, and tech teams.
        </h2>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
        {TESTIMONIALS.map((item) => (
          <article
            key={item.author}
            tabIndex={0}
            className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E6ECEA] bg-[#F7F9F8] p-6 pb-10 transition-colors duration-[220ms] hover:border-[#166F64]/35 hover:bg-white focus-visible:outline-2 focus-visible:outline-[#166F64]"
          >
            <div>
              <Quote className="h-5 w-5 text-[#166F64]/60" aria-hidden="true" />
              <p className="mt-4 text-sm leading-[1.65] text-[#14201E]">
                &ldquo;{item.quote}&rdquo;
              </p>
            </div>

            <div className="mt-6 border-t border-[#E6ECEA] pt-4 pr-8">
              <p className="text-sm font-semibold text-[#14201E]">{item.author}</p>
              <p className="text-xs text-[#526460]">
                {item.role} · {item.company}
              </p>
            </div>

            <MicrofibreFoldCorner />
          </article>
        ))}
      </div>
    </section>
  );
}
