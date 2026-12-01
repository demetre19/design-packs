'use client';

import { Check } from 'lucide-react';
import type { EchoCandidate } from '@/lib/echoes';
import { EchoMockup } from './EchoMockup';

interface EchoCardProps {
  candidate: EchoCandidate;
  isSelected: boolean;
  isPinned: boolean;
  onSelect: () => void;
  onTogglePin: () => void;
}

export function EchoCard({
  candidate,
  isSelected,
  isPinned,
  onSelect,
  onTogglePin,
}: EchoCardProps) {
  return (
    <article
      className={`group rounded-2xl bg-white p-6 md:p-7 flex flex-col justify-between transition-shadow duration-200 ${
        isSelected
          ? 'ring-2 ring-[#166F64] shadow-[0_10px_30px_rgba(22,111,100,0.10)]'
          : 'ring-1 ring-[#E2EBE9] shadow-[0_2px_12px_rgba(19,42,38,0.03)] hover:shadow-[0_8px_24px_rgba(22,111,100,0.06)]'
      }`}
    >
      <div>
        {/* Idea Number + Name */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-baseline gap-2.5">
              <span className="font-mono text-xs font-medium text-[#166F64] tabular-nums">
                {candidate.number}
              </span>
              <h2 className="font-display text-lg font-semibold tracking-tight text-[#132A26]">
                {candidate.name}
              </h2>
            </div>
            <p className="mt-1 text-xs text-[#5C7670]">{candidate.tag}</p>
          </div>

          <button
            type="button"
            onClick={onSelect}
            aria-pressed={isSelected}
            aria-label={
              isSelected
                ? `Shortlisted ${candidate.number} ${candidate.name}`
                : `Shortlist ${candidate.number} ${candidate.name}`
            }
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#166F64] flex items-center gap-1.5 ${
              isSelected
                ? 'bg-[#166F64] text-white'
                : 'bg-[#F3F7F6] text-[#2B4843] hover:bg-[#E4EFECEB] hover:text-[#166F64]'
            }`}
          >
            {isSelected && <Check className="w-3.5 h-3.5 shrink-0" />}
            <span>{isSelected ? 'Shortlisted' : 'Shortlist'}</span>
          </button>
        </div>

        {/* One-sentence description */}
        <p className="mt-4 text-sm leading-relaxed text-[#38524D]">
          {candidate.description}
        </p>

        {/* Mini live mockup */}
        <div className="mt-5">
          <EchoMockup
            candidate={candidate}
            pinnedActive={isPinned}
            onTogglePin={onTogglePin}
          />
        </div>
      </div>

      {/* WHERE & HOVER metadata rows */}
      <dl className="mt-6 pt-5 border-t border-[#EBF1EF] space-y-3 text-xs leading-relaxed">
        <div>
          <dt className="font-mono font-medium tracking-wider text-[#166F64]">
            WHERE
          </dt>
          <dd className="mt-0.5 text-[#38524D]">{candidate.where}</dd>
        </div>
        <div>
          <div className="flex items-center justify-between gap-2">
            <dt className="font-mono font-medium tracking-wider text-[#166F64]">
              HOVER
            </dt>
            <span className="font-mono text-[11px] text-[#5C7670] tabular-nums">
              {candidate.durationMs}ms
            </span>
          </div>
          <dd className="mt-0.5 text-[#38524D]">{candidate.hoverDescription}</dd>
        </div>
      </dl>
    </article>
  );
}
