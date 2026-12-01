'use client';
/* Record type: Client Endorsement Ribbon | Echo: Eucalyptus Vapor | Hover: curved brackets expand beside client attribution */
import {useState} from 'react';

export function Card8() {
  const [hovered, setHovered] = useState(false);

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="rounded-2xl bg-white border border-[#166F64]/12 px-7 py-5 w-full max-w-2xl flex flex-col md:flex-row md:items-center justify-between gap-5 cursor-default"
    >
      {/* Record type: Client Endorsement Ribbon | Echo: Eucalyptus Vapor | Hover: curved brackets breathe outward */}
      <p className="text-sm font-medium text-[#122623] max-w-md">
        “Ivan is very diligent and a great point of contact. Cleaning is consistently of a high standard.”
      </p>

      <div className="inline-flex items-center shrink-0">
        <span
          aria-hidden="true"
          className="h-7 w-2 rounded-l-full border-l-2 border-[#166F64]"
          style={{
            opacity: hovered ? 1 : 0.35,
            transform: hovered ? 'translateX(-4px)' : 'translateX(0px)',
            transition: 'transform 200ms ease-out, opacity 200ms ease-out',
          }}
        />
        <div className="px-2.5 text-right">
          <p className="text-xs font-semibold text-[#122623]">Catherine J.</p>
          <p className="text-xs text-[#546E6A]">Cambridge University Press</p>
        </div>
        <span
          aria-hidden="true"
          className="h-7 w-2 rounded-r-full border-r-2 border-[#166F64]"
          style={{
            opacity: hovered ? 1 : 0.35,
            transform: hovered ? 'translateX(4px)' : 'translateX(0px)',
            transition: 'transform 200ms ease-out, opacity 200ms ease-out',
          }}
        />
      </div>
    </article>
  );
}
