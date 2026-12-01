/* Echo: 02 The Eucalyptus Plume — translucent botanical meniscus blooms from top-right of the Our Why action and endorsement panel. */
'use client';

import { ArrowRight } from 'lucide-react';
import { WHISTLE_BRAND } from '@/lib/brand';
import { EucalyptusPlume } from '@/components/echo/EchoDecorators';

export function Testimonial3() {
  return (
    <section className="rounded-2xl bg-white border border-[#D9E6E3] p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
      {/* Echo: 02 The Eucalyptus Plume — translucent botanical meniscus blooms from top-right of the Our Why action and endorsement panel. */}
      <div className="lg:col-span-6 flex flex-col justify-between">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#166F64]">
            Our Why · {WHISTLE_BRAND.founder}
          </span>
          <h2 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-[#132A26]">
            Empowering the people who restore clarity to your day.
          </h2>
          <p className="mt-4 text-sm leading-[1.65] text-[#4B6762]">
            Cleaners are among the hardest-working people on earth. We build long-term respect,
            open communication, and pride into every roster—which clients feel immediately when
            they walk into their studio each morning.
          </p>
        </div>

        <button
          type="button"
          className="group relative overflow-hidden mt-8 inline-flex items-center gap-2.5 self-start rounded-2xl bg-[#F6F9F8] border border-[#D9E6E3] px-5 py-3 text-sm font-medium text-[#132A26] cursor-pointer"
        >
          <EucalyptusPlume />
          <span className="relative z-10">Read Client Stories</span>
          <ArrowRight className="relative z-10 w-4 h-4 text-[#166F64]" />
        </button>
      </div>

      <div className="group relative overflow-hidden lg:col-span-6 rounded-2xl bg-[#F6F9F8] border border-[#E1ECE9] p-7 flex flex-col justify-between">
        <EucalyptusPlume />
        <p className="relative z-10 text-base leading-[1.65] text-[#132A26]">
          “During COVID his team were fantastic in adapting to our changing schedules when we had
          to shut the office and helped us return to full-time work with sparkling clean offices.
          I don’t even entertain free quotes elsewhere.”
        </p>
        <div className="relative z-10 mt-6 pt-4 border-t border-[#D9E6E3] flex items-center justify-between text-xs">
          <span className="font-semibold text-[#132A26]">Alice W.</span>
          <span className="text-[#4B6762]">3-Year Melbourne Client</span>
        </div>
      </div>
    </section>
  );
}
