/* Echo: Canopy Arch crowning the lead featured essay, Microfibre Sweep on secondary reading list */
import React from 'react';
import { BLOG_POSTS } from '@/lib/whistle-brand';
import {
  CanopyArchCrown,
  SweepSheenOverlay,
  SweepTab,
} from '../echo/EchoPrimitives';

export function Blog2() {
  const [lead, ...rest] = BLOG_POSTS;

  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-white p-6 md:p-10">
      {/* Echo: Canopy Arch on featured essay card, Microfibre Sweep on side reading rows */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <a
          href="#lead-article"
          className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#DCE5E2] bg-[#F4F8F6] p-7 lg:col-span-6 focus-visible:outline-2 focus-visible:outline-[#166F64]"
        >
          <CanopyArchCrown />
          <div>
            <p className="text-xs font-medium text-[#166F64]">
              Featured Guide · {lead.category}
            </p>
            <h3 className="mt-3 text-2xl font-semibold leading-tight tracking-[-0.02em] text-[#14201E]">
              {lead.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#526460]">{lead.excerpt}</p>
          </div>
          <p className="mt-6 text-xs font-medium text-[#526460]">
            {lead.date} · {lead.readTime}
          </p>
        </a>

        <div className="flex flex-col justify-between gap-3 lg:col-span-6">
          {rest.map((post) => (
            <a
              key={post.title}
              href="#article"
              className="group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-[#E6ECEA] bg-white px-5 py-4 transition-colors hover:border-[#166F64]/35 focus-visible:outline-2 focus-visible:outline-[#166F64]"
            >
              <SweepSheenOverlay />
              <SweepTab />
              <div className="relative z-10 min-w-0">
                <p className="text-xs font-medium text-[#166F64]">
                  {post.category} · {post.readTime}
                </p>
                <h4 className="mt-1 truncate text-sm font-semibold text-[#14201E]">
                  {post.title}
                </h4>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
