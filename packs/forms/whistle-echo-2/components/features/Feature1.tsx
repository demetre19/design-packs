/* Echo: 03 The Microfibre Fold — bottom-right curved #166F64 cloth folds lift diagonally across each compliance tile. */
'use client';

import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '@/lib/brand';
import { MicrofibreFold } from '@/components/echo/EchoDecorators';

export function Feature1() {
  return (
    <section className="rounded-2xl bg-white border border-[#D9E6E3] p-8 md:p-10">
      {/* Echo: 03 The Microfibre Fold — bottom-right curved #166F64 cloth folds lift diagonally across each compliance tile. */}
      <div className="max-w-2xl">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#166F64]">
          Six Cleaning Disciplines
        </p>
        <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#132A26]">
          Tailored routines for every Melbourne floorplan
        </h2>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {SERVICES.map((service) => (
          <div
            key={service.slug}
            className="group relative overflow-hidden rounded-2xl bg-[#F6F9F8] border border-[#E1ECE9] p-6 pb-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-[#166F64] tabular-nums">
                <span>{service.code}</span>
                <span className="text-[#4B6762] font-medium">{service.short}</span>
              </div>
              <h3 className="mt-3 text-lg font-semibold text-[#132A26]">{service.title}</h3>
              <p className="mt-2 text-sm leading-[1.6] text-[#4B6762]">{service.summary}</p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#E1ECE9] pr-8 flex items-center justify-between text-xs font-semibold text-[#166F64]">
              <span>{service.cta}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </div>
            <MicrofibreFold />
          </div>
        ))}
      </div>
    </section>
  );
}
