/* Echo: Microfibre Sweep across active nav link surface, Whistle Curve on call button */
'use client';

import React, { useState } from 'react';
import { PhoneCall } from 'lucide-react';
import { BRAND } from '@/lib/whistle-brand';
import { SweepSheenOverlay, WhistleCurveMark } from '../echo/EchoPrimitives';

const ITEMS = ['Office', 'Medical', 'Childcare', 'Windows', 'Reviews'] as const;

export function Navbar2() {
  const [active, setActive] = useState<(typeof ITEMS)[number]>('Office');

  return (
    <header className="rounded-2xl border border-[#DCE5E2] bg-[#F7F9F8] px-6 py-3.5">
      {/* Echo: Microfibre Sweep across segmented navigation tabs, Whistle Curve on primary call CTA */}
      <div className="flex flex-wrap items-center justify-between gap-8">
        <a
          href="#top"
          className="text-base font-semibold tracking-[-0.02em] text-[#14201E] whitespace-nowrap shrink-0"
        >
          {BRAND.name}
        </a>

        <nav aria-label="Service navigation" className="hidden lg:flex items-center gap-1 rounded-xl border border-[#DCE5E2] bg-white p-1">
          {ITEMS.map((item) => {
            const isSelected = active === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setActive(item)}
                className={`group relative overflow-hidden rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isSelected
                    ? 'bg-[#166F64] text-white'
                    : 'text-[#526460] hover:text-[#14201E]'
                }`}
              >
                {!isSelected && <SweepSheenOverlay />}
                <span className="relative z-10">{item}</span>
              </button>
            );
          })}
        </nav>

        <a
          href={`tel:${BRAND.phones[0].replace(/[^0-9]/g, '')}`}
          className="group inline-flex items-center gap-2 rounded-xl bg-[#166F64] px-4 py-2 text-xs font-medium text-white hover:bg-[#125B52] transition-colors whitespace-nowrap shrink-0"
        >
          <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{BRAND.phones[0]}</span>
          <WhistleCurveMark />
        </a>
      </div>
    </header>
  );
}
