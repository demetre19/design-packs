'use client';
/* Echo: Squeegee Pass — primary header CTA glides a 14-degree daylight sheen across its face on hover */
import {useState} from 'react';
import {ArrowUpRight} from 'lucide-react';
import {WHISTLE_FACTS} from '@/lib/whistle-data';

export function Navbar2() {
  const [ctaHover, setCtaHover] = useState(false);

  return (
    <header className="rounded-xl bg-white border border-[#166F64]/12 px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4 sm:gap-8">
      {/* Echo: Squeegee Pass — top bar conversion action runs a 14-degree specular pass on hover */}
      <a href="#top" className="text-base sm:text-lg font-semibold tracking-tight text-[#122623] whitespace-nowrap shrink-0">
        {WHISTLE_FACTS.brandName}
      </a>

      <nav aria-label="Navbar 2 links" className="hidden md:flex items-center gap-6 text-sm font-medium text-[#39524E]">
        <a href="#office" className="hover:text-[#166F64] transition-colors whitespace-nowrap shrink-0">Office</a>
        <a href="#medical" className="hover:text-[#166F64] transition-colors whitespace-nowrap shrink-0">Medical</a>
        <a href="#childcare" className="hover:text-[#166F64] transition-colors whitespace-nowrap shrink-0">Childcare</a>
        <a href="#specialist" className="hover:text-[#166F64] transition-colors whitespace-nowrap shrink-0">Specialist</a>
      </nav>

      <button
        type="button"
        onMouseEnter={() => setCtaHover(true)}
        onMouseLeave={() => setCtaHover(false)}
        className="relative overflow-hidden rounded-lg bg-[#166F64] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-transparent via-white/45 to-transparent"
          style={{
            transform: ctaHover ? 'translateX(190%) skewX(-14deg)' : 'translateX(-25%) skewX(-14deg)',
            opacity: ctaHover ? 0.9 : 0.35,
            transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1), opacity 220ms ease-out',
          }}
        />
        <span className="relative z-10 inline-flex items-center gap-1.5">
          <span>Book Walkthrough</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </button>
    </header>
  );
}
