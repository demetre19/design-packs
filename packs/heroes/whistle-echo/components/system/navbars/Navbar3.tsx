'use client';
/* Echo: Parting Horizon — bottom navigation threshold parts outward beneath the hovered link */
import {useState} from 'react';
import {WHISTLE_FACTS} from '@/lib/whistle-data';

export function Navbar3() {
  const [hovered, setHovered] = useState(false);

  return (
    <header
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="rounded-xl bg-[#F8FBFA] px-6 pt-4 pb-3"
    >
      {/* Echo: Parting Horizon — full-width twin threshold hairlines part gently across the center gap */}
      <div className="flex items-center justify-between gap-8">
        <a href="#top" className="text-base font-semibold tracking-tight text-[#166F64] whitespace-nowrap shrink-0">
          {WHISTLE_FACTS.shortName}
        </a>

        <nav aria-label="Navbar 3 links" className="hidden md:flex items-center gap-6 text-sm font-medium text-[#39524E]">
          <a href="#our-why" className="hover:text-[#122623] transition-colors whitespace-nowrap shrink-0">Our Why</a>
          <a href="#guides" className="hover:text-[#122623] transition-colors whitespace-nowrap shrink-0">Natural Guides</a>
          <a href="#reviews" className="hover:text-[#122623] transition-colors whitespace-nowrap shrink-0">Reviews</a>
          <a href="#contact" className="hover:text-[#122623] transition-colors whitespace-nowrap shrink-0">Contact</a>
        </nav>

        <a
          href="#call"
          className="text-xs font-semibold text-[#166F64] hover:text-[#122623] transition-colors whitespace-nowrap shrink-0 tabular-nums"
        >
          {WHISTLE_FACTS.phonePrimary}
        </a>
      </div>

      <div aria-hidden="true" className="mt-3.5 flex items-center gap-4 overflow-hidden">
        <span
          className="h-[1px] flex-1 bg-[#166F64]"
          style={{
            opacity: hovered ? 0.7 : 0.2,
            transform: hovered ? 'translateX(-10px)' : 'translateX(0px)',
            transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms ease-out',
          }}
        />
        <span
          className="h-[1px] flex-1 bg-[#166F64]"
          style={{
            opacity: hovered ? 0.7 : 0.2,
            transform: hovered ? 'translateX(10px)' : 'translateX(0px)',
            transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms ease-out',
          }}
        />
      </div>
    </header>
  );
}
