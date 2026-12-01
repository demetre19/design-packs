'use client';

import React, { useState } from 'react';
import { Check, Play } from 'lucide-react';
import type { EchoCandidate } from '@/lib/echoes';
import { EchoMockupStage } from './EchoMockups';

interface EchoCardProps {
  candidate: EchoCandidate;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

export function EchoCard({ candidate, isSelected, onSelect }: EchoCardProps) {
  const [previewHover, setPreviewHover] = useState(false);

  return (
    <article
      data-testid={`echo-card-${candidate.number}`}
      className={`flex min-w-0 w-full flex-col justify-between rounded-2xl border bg-white p-6 transition-colors duration-200 ${
        isSelected
          ? 'border-[#166F64] ring-1 ring-[#166F64]/20'
          : 'border-[#E2E8E6] hover:border-[#C8D5D2]'
      }`}
    >
      <div className="flex flex-1 flex-col min-w-0">
        {/* Card header: Number + Name + unboxed metadata */}
        <div className="flex items-start justify-between gap-3 min-w-0">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-[#5B6E6A]">
              <span className="font-mono font-medium tabular-nums text-[#166F64]">
                {candidate.number}
              </span>
              <span aria-hidden="true">/</span>
              <span>{candidate.lensLabel}</span>
            </div>
            <h3 className="mt-1.5 font-display text-xl font-medium tracking-tight text-[#14201E]">
              {candidate.name}
            </h3>
          </div>

          <button
            type="button"
            onClick={() => onSelect(candidate.id)}
            aria-pressed={isSelected}
            aria-label={
              isSelected
                ? `Deselect ${candidate.number} ${candidate.name}`
                : `Pick ${candidate.number} ${candidate.name}`
            }
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#166F64] ${
              isSelected
                ? 'bg-[#166F64] text-white'
                : 'border border-[#D7E1DF] bg-[#F8FAF9] text-[#2B3B38] hover:border-[#166F64]/45 hover:text-[#166F64]'
            }`}
          >
            {isSelected && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
            <span>{isSelected ? 'Selected' : 'Pick Echo'}</span>
          </button>
        </div>

        {/* One-sentence description */}
        <p className="mt-3 text-sm leading-relaxed text-[#42524F]">
          {candidate.description}
        </p>

        {/* Live Interactive Mockup Stage */}
        <div className="mt-auto pt-5">
          <div className="rounded-xl border border-[#E9EFED] bg-[#F8FAF9] p-4 min-w-0">
            <div className="mb-3 flex items-center justify-between gap-2 text-xs text-[#5B6E6A]">
              <span>Live Mockup · Hover to feel</span>
              <button
                type="button"
                onClick={() => setPreviewHover((prev) => !prev)}
                aria-pressed={previewHover}
                aria-label={`Toggle motion preview for ${candidate.name}`}
                className={`inline-flex items-center gap-1 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#166F64] ${
                  previewHover ? 'text-[#166F64]' : 'text-[#5B6E6A] hover:text-[#14201E]'
                }`}
              >
                <Play className="h-3 w-3" aria-hidden="true" />
                <span>{previewHover ? 'Active state' : 'Hold active'}</span>
              </button>
            </div>

            <div className="flex min-h-[96px] items-center justify-center min-w-0">
              <EchoMockupStage echoId={candidate.id} forcedActive={previewHover} />
            </div>
          </div>
        </div>
      </div>

      {/* Where + Hover specification */}
      <dl className="mt-5 space-y-2.5 border-t border-[#EDF2F0] pt-4 text-xs leading-relaxed">
        <div className="grid grid-cols-[64px_1fr] gap-3">
          <dt className="font-mono text-[11px] font-medium tracking-wide text-[#166F64]">
            WHERE
          </dt>
          <dd className="text-[#42524F]">{candidate.where}</dd>
        </div>
        <div className="grid grid-cols-[64px_1fr] gap-3">
          <dt className="font-mono text-[11px] font-medium tracking-wide text-[#166F64]">
            HOVER
          </dt>
          <dd className="text-[#42524F]">
            {candidate.hoverDescription}{' '}
            <span className="font-mono tabular-nums text-[#14201E]">
              ({candidate.durationMs}ms)
            </span>
          </dd>
        </div>
      </dl>
    </article>
  );
}
