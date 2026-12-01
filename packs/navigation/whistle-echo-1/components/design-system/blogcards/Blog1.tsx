/* Echo: Microfibre Fold on standard four-card editorial article grid */
import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { BLOG_POSTS } from '@/lib/whistle-brand';
import { MicrofibreFoldCorner } from '../echo/EchoPrimitives';

export function Blog1() {
  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-white p-6 md:p-10">
      {/* Echo: Microfibre Fold on each journal card */}
      <div>
        <p className="text-xs font-medium tracking-[0.06em] text-[#166F64]">
          Natural Cleaning & Workplace Guides
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#14201E]">
          Practical hygiene notes from our Melbourne teams.
        </h2>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
        {BLOG_POSTS.map((post) => (
          <a
            key={post.title}
            href="#article"
            className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E6ECEA] bg-[#F7F9F8] p-6 pb-10 transition-colors duration-[220ms] hover:border-[#166F64]/35 hover:bg-white focus-visible:outline-2 focus-visible:outline-[#166F64]"
          >
            <div>
              <div className="flex items-center gap-2 text-xs text-[#526460]">
                <span className="font-medium text-[#166F64]">{post.category}</span>
                <span aria-hidden="true">/</span>
                <span>{post.date}</span>
                <span aria-hidden="true">/</span>
                <span>{post.readTime}</span>
              </div>
              <h3 className="mt-3 text-lg font-semibold leading-snug text-[#14201E]">
                {post.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#526460]">{post.excerpt}</p>
            </div>
            <MicrofibreFoldCorner icon={<ArrowUpRight className="h-3.5 w-3.5" />} />
          </a>
        ))}
      </div>
    </section>
  );
}
