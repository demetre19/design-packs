/* Mechanism: Primary Eucalyptus Squeegee Trigger | Interaction: A pale-eucalyptus 2px blade sweeps across the #166F64 button face on hover | Duration: 240ms */
'use client';

import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';

export function Ui3({ label = 'Request a Quote' }: { label?: string }) {
  const [clicked, setClicked] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setClicked((v) => !v)}
      className="group relative overflow-hidden inline-flex items-center gap-2.5 rounded-xl bg-[#166F64] px-6 py-3 text-sm font-medium text-white cursor-pointer whitespace-nowrap"
    >
      {/* Mechanism: Primary Eucalyptus Squeegee Trigger | Interaction: A pale-eucalyptus 2px blade sweeps across the #166F64 button face on hover | Duration: 240ms */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-full bg-[#0F524A] border-r-2 border-[#A7D8D1] -translate-x-[calc(100%-2px)] group-hover:translate-x-0 transition-transform duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
      />
      <span className="relative z-10">{clicked ? 'Quote Triggered' : label}</span>
      {clicked ? (
        <Check className="relative z-10 w-4 h-4" />
      ) : (
        <ArrowRight className="relative z-10 w-4 h-4" />
      )}
    </button>
  );
}
