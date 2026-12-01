/* Echo: 03 The Microfibre Fold — bottom-right curved #166F64 cloth folds finish each architectural zone plate. */
'use client';

import { MicrofibreFold } from '@/components/echo/EchoDecorators';

export function Gallery3() {
  return (
    <section className="rounded-2xl bg-white border border-[#D9E6E3] p-8 md:p-10">
      {/* Echo: 03 The Microfibre Fold — bottom-right curved #166F64 cloth folds finish each architectural zone plate. */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        <div className="group relative overflow-hidden md:col-span-7 rounded-2xl bg-gradient-to-br from-[#F6F9F8] to-[#DCEBE7] border border-[#D9E6E3] p-8 pb-10 min-h-[240px] flex flex-col justify-end">
          <span className="text-xs font-semibold text-[#166F64]">
            Melbourne CBD &amp; Southbank
          </span>
          <h3 className="mt-1 text-xl font-semibold text-[#132A26] pr-6">
            Multi-storey acoustic carpets &amp; interior glass partitions
          </h3>
          <MicrofibreFold />
        </div>

        <div className="md:col-span-5 grid grid-rows-2 gap-5">
          <div className="group relative overflow-hidden rounded-2xl bg-[#F6F9F8] border border-[#E1ECE9] p-6 pr-10 flex flex-col justify-end">
            <p className="text-sm font-semibold text-[#132A26]">
              Abbotsford &amp; Cremorne Studios
            </p>
            <p className="text-xs text-[#4B6762] mt-0.5">
              Natural timber &amp; studio kitchenette care
            </p>
            <MicrofibreFold />
          </div>

          <div className="group relative overflow-hidden rounded-2xl bg-[#EBF2F0] border border-[#D9E6E3] p-6 pr-10 flex flex-col justify-end">
            <p className="text-sm font-semibold text-[#132A26]">
              Footscray &amp; Yarraville Clinics
            </p>
            <p className="text-xs text-[#4B6762] mt-0.5">
              ISO-compliant reception &amp; clinical suites
            </p>
            <MicrofibreFold />
          </div>
        </div>
      </div>
    </section>
  );
}
