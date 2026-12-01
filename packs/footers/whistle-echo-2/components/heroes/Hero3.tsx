/* Echo: 04 The 90-Day Calibration — two soft-capped 2.5px #166F64 flanking brackets calibrate the typographic action link in open space. */
'use client';

import { ArrowUpRight } from 'lucide-react';
import { WHISTLE_BRAND } from '@/lib/brand';
import { CalibrationTicks } from '@/components/echo/EchoDecorators';

export function Hero3() {
  return (
    <section className="rounded-2xl bg-[#F6F9F8] border border-[#D9E6E3] px-8 py-16 md:px-14 md:py-20">
      {/* Echo: 04 The 90-Day Calibration — two soft-capped 2.5px #166F64 flanking brackets calibrate the typographic action link in open space. */}
      <div className="max-w-4xl">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4B6762]">
          {WHISTLE_BRAND.tagline}
        </p>
        <h1 className="mt-5 text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.06] text-[#132A26] text-balance">
          “{WHISTLE_BRAND.manifesto}”
        </h1>

        <div className="mt-10 pt-6 border-t border-[#D9E6E3] flex flex-wrap items-center justify-between gap-4">
          <span className="text-sm text-[#4B6762]">
            Serving Melbourne CBD, Fitzroy, Collingwood, Richmond &amp; South Melbourne
          </span>

          <a
            href="#services"
            className="group inline-flex items-center px-2 py-2 text-sm font-medium text-[#132A26] whitespace-nowrap"
          >
            <CalibrationTicks>
              <span className="inline-flex items-center gap-2">
                <span>Explore Six Cleaning Disciplines</span>
                <ArrowUpRight className="w-4 h-4 text-[#166F64]" />
              </span>
            </CalibrationTicks>
          </a>
        </div>
      </div>
    </section>
  );
}
