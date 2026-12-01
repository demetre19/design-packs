/* Echo: Breath of Clearance framing the featured sustainability journal spotlight */
import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { BLOG_POSTS } from '@/lib/whistle-brand';
import { BreathButton } from '../echo/EchoPrimitives';

export function Blog4() {
  const post = BLOG_POSTS[1];

  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-white p-6 md:p-10">
      {/* Echo: Breath of Clearance on editorial read-article action */}
      <article className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
        <div className="md:col-span-5">
          <svg
            aria-hidden="true"
            viewBox="0 0 320 200"
            className="w-full rounded-2xl border border-[#DCE5E2] bg-[#F4F8F6]"
          >
            <rect width="320" height="200" fill="#F4F8F6" />
            <circle cx="160" cy="100" r="56" fill="#166F64" fillOpacity="0.1" />
            <path
              d="M160 144C160 98 190 66 226 58C218 96 196 130 160 144Z"
              fill="#166F64"
              fillOpacity="0.28"
            />
            <path
              d="M160 144C160 106 134 78 100 72C108 106 128 132 160 144Z"
              fill="#166F64"
              fillOpacity="0.18"
            />
          </svg>
        </div>

        <div className="md:col-span-7">
          <p className="text-xs font-medium text-[#166F64]">
            {post.category} · {post.date} · {post.readTime}
          </p>
          <h3 className="mt-2 text-2xl font-semibold leading-snug tracking-[-0.02em] text-[#14201E]">
            {post.title}
          </h3>
          <p className="mt-3 text-sm leading-[1.65] text-[#526460]">{post.excerpt}</p>
          <div className="mt-6">
            <BreathButton href="#read-guide">
              <span>Read Full Guide</span>
              <ArrowUpRight className="h-4 w-4 text-[#166F64]" aria-hidden="true" />
            </BreathButton>
          </div>
        </div>
      </article>
    </section>
  );
}
