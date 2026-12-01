/* Echo: 03 The Microfibre Fold — bottom-right curved #166F64 fold tucks cleanly into dual-action walkthrough panels. */
'use client';

import { Calendar, Phone } from 'lucide-react';
import { WHISTLE_BRAND } from '@/lib/brand';
import { MicrofibreFold } from '@/components/echo/EchoDecorators';

export function Cta2() {
  return (
    <section className="rounded-2xl bg-white border border-[#D9E6E3] p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-5">
      {/* Echo: 03 The Microfibre Fold — bottom-right curved #166F64 fold tucks cleanly into dual-action walkthrough panels. */}
      <a
        href="#walkthrough"
        className="group relative overflow-hidden rounded-2xl bg-[#F6F9F8] border border-[#E1ECE9] p-6 pr-10 flex items-start justify-between gap-4"
      >
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#166F64]">
            Site Walkthrough
          </span>
          <h3 className="mt-2 text-lg font-semibold text-[#132A26]">
            Schedule a 10-minute discovery call
          </h3>
          <p className="mt-1 text-sm text-[#4B6762]">
            Map your Melbourne studio zones and receive an itemised quote in 24 hours.
          </p>
        </div>
        <Calendar className="w-5 h-5 text-[#166F64] shrink-0 mt-1" />
        <MicrofibreFold />
      </a>

      <a
        href="tel:0370032223"
        className="group relative overflow-hidden rounded-2xl bg-[#F6F9F8] border border-[#E1ECE9] p-6 pr-10 flex items-start justify-between gap-4"
      >
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#166F64]">
            Melbourne Office
          </span>
          <h3 className="mt-2 text-lg font-semibold text-[#132A26] tabular-nums">
            {WHISTLE_BRAND.phones[0]}
          </h3>
          <p className="mt-1 text-sm text-[#4B6762]">
            Speak directly with our South Melbourne coordination desk.
          </p>
        </div>
        <Phone className="w-5 h-5 text-[#166F64] shrink-0 mt-1" />
        <MicrofibreFold />
      </a>
    </section>
  );
}
