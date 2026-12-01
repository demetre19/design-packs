/* Mechanism: Microfibre Cloth-Tab Navigation Rail Link | Interaction: Leading cloth-tab brightens while dry-sheen sweeps across label frame | Duration: 260ms */
import React from 'react';
import { SweepSheenOverlay, SweepTab } from '../echo/EchoPrimitives';

const NAV_ITEMS = [
  { label: '90% Eucalyptus SDS', href: '#sds' },
  { label: '90-Day Check-In', href: '#checkin' },
  { label: 'Tree Nation Ledger', href: '#trees' },
];

export function Ui2() {
  return (
    <nav
      aria-label="Cloth-tab rail navigation"
      className="flex flex-wrap items-center gap-3 rounded-2xl border border-[#DCE5E2] bg-[#F7F9F8] p-3"
    >
      {/* Mechanism: Microfibre Cloth-Tab Navigation Rail Link | Interaction: 102deg dry sheen sweeps cleanly across hovered link | Duration: 260ms */}
      {NAV_ITEMS.map((item) => (
        <a
          key={item.label}
          href={item.href}
          className="group relative flex items-center gap-2.5 overflow-hidden rounded-xl border border-[#DCE5E2] bg-white px-4 py-2 text-xs font-medium text-[#14201E] focus-visible:outline-2 focus-visible:outline-[#166F64]"
        >
          <SweepSheenOverlay />
          <SweepTab />
          <span className="relative z-10">{item.label}</span>
        </a>
      ))}
    </nav>
  );
}
