'use client';
/* Echo: Eucalyptus Vapor — curved open brackets flank the direct email action on hover */
import {useState} from 'react';
import {Mail} from 'lucide-react';
import {WHISTLE_FACTS} from '@/lib/whistle-data';

export function Footer2() {
  const [hovered, setHovered] = useState(false);

  return (
    <footer className="rounded-2xl bg-[#F8FBFA] border border-[#166F64]/12 px-8 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
      {/* Echo: Eucalyptus Vapor — curved brackets cradle the studio email contact */}
      <div>
        <p className="text-sm font-semibold text-[#122623]">{WHISTLE_FACTS.brandName}</p>
        <p className="mt-1 text-xs text-[#546E6A]">
          Truganina HQ · South Melbourne Studio · Est. {WHISTLE_FACTS.founded}
        </p>
      </div>

      <a
        href={`mailto:${WHISTLE_FACTS.email}`}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="inline-flex items-center px-3 py-2 text-sm font-semibold text-[#166F64]"
      >
        <span
          aria-hidden="true"
          className="h-6 w-2 rounded-l-full border-l-[1.5px] border-[#166F64]"
          style={{
            opacity: hovered ? 1 : 0.35,
            transform: hovered ? 'translateX(-4px)' : 'translateX(0px)',
            transition: 'transform 200ms ease-out, opacity 200ms ease-out',
          }}
        />
        <span className="inline-flex items-center gap-2 px-2.5 whitespace-nowrap">
          <Mail className="h-4 w-4" />
          <span>{WHISTLE_FACTS.email}</span>
        </span>
        <span
          aria-hidden="true"
          className="h-6 w-2 rounded-r-full border-r-[1.5px] border-[#166F64]"
          style={{
            opacity: hovered ? 1 : 0.35,
            transform: hovered ? 'translateX(4px)' : 'translateX(0px)',
            transition: 'transform 200ms ease-out, opacity 200ms ease-out',
          }}
        />
      </a>
    </footer>
  );
}
