/* Record type: Sunlit Plate Specimen Card | Echo: 05 The Sunlit Threshold — 18-degree shaft of morning daylight glides across bright mineral plate | Hover: Passes sunlit clarity shaft across the top visual plate. */
'use client';

import { SunlitShaft } from '@/components/echo/EchoDecorators';

export function Card6() {
  return (
    <article className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#FFFFFF] via-[#EEF5F3] to-[#D4E6E1] border border-[#D9E6E3] h-64 max-w-sm flex flex-col justify-end p-5">
      {/* Record type: Sunlit Plate Specimen Card | Echo: 05 The Sunlit Threshold — 18-degree shaft of morning daylight glides across bright mineral plate | Hover: Passes sunlit clarity shaft across the top visual plate. */}
      <SunlitShaft />
      <div className="relative z-10 rounded-xl bg-white/95 border border-[#D9E6E3] p-4">
        <p className="text-sm font-semibold text-[#132A26]">
          South Melbourne Timber &amp; Glass
        </p>
        <p className="text-xs text-[#4B6762] mt-1">
          06:30 AM routine · Castile mist &amp; rubber blade
        </p>
      </div>
    </article>
  );
}
