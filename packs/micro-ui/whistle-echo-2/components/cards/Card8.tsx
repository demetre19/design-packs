/* Record type: Dense ISO Compliance Slip | Echo: 03 The Microfibre Fold — bottom-right curved #166F64 cloth fold marks clinical cloth discipline | Hover: Lifts tucked bottom-right fold diagonally. */
'use client';

import { MicrofibreFold } from '@/components/echo/EchoDecorators';

export function Card8() {
  return (
    <article className="group relative overflow-hidden rounded-2xl bg-white border border-[#D9E6E3] p-5 pb-8 max-w-sm">
      {/* Record type: Dense ISO Compliance Slip | Echo: 03 The Microfibre Fold — bottom-right curved #166F64 cloth fold marks clinical cloth discipline | Hover: Lifts tucked bottom-right fold diagonally. */}
      <div className="flex justify-between text-[11px] font-semibold uppercase tracking-[0.12em] text-[#166F64]">
        <span>ISO Medical Spec</span>
        <span className="tabular-nums">Clinic-02</span>
      </div>
      <dl className="mt-4 space-y-2 text-xs pr-4">
        <div className="flex justify-between">
          <dt className="text-[#4B6762]">Staff Clearance</dt>
          <dd className="font-semibold text-[#132A26]">Police-Checked</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-[#4B6762]">Cloth Isolation</dt>
          <dd className="font-semibold text-[#132A26]">4-Zone Colour Coded</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-[#4B6762]">Residue Profile</dt>
          <dd className="font-semibold text-[#132A26]">Zero Synthetic Scent</dd>
        </div>
      </dl>
      <MicrofibreFold />
    </article>
  );
}
