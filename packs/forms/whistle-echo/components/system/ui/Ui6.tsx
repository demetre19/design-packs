'use client';
/* Mechanism: Eucalyptus Valve Switch | Interaction: shuttle translates laterally and pivots check tick in 180ms | Duration: 180ms */
import {useState} from 'react';

export function Ui6() {
  const [enabled, setEnabled] = useState(true);

  return (
    <button
      type="button"
      role="switch"
      aria-checked={enabled}
      onClick={() => setEnabled((prev) => !prev)}
      className="inline-flex items-center gap-3 rounded-xl bg-white border border-[#166F64]/18 px-3.5 py-2 cursor-pointer"
    >
      {/* Mechanism: Eucalyptus Valve Switch | Interaction: lateral shuttle slides 20px | Duration: 180ms */}
      <span
        aria-hidden="true"
        className="relative h-5 w-10 rounded-full transition-colors duration-180"
        style={{backgroundColor: enabled ? '#166F64' : '#D4E6E2'}}
      >
        <span
          className="absolute top-0.5 left-0.5 h-4 w-4 rounded-full bg-white"
          style={{
            transform: enabled ? 'translateX(20px)' : 'translateX(0px)',
            transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        />
      </span>
      <span className="text-xs font-semibold text-[#122623] whitespace-nowrap">
        {enabled ? '90% Eucalyptus Only' : 'Standard Eco Blend'}
      </span>
    </button>
  );
}
