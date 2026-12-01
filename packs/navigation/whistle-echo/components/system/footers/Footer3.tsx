'use client';
/* Echo: Sapling Ring — Tree-Nation footer pledge rotates its open growth-ring 60deg on hover */
import {useState} from 'react';
import {WHISTLE_FACTS} from '@/lib/whistle-data';

export function Footer3() {
  const [hovered, setHovered] = useState(false);

  return (
    <footer className="rounded-2xl bg-[#122623] text-[#F8FBFA] px-8 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
      {/* Echo: Sapling Ring — inverted botanical pledge emblem animates on hover */}
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="flex items-center gap-4 cursor-default"
      >
        <span aria-hidden="true" className="relative flex h-9 w-9 shrink-0 items-center justify-center">
          <span
            className="absolute inset-0 rounded-full border-2 border-[#E6F1EE] border-t-transparent"
            style={{
              transform: hovered ? 'rotate(60deg)' : 'rotate(-15deg)',
              transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          />
          <span
            className="h-2 w-2 rounded-full bg-[#E6F1EE]"
            style={{
              transform: hovered ? 'scale(1.25)' : 'scale(1)',
              transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          />
        </span>
        <div>
          <p className="text-sm font-semibold">
            {WHISTLE_FACTS.treesPlanted} Trees Planted · {WHISTLE_FACTS.hectaresReforested} Reforested
          </p>
          <p className="text-xs text-[#E6F1EE]/75">
            Tree-Nation Verified Impact across {WHISTLE_FACTS.countriesImpacted} countries
          </p>
        </div>
      </div>

      <div className="text-xs text-[#E6F1EE]/80 tabular-nums">
        {WHISTLE_FACTS.phonePrimary} · {WHISTLE_FACTS.website}
      </div>
    </footer>
  );
}
