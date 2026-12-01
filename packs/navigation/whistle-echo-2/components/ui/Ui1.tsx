/* Mechanism: Studio Open-Air Navigation Link | Interaction: 04 The 90-Day Calibration — flanking #166F64 bracket ticks glide outward by 6px on hover | Duration: 260ms */
'use client';

import { CalibrationTicks } from '@/components/echo/EchoDecorators';

export function Ui1({ label = 'Office Cleaning Melbourne', href = '#office' }: { label?: string; href?: string }) {
  return (
    <a
      href={href}
      className="group inline-flex items-center px-2 py-1.5 text-sm font-medium text-[#132A26] whitespace-nowrap"
    >
      {/* Mechanism: Studio Open-Air Navigation Link | Interaction: 04 The 90-Day Calibration — flanking #166F64 bracket ticks glide outward by 6px on hover | Duration: 260ms */}
      <CalibrationTicks>{label}</CalibrationTicks>
    </a>
  );
}
