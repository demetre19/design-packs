/* Record type: Horizontal Chemical Dilution Dossier | Echo: 02 The Eucalyptus Plume — translucent botanical corner meniscus blooms across formula dossier | Hover: Expands top-right botanical tint across the card. */
'use client';

import { Droplets } from 'lucide-react';
import { EucalyptusPlume } from '@/components/echo/EchoDecorators';

export function Card7() {
  return (
    <article className="group relative overflow-hidden rounded-2xl bg-white border border-[#D9E6E3] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      {/* Record type: Horizontal Chemical Dilution Dossier | Echo: 02 The Eucalyptus Plume — translucent botanical corner meniscus blooms across formula dossier | Hover: Expands top-right botanical tint across the card. */}
      <EucalyptusPlume />
      <div className="relative z-10 flex items-center gap-3.5">
        <Droplets className="w-5 h-5 text-[#166F64] shrink-0" />
        <div>
          <h3 className="text-sm font-semibold text-[#132A26]">
            Australian Eucalyptus Oil Concentrate
          </h3>
          <p className="text-xs text-[#4B6762]">
            90% botanical formulation · Biodegradable surfactant base
          </p>
        </div>
      </div>

      <div className="relative z-10 text-xs font-semibold text-[#166F64] tabular-nums shrink-0">
        1:20 Daily / 1:10 Sanitise
      </div>
    </article>
  );
}
