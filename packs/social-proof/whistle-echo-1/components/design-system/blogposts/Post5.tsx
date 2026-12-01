/* Artifact: Ambassador Ivan Site Correspondence Dispatch (Wildcard 1) | Echo: Whistle Curve on correspondence header & sign-off | Interactions: Margin reply chips toggle direct office-manager commentary */
'use client';

import React, { useState } from 'react';
import { LONGFORM_PARAGRAPHS } from '@/lib/editorial-data';
import { WhistleCurveMark } from '../echo/EchoPrimitives';

export function Post5() {
  const [showReply, setShowReply] = useState(true);

  return (
    <article className="rounded-3xl border border-[#DCE5E2] bg-white p-6 md:p-12">
      {/* Artifact: Client Correspondence Letter | Echo: Whistle Curve | Interactions: Toggle reveals attached South Melbourne office manager note */}
      <div className="mx-auto max-w-3xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E6ECEA] pb-5">
          <div>
            <p className="text-xs font-semibold tracking-[0.06em] text-[#166F64]">
              CORRESPONDENCE · MEMO WCA-ED-038 · 11 AUG 2026
            </p>
            <p className="mt-1 text-xs text-[#526460]">
              From: Ivan R. (South Melbourne Studio) · To: Melbourne Office Managers
            </p>
          </div>
          <WhistleCurveMark />
        </div>

        <h2 className="mt-6 text-2xl font-semibold tracking-[-0.02em] text-[#14201E] md:text-3xl">
          The 90-Day Check-In Memo: Fixing the 30% Communication Gap Before It Starts
        </h2>

        <div className="mt-6 space-y-4 text-sm leading-[1.78] text-[#526460]">
          {LONGFORM_PARAGRAPHS.clientCare.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        {/* Attached client reply slip */}
        <div className="mt-7 rounded-2xl border border-[#DCE5E2] bg-[#F4F8F6] p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[#166F64]">
              ATTACHED REPLY · ANNEXA OFFICE LEAD
            </span>
            <button
              type="button"
              onClick={() => setShowReply((v) => !v)}
              className="text-xs font-medium text-[#166F64] underline cursor-pointer"
            >
              {showReply ? 'Collapse Margin Note' : 'Show Margin Note'}
            </button>
          </div>
          {showReply && (
            <p className="mt-2.5 text-sm leading-relaxed text-[#14201E]">
              &ldquo;Having direct two-way communication rather than raising tickets into a void makes all the difference every Monday morning.&rdquo; — Leanne H., Annexa
            </p>
          )}
        </div>

        <footer className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#E6ECEA] pt-5 text-xs text-[#526460]">
          <div className="inline-flex items-center gap-2 font-semibold text-[#14201E]">
            <WhistleCurveMark />
            <span>Ivan R. · Suite 65, Level 4/80 Market St, South Melbourne</span>
          </div>
          <a href="tel:0380073133" className="font-semibold text-[#166F64] hover:underline">
            Call Direct: (03) 8007 3133
          </a>
        </footer>
      </div>
    </article>
  );
}
