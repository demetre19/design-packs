/* Artifact: Sunlit Morning Craft Longform Essay | Echo: Canopy Arch crowning the narrow 62ch essay frame + Whistle Curve closing epigraph | Interactions: Clicking reading-bookmark toggle marks progress along the essay rail */
'use client';

import React, { useState } from 'react';
import { Bookmark } from 'lucide-react';
import { LONGFORM_PARAGRAPHS } from '@/lib/editorial-data';
import { CanopyArchCrown, WhistleCurveMark } from '../echo/EchoPrimitives';

export function Post1() {
  const [saved, setSaved] = useState(false);

  return (
    <article className="group relative overflow-hidden rounded-3xl border border-[#DCE5E2] bg-white px-6 py-10 md:px-14 md:py-16">
      {/* Artifact: Sunlit Morning Craft Essay | Echo: Canopy Arch + Whistle Curve | Interactions: Reading bookmark toggles calm eucalyptus ribbon */}
      <CanopyArchCrown />

      <div className="mx-auto max-w-[62ch]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6ECEA] pb-4 text-xs text-[#526460]">
          <span>SERIES · MORNING CRAFT · 02 NOV 2026</span>
          <button
            type="button"
            onClick={() => setSaved((s) => !s)}
            className={`inline-flex items-center gap-1.5 font-semibold cursor-pointer transition-colors ${
              saved ? 'text-[#166F64]' : 'text-[#526460] hover:text-[#14201E]'
            }`}
          >
            <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{saved ? 'Bookmarked in Studio' : 'Save Essay'}</span>
          </button>
        </div>

        <h2 className="mt-6 text-[clamp(1.9rem,3.4vw,2.75rem)] leading-[1.12] font-semibold tracking-[-0.025em] text-[#14201E] text-balance">
          Sunlight at 7:45 AM: Inside Our Pre-Dawn Keyholder Ritual in South Melbourne
        </h2>

        <p className="mt-4 text-xs font-medium text-[#166F64]">
          By Ivan R., Client Wellbeing Ambassador · 5 min read · South Melbourne &amp; CBD
        </p>

        <div className="mt-8 space-y-5 text-base leading-[1.78] text-[#14201E]">
          <p className="first-letter:float-left first-letter:mr-3 first-letter:text-5xl first-letter:leading-[0.9] first-letter:font-semibold first-letter:text-[#166F64]">
            {LONGFORM_PARAGRAPHS.morningCraft[0]}
          </p>
          <p className="text-[#526460]">{LONGFORM_PARAGRAPHS.morningCraft[1]}</p>

          <blockquote className="my-8 border-l-2 border-[#166F64] bg-[#F4F8F6] px-6 py-4 text-lg leading-relaxed font-medium text-[#14201E]">
            &ldquo;Clean spaces should carry eucalyptus stillness—not the chemical sting that announces a shortcut was taken at midnight.&rdquo;
          </blockquote>

          <p className="text-[#526460]">{LONGFORM_PARAGRAPHS.morningCraft[2]}</p>
          <p className="text-[#526460]">{LONGFORM_PARAGRAPHS.morningCraft[3]}</p>
          <p className="text-[#526460]">{LONGFORM_PARAGRAPHS.morningCraft[4]}</p>
        </div>

        <footer className="mt-10 flex flex-col justify-between gap-4 border-t border-[#DCE5E2] pt-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <WhistleCurveMark />
            <div className="text-xs">
              <p className="font-semibold text-[#14201E]">Ivan R. — Client Wellbeing Ambassador</p>
              <p className="text-[#526460]">Leads 90-day reviews across South Melbourne &amp; CBD</p>
            </div>
          </div>
          <a href="#next-essay" className="text-xs font-semibold text-[#166F64] hover:underline">
            Next in Morning Craft: 000 PPM Atrium Glass →
          </a>
        </footer>
      </div>
    </article>
  );
}
