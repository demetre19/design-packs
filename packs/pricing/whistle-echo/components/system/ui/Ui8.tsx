'use client';
/* Mechanism: Sapling Milestone Dial | Interaction: active step rotates open ring 60deg and advances booking stage | Duration: 220ms */
import {useState} from 'react';

const STAGES = ['Brief', '10-Min Call', 'Site Walk', '24h Quote'];

export function Ui8() {
  const [step, setStep] = useState(0);

  return (
    <div className="inline-flex flex-wrap items-center gap-2 rounded-xl bg-white border border-[#166F64]/15 p-2">
      {/* Mechanism: Sapling Milestone Dial | Interaction: active step rotates growth ring | Duration: 220ms */}
      {STAGES.map((label, idx) => {
        const active = idx === step;
        return (
          <button
            key={label}
            type="button"
            onClick={() => setStep(idx)}
            className={`inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer transition-colors ${
              active ? 'bg-[#E6F1EE] text-[#166F64]' : 'text-[#546E6A] hover:text-[#122623]'
            }`}
          >
            <span aria-hidden="true" className="relative flex h-4 w-4 items-center justify-center">
              <span
                className="absolute inset-0 rounded-full border-[1.5px] border-[#166F64] border-t-transparent"
                style={{
                  opacity: active ? 1 : 0.25,
                  transform: active ? 'rotate(60deg)' : 'rotate(-15deg)',
                  transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms ease-out',
                }}
              />
              <span className="text-[10px] tabular-nums">{idx + 1}</span>
            </span>
            <span className="whitespace-nowrap">{label}</span>
          </button>
        );
      })}
    </div>
  );
}
