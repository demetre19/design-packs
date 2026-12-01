/* Echo: 04 The 90-Day Calibration — open #166F64 flanking bracket ticks glide outward around the availability trigger. */
'use client';

import { ArrowUpRight } from 'lucide-react';
import { CalibrationTicks } from '@/components/echo/EchoDecorators';

export function Cta3() {
  return (
    <section className="rounded-2xl bg-white border border-[#D9E6E3] px-6 py-4 flex flex-wrap items-center justify-between gap-4">
      {/* Echo: 04 The 90-Day Calibration — open #166F64 flanking bracket ticks glide outward around the availability trigger. */}
      <p className="text-sm text-[#132A26]">
        <span className="font-semibold">Need an urgent end-of-lease or medical clean?</span>{' '}
        <span className="text-[#4B6762]">Same-week inner Melbourne availability.</span>
      </p>
      <a
        href="#enquire"
        className="group inline-flex items-center px-2 py-1 text-sm font-semibold text-[#166F64] whitespace-nowrap"
      >
        <CalibrationTicks>
          <span className="inline-flex items-center gap-1.5">
            <span>Check Availability</span>
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </CalibrationTicks>
      </a>
    </section>
  );
}
