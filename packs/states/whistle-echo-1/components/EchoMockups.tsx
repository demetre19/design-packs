'use client';

import React, { useState } from 'react';
import {
  ArrowUpRight,
  Building2,
  PhoneCall,
  ShieldCheck,
  Sprout,
} from 'lucide-react';

interface MockupProps {
  forcedActive?: boolean;
}

/**
 * 01. The Breath of Clearance
 * Symmetrical rounded-cap corner apertures that part outward by 4px on hover
 * while a soft eucalyptus wash fills the interior in 220ms.
 */
export function BreathClearanceMockup({ forcedActive = false }: MockupProps) {
  const [hovered, setHovered] = useState(false);
  const active = hovered || forcedActive;

  return (
    <div className="flex w-full items-center justify-center py-3">
      <button
        type="button"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        aria-label="Request a Quote — Breath of Clearance preview"
        className="relative inline-flex items-center gap-3 px-7 py-3.5 text-sm font-medium text-[#14201E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#166F64] cursor-pointer select-none"
      >
        {/* Inner eucalyptus tint wash */}
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-lg bg-[#166F64]/[0.08] transition-all duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{
            opacity: active ? 1 : 0,
            transform: active ? 'scale(1)' : 'scale(0.96)',
          }}
        />

        {/* Top-left corner aperture */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 h-3 w-3 rounded-tl-[5px] border-t-[1.5px] border-l-[1.5px] transition-all duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{
            borderColor: active ? '#166F64' : 'rgba(22, 111, 100, 0.34)',
            transform: active ? 'translate(-4px, -4px)' : 'translate(0px, 0px)',
          }}
        />

        {/* Bottom-right corner aperture */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 h-3 w-3 rounded-br-[5px] border-r-[1.5px] border-b-[1.5px] transition-all duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{
            borderColor: active ? '#166F64' : 'rgba(22, 111, 100, 0.34)',
            transform: active ? 'translate(4px, 4px)' : 'translate(0px, 0px)',
          }}
        />

        {/* Subtle resting top-right / bottom-left breath ticks */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 h-2 w-2 rounded-tr-[4px] border-t-[1.5px] border-r-[1.5px] transition-all duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{
            borderColor: active ? 'rgba(22, 111, 100, 0.55)' : 'rgba(22, 111, 100, 0.16)',
            transform: active ? 'translate(4px, -4px)' : 'translate(0px, 0px)',
          }}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-2 w-2 rounded-bl-[4px] border-b-[1.5px] border-l-[1.5px] transition-all duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{
            borderColor: active ? 'rgba(22, 111, 100, 0.55)' : 'rgba(22, 111, 100, 0.16)',
            transform: active ? 'translate(-4px, 4px)' : 'translate(0px, 0px)',
          }}
        />

        <span
          className="relative z-10 transition-colors duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)] whitespace-nowrap"
          style={{ color: active ? '#166F64' : '#14201E' }}
        >
          Request a Quote
        </span>
        <ArrowUpRight
          aria-hidden="true"
          className="relative z-10 h-4 w-4 text-[#166F64] transition-transform duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{
            transform: active ? 'translate(2px, -2px)' : 'translate(0px, 0px)',
          }}
        />
      </button>
    </div>
  );
}

/**
 * 02. The Microfibre Sweep
 * A leading 5px cloth-tab anchored inside the row + a single 12-degree translucent
 * dry-sheen plane sweeping left-to-right across the surface in 260ms.
 */
export function MicrofibreSweepMockup({ forcedActive = false }: MockupProps) {
  const [hovered, setHovered] = useState(false);
  const active = hovered || forcedActive;

  return (
    <button
      type="button"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      aria-label="Commercial and Office Cleaning — Microfibre Sweep preview"
      className="relative flex w-full min-w-0 items-center justify-between gap-3 overflow-hidden rounded-xl border border-[#E2E8E6] bg-white px-3.5 py-3.5 text-left transition-colors duration-[260ms] ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#166F64] cursor-pointer"
      style={{
        borderColor: active ? 'rgba(22, 111, 100, 0.35)' : '#E2E8E6',
      }}
    >
      {/* 12-degree single-pass microfibre sheen */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-2/3 transition-transform duration-[260ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          background:
            'linear-gradient(102deg, transparent 0%, rgba(22, 111, 100, 0.08) 48%, rgba(255, 255, 255, 0.65) 56%, transparent 100%)',
          transform: active ? 'translateX(155%)' : 'translateX(-110%)',
          opacity: active ? 1 : 0.4,
        }}
      />

      <div className="relative z-10 flex items-center gap-3.5 min-w-0">
        {/* Microfibre colour-coded cloth tab */}
        <span
          aria-hidden="true"
          className="h-7 w-1.5 shrink-0 rounded-full transition-all duration-[260ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            backgroundColor: active ? '#166F64' : 'rgba(22, 111, 100, 0.25)',
            transform: active ? 'scaleY(1.12)' : 'scaleY(1)',
          }}
        />
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-sm font-medium text-[#14201E]">
            <Building2 className="h-4 w-4 shrink-0 text-[#166F64]" aria-hidden="true" />
            <span className="truncate">Office Cleaning</span>
          </div>
          <p className="mt-0.5 text-xs text-[#51635F] truncate">
            Microfibre system · Melbourne CBD
          </p>
        </div>
      </div>

      <span
        className="relative z-10 inline-flex items-center gap-1 text-xs font-medium transition-all duration-[260ms] ease-[cubic-bezier(0.22,1,0.36,1)] shrink-0 whitespace-nowrap"
        style={{
          color: active ? '#166F64' : '#51635F',
          transform: active ? 'translateX(0px)' : 'translateX(-3px)',
        }}
      >
        View
        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
    </button>
  );
}

/**
 * 03. The Microfibre Fold (New — matching reference)
 * A softly curved 14px corner fold in tinted #166F64 tucked neatly into the
 * bottom-right corner of rounded cards. On hover, it fills smoothly to solid
 * #166F64 and lifts the arrow in 220ms.
 */
export function MicrofibreFoldMockup({ forcedActive = false }: MockupProps) {
  const [hovered, setHovered] = useState(false);
  const active = hovered || forcedActive;

  return (
    <button
      type="button"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      aria-label="Medical and Clinic Care — Microfibre Fold preview"
      className="relative flex w-full min-w-0 items-center gap-3.5 overflow-hidden rounded-2xl border border-[#E6ECEA] bg-white px-4 py-4 pr-12 text-left shadow-[0_1px_3px_rgba(20,32,30,0.04)] transition-colors duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#166F64] cursor-pointer"
      style={{
        borderColor: active ? 'rgba(22, 111, 100, 0.34)' : '#E6ECEA',
      }}
    >
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#166F64]/[0.08] text-[#166F64]">
        <ShieldCheck className="h-4 w-4" aria-hidden="true" />
      </div>

      <div className="min-w-0">
        <p className="text-sm font-medium text-[#14201E] truncate">
          Medical & Clinic Care
        </p>
        <p className="mt-0.5 text-xs text-[#51635F] truncate">
          ISO-compliant · Colour-coded
        </p>
      </div>

      {/* Softly curved 14px bottom-right corner fold */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 flex h-8 w-8 items-center justify-center rounded-tl-[16px] transition-all duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{
          backgroundColor: active ? '#166F64' : 'rgba(22, 111, 100, 0.12)',
          transform: active ? 'scale(1.08)' : 'scale(1)',
          transformOrigin: 'bottom right',
        }}
      >
        <ArrowUpRight
          className="h-3.5 w-3.5 transition-all duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{
            color: active ? '#FFFFFF' : '#166F64',
            transform: active ? 'translate(1px, -1px)' : 'translate(0px, 0px)',
          }}
        />
      </span>
    </button>
  );
}

/**
 * 04. The Eucalyptus Droplet
 * Quiet 6px eucalyptus bead beside interactive tabs/links. On hover, flattens
 * into a soft horizontal meniscus while a single concentric ring expands to 22px in 240ms.
 */
export function EucalyptusDropletMockup({ forcedActive = false }: MockupProps) {
  const [selectedTab, setSelectedTab] = useState<'office' | 'medical' | 'childcare'>('office');
  const [hoveredTab, setHoveredTab] = useState<string | null>(null);

  const tabs: Array<{ id: 'office' | 'medical' | 'childcare'; label: string }> = [
    { id: 'office', label: 'Office' },
    { id: 'medical', label: 'Medical' },
    { id: 'childcare', label: 'Childcare' },
  ];

  return (
    <div className="flex w-full flex-col gap-3">
      <div
        role="tablist"
        aria-label="Service focus selector"
        className="flex items-center justify-between gap-1 rounded-xl border border-[#E2E8E6] bg-[#F8FAF9] p-1.5"
      >
        {tabs.map((tab) => {
          const isSelected = selectedTab === tab.id;
          const isActive = hoveredTab === tab.id || (forcedActive && isSelected);

          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedTab(tab.id)}
              onMouseEnter={() => setHoveredTab(tab.id)}
              onMouseLeave={() => setHoveredTab(null)}
              onFocus={() => setHoveredTab(tab.id)}
              onBlur={() => setHoveredTab(null)}
              className={`relative flex flex-1 items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-xs font-medium transition-colors duration-[240ms] ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#166F64] ${
                isSelected
                  ? 'bg-white text-[#14201E] shadow-[0_1px_2px_rgba(20,32,30,0.06)]'
                  : 'text-[#51635F] hover:text-[#14201E]'
              }`}
            >
              {/* Eucalyptus bead + surface tension ripple */}
              <span className="relative flex h-3.5 w-3.5 items-center justify-center shrink-0">
                <span
                  aria-hidden="true"
                  className="absolute h-3.5 w-3.5 rounded-full border border-[#166F64]/35 transition-all duration-[240ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{
                    transform: isActive ? 'scale(1.38)' : 'scale(0.45)',
                    opacity: isActive ? 0.8 : 0,
                  }}
                />
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full transition-all duration-[240ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{
                    backgroundColor:
                      isSelected || isActive ? '#166F64' : 'rgba(22, 111, 100, 0.3)',
                    transform: isActive
                      ? 'scaleX(1.65) scaleY(0.78)'
                      : isSelected
                      ? 'scale(1.1)'
                      : 'scale(0.85)',
                  }}
                />
              </span>
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between gap-2 px-1 text-xs text-[#51635F]">
        <span className="truncate">
          {selectedTab === 'office' && '90% eucalyptus oil daily care'}
          {selectedTab === 'medical' && 'Non-toxic clinical sanitisation'}
          {selectedTab === 'childcare' && 'Child-safe plant disinfectants'}
        </span>
        <span className="font-mono text-[11px] tabular-nums text-[#166F64] whitespace-nowrap shrink-0">
          1 visit = 1 tree
        </span>
      </div>
    </div>
  );
}

/**
 * 05. The Canopy Arch (New)
 * A gentle, softly curved eucalyptus canopy crest along the top crown of impact cards.
 * On hover, it widens smoothly into a soft tint while the metric shifts to #166F64 in 230ms.
 */
export function CanopyArchMockup({ forcedActive = false }: MockupProps) {
  const [hovered, setHovered] = useState(false);
  const active = hovered || forcedActive;

  return (
    <button
      type="button"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      aria-label="Tree Nation Impact — Canopy Arch preview"
      className="relative flex w-full min-w-0 items-center justify-between gap-3 overflow-hidden rounded-2xl border border-[#E6ECEA] bg-white px-4 py-4 text-left shadow-[0_1px_3px_rgba(20,32,30,0.04)] transition-colors duration-[230ms] ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#166F64] cursor-pointer"
      style={{
        borderColor: active ? 'rgba(22, 111, 100, 0.34)' : '#E6ECEA',
      }}
    >
      {/* Soft top eucalyptus canopy arch */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-2.5 w-28 -translate-x-1/2 rounded-b-full transition-all duration-[230ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{
          backgroundColor: active
            ? 'rgba(22, 111, 100, 0.18)'
            : 'rgba(22, 111, 100, 0.09)',
          transform: active
            ? 'scaleX(1.38) scaleY(1.25)'
            : 'scaleX(1) scaleY(0.75)',
          transformOrigin: 'top center',
        }}
      />

      <div className="relative z-10 min-w-0 pt-0.5">
        <div className="flex items-center gap-1.5 text-xs text-[#51635F]">
          <Sprout className="h-3.5 w-3.5 shrink-0 text-[#166F64]" aria-hidden="true" />
          <span className="truncate">Tree Nation Footprint</span>
        </div>
        <p className="mt-1 flex items-baseline gap-2 text-sm font-medium">
          <span
            className="font-mono tabular-nums transition-colors duration-[230ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{ color: active ? '#166F64' : '#14201E' }}
          >
            18,200+
          </span>
          <span className="text-[#42524F] truncate">Trees Planted</span>
        </p>
      </div>

      <span
        className="relative z-10 text-xs font-medium transition-colors duration-[230ms] shrink-0 whitespace-nowrap"
        style={{ color: active ? '#166F64' : '#6A7B77' }}
      >
        1 visit = 1 tree
      </span>
    </button>
  );
}

/**
 * 06. The Whistle Curve (New Wild-Card)
 * A rounded double-curve breeze wave echoing "clean as a whistle".
 * On hover, the primary curve glides 4px forward while a secondary curve fades into sight in 240ms.
 */
export function WhistleCurveMockup({ forcedActive = false }: MockupProps) {
  const [hovered, setHovered] = useState(false);
  const active = hovered || forcedActive;

  return (
    <button
      type="button"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      aria-label="Discovery Call — Whistle Curve preview"
      className="relative flex w-full min-w-0 items-center justify-between gap-3 rounded-2xl border border-[#E6ECEA] bg-white px-4 py-4 text-left shadow-[0_1px_3px_rgba(20,32,30,0.04)] transition-colors duration-[240ms] ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#166F64] cursor-pointer"
      style={{
        borderColor: active ? 'rgba(22, 111, 100, 0.34)' : '#E6ECEA',
      }}
    >
      <div className="min-w-0">
        <div className="flex items-center gap-1.5 text-xs font-medium text-[#166F64]">
          <PhoneCall className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="truncate">10-Min Discovery Call</span>
        </div>
        <p className="mt-1 font-mono text-sm font-medium tabular-nums text-[#14201E] truncate">
          (03) 8007 3133
        </p>
      </div>

      {/* Smooth rounded S-curve whistle breeze strokes */}
      <svg
        aria-hidden="true"
        width="38"
        height="24"
        viewBox="0 0 38 24"
        fill="none"
        className="shrink-0 overflow-visible"
      >
        <path
          d="M3 10C8 5 14 5 19 10C24 15 30 15 34 10"
          stroke="#166F64"
          strokeWidth="1.6"
          strokeLinecap="round"
          className="transition-all duration-[240ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{
            opacity: active ? 1 : 0.4,
            transform: active ? 'translateX(4px)' : 'translateX(0px)',
          }}
        />
        <path
          d="M6 16.5C10.5 12.5 15.5 12.5 20 16.5C24.5 20.5 29.5 20.5 33 16.5"
          stroke="#166F64"
          strokeWidth="1.35"
          strokeLinecap="round"
          className="transition-all duration-[240ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{
            opacity: active ? 0.55 : 0,
            transform: active ? 'translateX(4px)' : 'translateX(-3px)',
          }}
        />
      </svg>
    </button>
  );
}

export function EchoMockupStage({
  echoId,
  forcedActive = false,
}: {
  echoId: string;
  forcedActive?: boolean;
}) {
  switch (echoId) {
    case 'breath-of-clearance':
      return <BreathClearanceMockup forcedActive={forcedActive} />;
    case 'microfibre-sweep':
      return <MicrofibreSweepMockup forcedActive={forcedActive} />;
    case 'microfibre-fold':
      return <MicrofibreFoldMockup forcedActive={forcedActive} />;
    case 'eucalyptus-droplet':
      return <EucalyptusDropletMockup forcedActive={forcedActive} />;
    case 'canopy-arch':
      return <CanopyArchMockup forcedActive={forcedActive} />;
    case 'whistle-curve':
      return <WhistleCurveMockup forcedActive={forcedActive} />;
    default:
      return null;
  }
}
