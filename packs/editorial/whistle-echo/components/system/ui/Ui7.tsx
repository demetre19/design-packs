'use client';
/* Mechanism: Checklist Inspection Flap | Interaction: tick pivots 42deg and disclosure note expands smoothly | Duration: 180ms */
import {useState} from 'react';

export function Ui7() {
  const [open, setOpen] = useState(false);

  return (
    <div className="w-full max-w-sm rounded-xl bg-white border border-[#166F64]/15 px-4 py-3">
      {/* Mechanism: Checklist Inspection Flap | Interaction: tick pivots to reveal details | Duration: 180ms */}
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((p) => !p)}
        className="w-full flex items-center justify-between gap-3 text-left cursor-pointer"
      >
        <span className="flex items-center gap-2.5 text-sm font-semibold text-[#122623]">
          <span
            aria-hidden="true"
            className="block h-2.5 w-1.5 border-b-2 border-r-2 border-[#166F64]"
            style={{
              transform: open ? 'rotate(42deg)' : 'rotate(0deg)',
              transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          />
          <span>Are cleaners police-checked?</span>
        </span>
        <span className="text-xs font-semibold text-[#166F64]">{open ? 'Hide' : 'Read'}</span>
      </button>
      {open && (
        <p className="mt-2.5 pl-4 text-xs leading-relaxed text-[#39524E]">
          Every team member completes a national police check and Working With Children verification before site assignment.
        </p>
      )}
    </div>
  );
}
