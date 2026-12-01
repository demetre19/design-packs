/* Echo: Eucalyptus Droplet inline beside compact article index links */
import React from 'react';
import { BLOG_POSTS } from '@/lib/whistle-brand';
import { EucalyptusDroplet } from '../echo/EchoPrimitives';

export function Blog3() {
  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-[#F7F9F8] p-6 md:p-10">
      {/* Echo: Eucalyptus Droplet marking each minimal editorial index row */}
      <div className="flex items-baseline justify-between border-b border-[#DCE5E2] pb-4">
        <h2 className="text-xl font-semibold tracking-[-0.02em] text-[#14201E]">
          Field Notes Archive
        </h2>
        <span className="text-xs font-medium text-[#526460]">4 Guides</span>
      </div>

      <div className="divide-y divide-[#DCE5E2]">
        {BLOG_POSTS.map((post) => (
          <a
            key={post.title}
            href="#archive-item"
            className="group flex flex-col justify-between gap-2 py-4 transition-colors hover:text-[#166F64] sm:flex-row sm:items-center focus-visible:outline-2 focus-visible:outline-[#166F64]"
          >
            <span className="inline-flex items-center gap-3 text-sm font-medium text-[#14201E] group-hover:text-[#166F64]">
              <EucalyptusDroplet />
              <span>{post.title}</span>
            </span>
            <span className="shrink-0 text-xs text-[#526460] pl-6 sm:pl-0">
              {post.category} · {post.readTime}
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
