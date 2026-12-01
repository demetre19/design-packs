/* Artifact: Founder's Open Letter (Wildcard) | Echo: 06 · The Breath Mark (twin opposing #166F64 curved arcs frame the Tree-Nation postscript cue and rotate smoothly on hover) | Interactions: Hovering the postscript trigger rotates open arcs around the arrow. */
'use client';

import { ArrowUpRight } from 'lucide-react';
import { WHISTLE_BRAND } from '@/lib/brand';
import { ARTICLE_BODIES } from '@/lib/editorial';
import { BreathMark } from '@/components/echo/EchoDecorators';

export function Post9() {
  return (
    <article className="rounded-2xl bg-white border border-[#D9E6E3] p-8 md:p-14">
      {/* Artifact: Founder's Open Letter (Wildcard) | Echo: 06 · The Breath Mark | Interactions: Hovering the postscript trigger rotates open arcs around the arrow. */}
      <div className="max-w-2xl mx-auto pl-6 border-l border-[#D9E6E3]">
        <header className="pb-6 border-b border-[#EBF2F0]">
          <p className="text-xs font-semibold text-[#166F64]">
            {WHISTLE_BRAND.name} · {WHISTLE_BRAND.officeAddress}
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[#132A26]">
            An Open Letter on Respecting Cleaners and Restoring Spaces
          </h1>
          <p className="mt-2 text-xs text-[#4B6762]">
            Melbourne · 30 November 2026 · 5 min read
          </p>
        </header>

        <div className="mt-8 space-y-5 text-base leading-[1.75] text-[#2B4843]">
          <p className="font-medium text-[#132A26]">Dear Melbourne Workplace Partner,</p>
          {ARTICLE_BODIES.eucalyptus.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        <footer className="mt-10 pt-6 border-t border-[#EBF2F0] space-y-5">
          <div>
            <p className="text-sm font-semibold text-[#132A26]">{WHISTLE_BRAND.founder}</p>
            <p className="text-xs text-[#4B6762]">
              Founder &amp; Managing Director · {WHISTLE_BRAND.name}
            </p>
          </div>

          <a
            href="#tree-nation"
            className="group rounded-xl bg-[#F6F9F8] border border-[#D9E6E3] px-5 py-3.5 flex items-center justify-between gap-4"
          >
            <span className="text-xs font-semibold text-[#132A26]">
              P.S. Read our live Tree-Nation ledger (18,200+ trees planted)
            </span>
            <BreathMark>
              <ArrowUpRight className="w-4 h-4 text-[#166F64]" />
            </BreathMark>
          </a>
        </footer>
      </div>
    </article>
  );
}
