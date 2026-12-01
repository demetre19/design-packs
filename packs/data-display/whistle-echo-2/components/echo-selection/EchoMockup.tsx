'use client';

import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Play,
  ShieldCheck,
  TreePine,
} from 'lucide-react';
import type { EchoCandidate } from '@/lib/echoes';

interface EchoMockupProps {
  candidate: EchoCandidate;
  pinnedActive: boolean;
  onTogglePin: () => void;
}

export function EchoMockup({
  candidate,
  pinnedActive,
  onTogglePin,
}: EchoMockupProps) {
  const [hovered, setHovered] = useState(false);
  const active = hovered || pinnedActive;

  return (
    <div className="relative rounded-xl bg-[#F3F7F6] px-5 py-7 flex flex-col items-center justify-center min-h-[152px] overflow-hidden">
      <div className="w-full flex items-center justify-between mb-4">
        <span className="text-[11px] font-medium tracking-wide text-[#5C7670] whitespace-nowrap">
          {active ? 'Motion active' : 'Hover mockup'}
        </span>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onTogglePin();
          }}
          aria-pressed={pinnedActive}
          className="text-[11px] font-medium text-[#166F64] hover:text-[#0F524A] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#166F64] rounded px-1.5 py-0.5"
        >
          {pinnedActive ? 'Release state' : 'Hold hover'}
        </button>
      </div>

      <div
        className="w-full flex items-center justify-center py-1"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {candidate.id === 'squeegee-pass' && <SqueegeePassMockup active={active} />}
        {candidate.id === 'eucalyptus-plume' && <EucalyptusPlumeMockup active={active} />}
        {candidate.id === 'microfibre-fold' && <MicrofibreFoldMockup active={active} />}
        {candidate.id === 'ninety-day-calibration' && (
          <NinetyDayCalibrationMockup active={active} />
        )}
        {candidate.id === 'sunlit-threshold' && <SunlitThresholdMockup active={active} />}
        {candidate.id === 'breath-mark' && <BreathMarkMockup active={active} />}
      </div>
    </div>
  );
}

function SqueegeePassMockup({ active }: { active: boolean }) {
  return (
    <button
      type="button"
      className="relative overflow-hidden rounded-xl bg-white px-6 py-3 text-sm font-medium shadow-[0_1px_4px_rgba(19,42,38,0.06)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#166F64]"
    >
      {/* Squeegee blade + cleared translucent eucalyptus layer (compositor transform only) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#166F64]"
        style={{
          transform: active ? 'translateX(0%)' : 'translateX(-97.5%)',
          transitionProperty: 'transform',
          transitionDuration: '320ms',
          transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      />
      {/* Soft leading edge glint */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-6 bg-gradient-to-l from-white/25 to-transparent"
        style={{
          opacity: active ? 0 : 1,
          transitionProperty: 'opacity',
          transitionDuration: '240ms',
        }}
      />
      <span
        className="relative z-10 flex items-center gap-2.5 whitespace-nowrap"
        style={{
          color: active ? '#FFFFFF' : '#132A26',
          transitionProperty: 'color',
          transitionDuration: '260ms',
          transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <span>Request a Quote</span>
        <ArrowRight
          className="w-4 h-4 shrink-0"
          style={{
            transform: active ? 'translateX(3px)' : 'translateX(0px)',
            transitionProperty: 'transform',
            transitionDuration: '320ms',
            transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        />
      </span>
    </button>
  );
}

function EucalyptusPlumeMockup({ active }: { active: boolean }) {
  return (
    <button
      type="button"
      className="relative overflow-hidden rounded-2xl bg-white px-5 py-3 shadow-[0_2px_10px_rgba(22,111,100,0.06)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#166F64]"
    >
      {/* Borderless top-right botanical meniscus that diffuses outward */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-3 -right-3 w-10 h-10 rounded-full bg-[#166F64]/[0.14]"
        style={{
          transform: active ? 'scale(6.8)' : 'scale(1)',
          opacity: 0.92,
          transitionProperty: 'transform',
          transitionDuration: '380ms',
          transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      />
      <span
        className="relative z-10 flex items-center gap-2.5 text-sm font-medium text-[#0F524A] whitespace-nowrap"
        style={{
          transform: active ? 'translateY(-1px)' : 'translateY(0px)',
          transitionProperty: 'transform',
          transitionDuration: '380ms',
          transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <TreePine
          className="w-4 h-4 text-[#166F64] shrink-0"
          style={{
            transform: active ? 'scale(1.08)' : 'scale(1)',
            transitionProperty: 'transform',
            transitionDuration: '380ms',
            transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        />
        <span>1 Visit = 1 Tree Planted</span>
      </span>
    </button>
  );
}

function MicrofibreFoldMockup({ active }: { active: boolean }) {
  return (
    <button
      type="button"
      className="relative overflow-hidden w-full max-w-[296px] rounded-2xl bg-white px-4 py-3.5 text-left shadow-[0_2px_8px_rgba(19,42,38,0.05)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#166F64]"
    >
      <span className="flex items-start gap-3 pr-5">
        <ShieldCheck className="w-4 h-4 text-[#166F64] mt-0.5 shrink-0" />
        <span className="block min-w-0">
          <span
            className="block text-sm font-medium whitespace-nowrap truncate"
            style={{
              color: active ? '#166F64' : '#132A26',
              transitionProperty: 'color',
              transitionDuration: '240ms',
            }}
          >
            Medical &amp; Clinic Care
          </span>
          <span className="block text-xs text-[#5C7670] mt-0.5 whitespace-nowrap">
            ISO-compliant · Colour-coded
          </span>
        </span>
      </span>

      {/* Softly curved microfibre corner fold */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 w-7 h-7 rounded-tl-2xl bg-[#166F64]/[0.15] flex items-center justify-center"
        style={{
          transform: active ? 'scale(1.24) translate(-2px, -2px)' : 'scale(1) translate(0px, 0px)',
          transitionProperty: 'transform',
          transitionDuration: '240ms',
          transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <ArrowUpRight
          className="w-3.5 h-3.5 text-[#166F64]"
          style={{
            transform: active ? 'translate(0px, 0px)' : 'translate(1px, 1px)',
            transitionProperty: 'transform',
            transitionDuration: '240ms',
            transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        />
      </span>
    </button>
  );
}

function NinetyDayCalibrationMockup({ active }: { active: boolean }) {
  return (
    <button
      type="button"
      className="relative px-4 py-3 flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#166F64] rounded-xl"
    >
      {/* Subtle open-air centre wash */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-xl bg-[#166F64]/[0.08]"
        style={{
          opacity: active ? 1 : 0,
          transitionProperty: 'opacity',
          transitionDuration: '260ms',
          transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      />

      {/* Left calibrated margin tick */}
      <span
        aria-hidden="true"
        className="relative z-10 w-[2.5px] h-4 rounded-full bg-[#166F64] shrink-0"
        style={{
          transform: active ? 'translateX(-6px)' : 'translateX(0px)',
          transitionProperty: 'transform',
          transitionDuration: '260ms',
          transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      />

      <span className="relative z-10 mx-3.5 flex items-center gap-2 text-sm font-medium text-[#132A26] whitespace-nowrap">
        <Calendar className="w-4 h-4 text-[#166F64] shrink-0" />
        <span>90-Day Quality Check</span>
      </span>

      {/* Right calibrated margin tick */}
      <span
        aria-hidden="true"
        className="relative z-10 w-[2.5px] h-4 rounded-full bg-[#166F64] shrink-0"
        style={{
          transform: active ? 'translateX(6px)' : 'translateX(0px)',
          transitionProperty: 'transform',
          transitionDuration: '260ms',
          transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      />
    </button>
  );
}

function SunlitThresholdMockup({ active }: { active: boolean }) {
  return (
    <button
      type="button"
      className="relative overflow-hidden w-full max-w-[296px] rounded-2xl bg-[#E1EEEC] px-5 py-3.5 text-left shadow-[0_4px_14px_rgba(22,111,100,0.07)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#166F64]"
      style={{
        transform: active ? 'translateY(-2px)' : 'translateY(0px)',
        transitionProperty: 'transform',
        transitionDuration: '420ms',
        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      {/* 18-degree soft diagonal shaft of clear morning light */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-y-6 left-0 w-24 bg-gradient-to-r from-transparent via-white/95 to-transparent"
        style={{
          transform: active
            ? 'translateX(235px) rotate(18deg)'
            : 'translateX(-8px) rotate(18deg)',
          transitionProperty: 'transform',
          transitionDuration: '420ms',
          transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      />

      <span className="relative z-10 block">
        <span className="block text-xs font-medium text-[#166F64] whitespace-nowrap">
          Office &amp; Studio Care
        </span>
        <span className="block text-sm font-medium text-[#132A26] mt-0.5 whitespace-nowrap">
          Light, oxygen &amp; clarity
        </span>
      </span>
    </button>
  );
}

function BreathMarkMockup({ active }: { active: boolean }) {
  return (
    <button
      type="button"
      className="relative rounded-2xl px-5 py-3 flex items-center gap-3.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#166F64]"
      style={{
        backgroundColor: active ? 'rgba(22, 111, 100, 0.08)' : 'rgba(255, 255, 255, 0.92)',
        transitionProperty: 'background-color',
        transitionDuration: '280ms',
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      {/* Open twin-arc Breath Mark constructed purely in CSS (no closed ring) */}
      <span className="relative w-8 h-8 flex items-center justify-center shrink-0">
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full border-l-[1.75px] border-r-[1.75px] border-t-[1.75px] border-b-[1.75px] border-l-[#166F64] border-r-[#166F64] border-t-transparent border-b-transparent"
          style={{
            transform: active ? 'scale(1.18) rotate(45deg)' : 'scale(1) rotate(0deg)',
            transitionProperty: 'transform',
            transitionDuration: '280ms',
            transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        />
        <Play
          className="w-3.5 h-3.5 text-[#166F64] fill-[#166F64]"
          style={{
            transform: active ? 'translateX(2px)' : 'translateX(0px)',
            transitionProperty: 'transform',
            transitionDuration: '280ms',
            transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        />
      </span>

      <span className="text-sm font-medium text-[#132A26] whitespace-nowrap">
        Watch Our Why
      </span>
    </button>
  );
}
