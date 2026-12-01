/* Mechanism: Secondary Botanical Action | Interaction: 02 The Eucalyptus Plume — translucent top-right botanical meniscus blooms concentrically on hover | Duration: 380ms */
'use client';

import { Calendar } from 'lucide-react';
import { EucalyptusPlume } from '@/components/echo/EchoDecorators';

export function Ui4({ label = 'Book Discovery Call' }: { label?: string }) {
  return (
    <button
      type="button"
      className="group relative overflow-hidden inline-flex items-center gap-2.5 rounded-2xl bg-white border border-[#D9E6E3] px-5 py-3 text-sm font-medium text-[#132A26] cursor-pointer whitespace-nowrap"
    >
      {/* Mechanism: Secondary Botanical Action | Interaction: 02 The Eucalyptus Plume — translucent top-right botanical meniscus blooms concentrically on hover | Duration: 380ms */}
      <EucalyptusPlume />
      <Calendar className="relative z-10 w-4 h-4 text-[#166F64]" />
      <span className="relative z-10">{label}</span>
    </button>
  );
}
