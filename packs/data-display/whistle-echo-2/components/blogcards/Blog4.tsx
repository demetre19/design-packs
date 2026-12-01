/* Echo: 06 The Breath Mark — open twin #166F64 arcs frame the reading glyph on two-column ingredient guide cards. */
'use client';

import { BookOpen } from 'lucide-react';
import { NATURAL_GUIDES } from '@/lib/brand';
import { BreathMark } from '@/components/echo/EchoDecorators';

export function Blog4() {
  return (
    <section className="rounded-2xl bg-[#F6F9F8] border border-[#D9E6E3] p-8 md:p-10">
      {/* Echo: 06 The Breath Mark — open twin #166F64 arcs frame the reading glyph on two-column ingredient guide cards. */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {NATURAL_GUIDES.map((guide) => (
          <article
            key={guide.slug}
            className="group rounded-2xl bg-white border border-[#D9E6E3] p-6"
          >
            <div className="flex items-center justify-between text-xs text-[#4B6762]">
              <span className="inline-flex items-center gap-3 font-semibold text-[#166F64]">
                <BreathMark>
                  <BookOpen className="w-3.5 h-3.5 text-[#166F64]" />
                </BreathMark>
                <span>{guide.category}</span>
              </span>
              <span>{guide.readTime}</span>
            </div>
            <h3 className="mt-4 text-base font-semibold text-[#132A26]">{guide.title}</h3>
            <p className="mt-2 text-sm text-[#4B6762] leading-relaxed">{guide.excerpt}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
