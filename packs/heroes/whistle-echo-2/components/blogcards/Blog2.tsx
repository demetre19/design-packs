/* Echo: 03 The Microfibre Fold — bottom-right curved #166F64 fold tucks into lead and companion guide cards. */
'use client';

import { ArrowUpRight } from 'lucide-react';
import { NATURAL_GUIDES } from '@/lib/brand';
import { MicrofibreFold } from '@/components/echo/EchoDecorators';

export function Blog2() {
  const [lead, ...rest] = NATURAL_GUIDES;

  return (
    <section className="rounded-2xl bg-[#F6F9F8] border border-[#D9E6E3] p-8 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Echo: 03 The Microfibre Fold — bottom-right curved #166F64 fold tucks into lead and companion guide cards. */}
      <article className="group relative overflow-hidden lg:col-span-7 rounded-2xl bg-white border border-[#D9E6E3] p-8 pb-10 flex flex-col justify-between">
        <div>
          <div className="text-xs font-medium text-[#166F64]">
            <span>{lead.category}</span>
            <span aria-hidden="true"> · </span>
            <span>{lead.readTime}</span>
          </div>
          <h2 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-[#132A26]">
            {lead.title}
          </h2>
          <p className="mt-3 text-sm leading-[1.65] text-[#4B6762] max-w-xl">{lead.excerpt}</p>
        </div>

        <a
          href={`#${lead.slug}`}
          className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#166F64]"
        >
          <span>Open Botanical Guide</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>
        <MicrofibreFold />
      </article>

      <div className="lg:col-span-5 space-y-3">
        {rest.map((item) => (
          <a
            key={item.slug}
            href={`#${item.slug}`}
            className="group relative overflow-hidden block rounded-2xl bg-white border border-[#D9E6E3] p-5 pr-10"
          >
            <div className="text-[11px] font-medium text-[#4B6762]">
              {item.category} · {item.readTime}
            </div>
            <h3 className="mt-1.5 text-sm font-semibold text-[#132A26]">{item.title}</h3>
            <MicrofibreFold />
          </a>
        ))}
      </div>
    </section>
  );
}
