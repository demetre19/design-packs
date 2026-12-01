/* Echo: 03 The Microfibre Fold — softly tucked #166F64 bottom-right corner folds lift diagonally on suburb route cards. */
'use client';

import { Calendar, MapPin } from 'lucide-react';
import { WHISTLE_BRAND } from '@/lib/brand';
import { MicrofibreFold } from '@/components/echo/EchoDecorators';

export function Hero2() {
  const routes = [
    { suburb: 'Fitzroy & Collingwood', window: '05:30 – 08:00 AM', focus: 'Creative Studios' },
    { suburb: 'Melbourne CBD & Southbank', window: '06:00 – 08:30 AM', focus: 'Corporate Offices' },
    { suburb: 'Hawthorn & Richmond', window: '06:30 – 09:00 AM', focus: 'Clinics & Childcare' },
  ];

  return (
    <section className="rounded-2xl bg-white border border-[#D9E6E3] p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
      {/* Echo: 03 The Microfibre Fold — softly tucked #166F64 bottom-right corner folds lift diagonally on suburb route cards. */}
      <div className="lg:col-span-7 flex flex-col justify-between">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#166F64]">
            Melbourne Workplace Care
          </span>
          <h1 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.1] text-[#132A26] text-balance">
            Arrive at 8:30 AM to pale timber, clear glass, and calm order.
          </h1>
          <p className="mt-4 text-base leading-[1.6] text-[#4B6762] max-w-xl">
            From South Melbourne to Fitzroy, our dedicated teams maintain workplaces without
            synthetic chemical residue or rigid contracts.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <button
            type="button"
            className="group relative overflow-hidden inline-flex items-center gap-2.5 rounded-2xl bg-[#F6F9F8] border border-[#D9E6E3] pl-5 pr-9 py-3 text-sm font-medium text-[#132A26] cursor-pointer whitespace-nowrap"
          >
            <Calendar className="w-4 h-4 text-[#166F64]" />
            <span>Book 10-Min Discovery Call</span>
            <MicrofibreFold />
          </button>
          <span className="text-xs font-medium text-[#4B6762] tabular-nums">
            Direct line: {WHISTLE_BRAND.phones[0]}
          </span>
        </div>
      </div>

      <div className="lg:col-span-5 rounded-xl bg-[#F6F9F8] border border-[#E1ECE9] p-6 flex flex-col justify-between">
        <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.12em] text-[#4B6762]">
          <span>Morning Dispatch</span>
          <MapPin className="w-4 h-4 text-[#166F64]" />
        </div>

        <div className="mt-5 space-y-2.5">
          {routes.map((route) => (
            <div
              key={route.suburb}
              className="group relative overflow-hidden rounded-2xl bg-white pl-4 pr-9 py-3.5 border border-[#E1ECE9]"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-medium text-[#132A26]">{route.suburb}</span>
                <span className="text-xs text-[#166F64] font-medium tabular-nums">
                  {route.window}
                </span>
              </div>
              <p className="text-xs text-[#4B6762] mt-0.5">{route.focus}</p>
              <MicrofibreFold />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
