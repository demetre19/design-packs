/* Echo: 03 The Microfibre Fold — tucked bottom-right curved #166F64 folds identify each operations Q&A tile. */
'use client';

import { FAQ_ITEMS } from '@/lib/brand';
import { MicrofibreFold } from '@/components/echo/EchoDecorators';

export function Faq3() {
  return (
    <section className="rounded-2xl bg-white border border-[#D9E6E3] p-8 md:p-10">
      {/* Echo: 03 The Microfibre Fold — tucked bottom-right curved #166F64 folds identify each operations Q&A tile. */}
      <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[#132A26]">
        Operations &amp; Sustainability Reference
      </h2>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
        {FAQ_ITEMS.map((item) => (
          <div
            key={item.q}
            className="group relative overflow-hidden rounded-2xl bg-[#F6F9F8] border border-[#E1ECE9] p-6 pb-8"
          >
            <h3 className="text-sm font-semibold text-[#132A26]">{item.q}</h3>
            <p className="mt-2 text-sm leading-[1.6] text-[#4B6762] pr-4">{item.a}</p>
            <MicrofibreFold />
          </div>
        ))}
      </div>
    </section>
  );
}
