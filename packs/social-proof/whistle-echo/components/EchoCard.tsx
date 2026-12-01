'use client';

import {Check} from 'lucide-react';
import type {EchoCandidate} from '@/lib/echo-candidates';
import {EchoMockup} from './EchoMockup';

interface EchoCardProps {
  candidate: EchoCandidate;
  isSelected: boolean;
  onSelect: (id: EchoCandidate['id']) => void;
}

export function EchoCard({candidate, isSelected, onSelect}: EchoCardProps) {
  return (
    <article
      data-testid={`echo-card-${candidate.id}`}
      className={`flex flex-col justify-between rounded-2xl bg-white p-6 transition-shadow duration-200 ${
        isSelected
          ? 'ring-2 ring-[#166F64] shadow-[0_14px_34px_rgba(22,111,100,0.10)]'
          : 'shadow-[0_1px_3px_rgba(18,38,35,0.04),0_10px_28px_rgba(22,111,100,0.04)] hover:shadow-[0_10px_30px_rgba(22,111,100,0.08)]'
      }`}
    >
      <div>
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-display text-xl font-semibold tracking-tight text-[#122623]">
            <span className="text-[#166F64] tabular-nums mr-2">
              {candidate.number}
            </span>
            {candidate.name}
          </h3>
          <span className="text-xs font-medium text-[#546E6A] whitespace-nowrap shrink-0">
            {candidate.lensLabel}
          </span>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[#39524E]">
          {candidate.description}
        </p>

        <div className="mt-5">
          <EchoMockup candidate={candidate} />
        </div>

        <dl className="mt-5 space-y-3 border-t border-[#166F64]/10 pt-4 text-sm">
          <div>
            <dt className="text-xs font-semibold tracking-wide text-[#166F64]">
              Where
            </dt>
            <dd className="mt-1 text-[#39524E] leading-relaxed">
              {candidate.where}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold tracking-wide text-[#166F64]">
              Hover
            </dt>
            <dd className="mt-1 text-[#39524E] leading-relaxed">
              {candidate.hover}
            </dd>
          </div>
        </dl>
      </div>

      <div className="mt-6 pt-3 flex items-center justify-between gap-4">
        <span className="text-xs text-[#546E6A] tabular-nums">
          Duration · {candidate.durationMs}ms
        </span>
        <button
          type="button"
          onClick={() => onSelect(candidate.id)}
          aria-pressed={isSelected}
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#166F64] cursor-pointer ${
            isSelected
              ? 'bg-[#166F64] text-white'
              : 'bg-[#EEF5F4] text-[#166F64] hover:bg-[#DFECE9]'
          }`}
        >
          {isSelected && <Check className="h-3.5 w-3.5" />}
          <span>{isSelected ? `Shortlisted ${candidate.number}` : `Shortlist ${candidate.number}`}</span>
        </button>
      </div>
    </article>
  );
}
