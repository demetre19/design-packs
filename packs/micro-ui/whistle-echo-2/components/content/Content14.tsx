/* Artifact: The Founder's Correspondence (2014–2026) | Echo: 06 The Breath Mark — open twin #166F64 arcs frame chronological marginalia seals beside the letter | Interactions: Hovering marginalia notes opens the twin-arc breath seal. */
'use client';

import { Sparkles } from 'lucide-react';
import { WHISTLE_BRAND } from '@/lib/brand';
import { BreathMark } from '@/components/echo/EchoDecorators';

export function Content14() {
  const notes = [
    { ref: '2014', text: 'Started in Melbourne with one promise: treat cleaners fairly and never hide behind fine print.' },
    { ref: '2019', text: 'Transitioned 90% of chemical kits to Australian eucalyptus and biodegradable bags.' },
    { ref: '2026', text: 'Passed 18,200 planted trees across 12.95 hectares via Tree-Nation.' },
  ];

  return (
    <section className="rounded-2xl bg-[#F6F9F8] border border-[#D9E6E3] p-8 md:p-12 flex flex-col lg:flex-row gap-12 items-start">
      {/* Artifact: The Founder's Correspondence (2014–2026) | Echo: 06 The Breath Mark — open twin #166F64 arcs frame chronological marginalia seals beside the letter | Interactions: Hovering marginalia notes opens the twin-arc breath seal. */}
      <article className="max-w-2xl flex-1 space-y-4 text-base leading-[1.7] text-[#132A26]">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#166F64]">
          A Note from {WHISTLE_BRAND.founder} · Truganina &amp; South Melbourne
        </p>
        <h2 className="text-2xl font-semibold tracking-[-0.02em]">
          Why we still check in every 60 to 90 days
        </h2>
        <p className="text-[#4B6762]">
          Most cleaning companies only call when a contract is up for renewal. We refuse to lock
          anyone in—because when you can leave anytime, we earn every single week on merit.
        </p>
        <p className="text-[#4B6762]">
          Our cleaners bring light, oxygen, clarity, and harmony into each space they enter,
          leaving clear energy for your team to create from a fresh perspective.
        </p>
      </article>

      <aside className="lg:w-80 shrink-0 space-y-2.5">
        {notes.map((n) => (
          <div
            key={n.ref}
            className="group rounded-2xl bg-white border border-[#D9E6E3] p-4 flex items-start gap-3"
          >
            <BreathMark>
              <Sparkles className="w-3 h-3 text-[#166F64]" />
            </BreathMark>
            <div>
              <span className="text-xs font-semibold text-[#166F64] tabular-nums">
                [{n.ref}]
              </span>
              <p className="mt-1 text-xs leading-relaxed text-[#4B6762]">{n.text}</p>
            </div>
          </div>
        ))}
      </aside>
    </section>
  );
}
