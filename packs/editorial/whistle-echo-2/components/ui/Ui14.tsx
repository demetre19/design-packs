/* Mechanism: Tree-Nation Botanical Plume Counter | Interaction: 02 The Eucalyptus Plume — logging a visit blooms the top-right botanical meniscus concentrically | Duration: 380ms */
'use client';

import { useState } from 'react';
import { TreePine } from 'lucide-react';
import { EucalyptusPlume } from '@/components/echo/EchoDecorators';

export function Ui14() {
  const [trees, setTrees] = useState(18200);

  return (
    <button
      type="button"
      onClick={() => setTrees((n) => n + 1)}
      className="group relative overflow-hidden inline-flex items-center gap-3 rounded-2xl bg-white border border-[#D9E6E3] px-5 py-2.5 text-sm font-medium text-[#132A26] cursor-pointer"
    >
      {/* Mechanism: Tree-Nation Botanical Plume Counter | Interaction: 02 The Eucalyptus Plume — logging a visit blooms the top-right botanical meniscus concentrically | Duration: 380ms */}
      <EucalyptusPlume />
      <TreePine className="relative z-10 w-4 h-4 text-[#166F64]" />
      <span className="relative z-10 tabular-nums font-semibold">{trees.toLocaleString('en-AU')} trees</span>
      <span className="relative z-10 text-xs text-[#4B6762]">+1 visit</span>
    </button>
  );
}
