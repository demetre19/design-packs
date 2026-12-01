'use client';
/* Echo: Eucalyptus Vapor — curved open flank brackets breathe outward by 5px with botanical mist on hover */
import {useState} from 'react';
import {Leaf} from 'lucide-react';

export function Hero5() {
  const [hovered, setHovered] = useState(false);

  return (
    <section className="rounded-2xl bg-[#F8FBFA] border border-[#166F64]/10 px-6 py-16 md:py-24 text-center">
      {/* Echo: Eucalyptus Vapor — central action framed by open breathing botanical brackets */}
      <div className="mx-auto max-w-2xl">
        <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[#166F64]">
          Clean · Clear · Friendly · Professional
        </p>
        <h1 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.025em] leading-[1.1] text-[#122623] text-balance">
          Spotless Melbourne spaces without harsh chemicals or contracts.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#39524E]">
          From Southbank boardrooms to Fitzroy clinics and Hawthorn early learning rooms, every visit leaves rooms refreshed and breathable.
        </p>

        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onFocus={() => setHovered(true)}
            onBlur={() => setHovered(false)}
            className="relative inline-flex items-center justify-center px-6 py-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#166F64]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full bg-[#E6F1EE]"
              style={{
                opacity: hovered ? 1 : 0,
                transition: 'opacity 200ms ease-out',
              }}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none h-8 w-2.5 rounded-l-full border-l-2 border-[#166F64]"
              style={{
                opacity: hovered ? 1 : 0.4,
                transform: hovered ? 'translateX(-5px)' : 'translateX(0px)',
                transition: 'transform 200ms ease-out, opacity 200ms ease-out',
              }}
            />
            <span className="relative z-10 inline-flex items-center gap-2 px-3 text-sm font-semibold text-[#122623] whitespace-nowrap">
              <Leaf className="h-4 w-4 text-[#166F64]" />
              <span>Start Your Walkthrough</span>
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none h-8 w-2.5 rounded-r-full border-r-2 border-[#166F64]"
              style={{
                opacity: hovered ? 1 : 0.4,
                transform: hovered ? 'translateX(5px)' : 'translateX(0px)',
                transition: 'transform 200ms ease-out, opacity 200ms ease-out',
              }}
            />
          </button>
        </div>
      </div>
    </section>
  );
}
