/* Record type: Horizontal Client Endorsement Record | Echo: 05 The Sunlit Threshold — 18-degree morning light beam crosses warm #EEF5F3 testimonial strip | Hover: Sweeps clear morning daylight across the endorsement strip. */
'use client';

import { SunlitShaft } from '@/components/echo/EchoDecorators';

export function Card4() {
  return (
    <article className="group relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#EEF5F3] to-[#FFFFFF] border border-[#D9E6E3] p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
      {/* Record type: Horizontal Client Endorsement Record | Echo: 05 The Sunlit Threshold — 18-degree morning light beam crosses warm #EEF5F3 testimonial strip | Hover: Sweeps clear morning daylight across the endorsement strip. */}
      <SunlitShaft />
      <blockquote className="relative z-10 text-sm leading-[1.6] text-[#132A26] max-w-2xl">
        “Ivan is very diligent and a great point of contact. We find that the cleaning is
        consistently of a high standard.”
      </blockquote>
      <div className="relative z-10 shrink-0 text-left md:text-right">
        <p className="text-sm font-semibold text-[#132A26]">Catherine J.</p>
        <p className="text-xs text-[#166F64]">Cambridge University Press</p>
      </div>
    </article>
  );
}
