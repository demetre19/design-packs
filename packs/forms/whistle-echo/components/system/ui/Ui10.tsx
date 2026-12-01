'use client';
/* Mechanism: Folded Cloth Margin Note | Interaction: corner-folded annotation note appears cleanly on hover or focus | Duration: 180ms */
import {useState} from 'react';
import {Info} from 'lucide-react';

export function Ui10() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative inline-block">
      {/* Mechanism: Folded Cloth Margin Note | Interaction: folded annotation surfaces on hover/focus | Duration: 180ms */}
      <button
        type="button"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onClick={() => setOpen((p) => !p)}
        className="inline-flex items-center gap-1.5 rounded-lg bg-[#E6F1EE] px-3 py-1.5 text-xs font-semibold text-[#166F64] cursor-pointer"
      >
        <Info className="h-3.5 w-3.5" />
        <span>ISO-Compliant</span>
      </button>

      <div
        role="tooltip"
        className="pointer-events-none absolute left-0 top-full mt-2 w-60 overflow-hidden rounded-xl bg-white p-3.5 text-xs text-[#39524E] shadow-lg border border-[#166F64]/12 z-20"
        style={{
          opacity: open ? 1 : 0,
          transform: open ? 'translateY(0px)' : 'translateY(4px)',
          transition: 'opacity 180ms ease-out, transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 h-4 w-4 bg-[#E6F1EE]"
          style={{clipPath: 'polygon(0 0, 100% 0, 100% 100%)'}}
        />
        Four-colour microfibre separation preventing cross-room transfer in Melbourne clinics.
      </div>
    </div>
  );
}
