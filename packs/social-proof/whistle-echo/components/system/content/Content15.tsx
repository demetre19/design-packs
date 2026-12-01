'use client';
/* Artifact: The No-Lock-In Exit & Flexibility Clause | Echo: Sapling Ring | Interactions: archival seal growth-ring rotates 60deg when reviewing contract letter */
import {useState} from 'react';
import {WHISTLE_FACTS} from '@/lib/whistle-data';

export function Content15() {
  const [hovered, setHovered] = useState(false);

  return (
    <section
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="rounded-2xl bg-[#F8FBFA] border border-[#166F64]/12 p-8 md:p-12"
    >
      {/* Artifact: The No-Lock-In Exit & Flexibility Clause | Echo: Sapling Ring */}
      <div className="mx-auto max-w-2xl rounded-xl bg-white p-8 md:p-10">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[#166F64]">
              Standing Service Commitment
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-[#122623]">
              The No-Lock-In Guarantee
            </h2>
          </div>

          <div
            aria-hidden="true"
            className="relative flex h-11 w-11 shrink-0 items-center justify-center rotate-[-4deg]"
          >
            <span
              className="absolute inset-0 rounded-full border-2 border-[#166F64] border-t-transparent"
              style={{
                transform: hovered ? 'rotate(60deg)' : 'rotate(-15deg)',
                transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            />
            <span className="h-2 w-2 rounded-full bg-[#166F64]" />
          </div>
        </div>

        <p className="mt-5 text-sm leading-relaxed text-[#39524E]">
          We earn every clean on merit, never through fine-print cancellation traps. Scale your weekly visits up or down as hybrid attendance shifts, or pause at any time with zero exit fees.
        </p>

        <p className="mt-6 border-t border-[#166F64]/10 pt-4 text-xs font-medium text-[#546E6A]">
          Signed · {WHISTLE_FACTS.brandName} · {WHISTLE_FACTS.studioAddress}
        </p>
      </div>
    </section>
  );
}
