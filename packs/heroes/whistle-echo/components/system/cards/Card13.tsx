'use client';
/* Record type: Inverted Brand Manifesto Plate | Echo: Eucalyptus Vapor | Hover: curved mint brackets expand around core ethos */
import {useState} from 'react';

export function Card13() {
  const [hovered, setHovered] = useState(false);

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="rounded-2xl bg-[#166F64] p-7 text-white max-w-sm cursor-default"
    >
      {/* Record type: Inverted Brand Manifesto Plate | Echo: Eucalyptus Vapor | Hover: curved brackets open */}
      <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[#E6F1EE]">Whistle Clean Ethos</p>
      <div className="mt-4 flex items-center">
        <span
          aria-hidden="true"
          className="h-10 w-2 rounded-l-full border-l-2 border-[#E6F1EE] shrink-0"
          style={{
            opacity: hovered ? 1 : 0.45,
            transform: hovered ? 'translateX(-4px)' : 'translateX(0px)',
            transition: 'transform 200ms ease-out, opacity 200ms ease-out',
          }}
        />
        <p className="px-3 text-base font-medium leading-snug">
          Cleaning with love and integrity—empowering the people who care for your space.
        </p>
        <span
          aria-hidden="true"
          className="h-10 w-2 rounded-r-full border-r-2 border-[#E6F1EE] shrink-0"
          style={{
            opacity: hovered ? 1 : 0.45,
            transform: hovered ? 'translateX(4px)' : 'translateX(0px)',
            transition: 'transform 200ms ease-out, opacity 200ms ease-out',
          }}
        />
      </div>
    </article>
  );
}
