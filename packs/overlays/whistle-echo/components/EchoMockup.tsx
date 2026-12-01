'use client';

import {useState} from 'react';
import {ArrowUpRight, Check, Leaf, ShieldCheck} from 'lucide-react';
import type {EchoCandidate} from '@/lib/echo-candidates';

interface EchoMockupProps {
  candidate: EchoCandidate;
}

export function EchoMockup({candidate}: EchoMockupProps) {
  const [hovered, setHovered] = useState(false);

  const triggerProps = {
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false),
    onFocus: () => setHovered(true),
    onBlur: () => setHovered(false),
    onClick: () => setHovered((prev) => !prev),
    'data-hovered': hovered ? 'true' : 'false',
    'data-testid': `echo-mockup-${candidate.id}`,
  };

  return (
    <div className="rounded-xl bg-[#F2F7F6] px-5 py-6 flex flex-col items-center justify-between gap-4 min-h-[172px]">
      <div className="w-full flex-1 flex items-center justify-center">
        {candidate.id === 'squeegee-pass' && (
          <button
            type="button"
            aria-label={`Test hover motion for ${candidate.name}`}
            {...triggerProps}
            className="relative overflow-hidden rounded-xl bg-[#166F64] px-6 py-3.5 text-white shadow-[0_6px_18px_rgba(22,111,100,0.18)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#166F64] cursor-pointer select-none"
          >
            {/* Resting and sweeping 14-degree diagonal refraction band */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-white/50 to-transparent"
              style={{
                transform: hovered
                  ? 'translateX(210%) skewX(-14deg)'
                  : 'translateX(-18%) skewX(-14deg)',
                opacity: hovered ? 0.95 : 0.45,
                transition:
                  'transform 220ms cubic-bezier(0.16, 1, 0.3, 1), opacity 220ms ease-out',
              }}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-white"
              style={{
                opacity: hovered ? 0.08 : 0,
                transition: 'opacity 220ms ease-out',
              }}
            />
            <span className="relative z-10 flex items-center gap-2.5 text-sm font-medium tracking-tight whitespace-nowrap">
              <span>{candidate.mockupActionLabel}</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 ease-out"
                style={{
                  transform: hovered
                    ? 'translate(2px, -2px)'
                    : 'translate(0px, 0px)',
                }}
              />
            </span>
          </button>
        )}

        {candidate.id === 'microfibre-fold' && (
          <button
            type="button"
            aria-label={`Test hover motion for ${candidate.name}`}
            {...triggerProps}
            className="relative w-full max-w-[290px] overflow-hidden rounded-xl bg-white px-5 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#166F64] cursor-pointer"
            style={{
              transform: hovered ? 'translateY(-2px)' : 'translateY(0px)',
              boxShadow: hovered
                ? '0 14px 28px rgba(22, 111, 100, 0.11)'
                : '0 2px 10px rgba(22, 111, 100, 0.05)',
              transition:
                'transform 180ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 180ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {/* Top-right folded microfibre corner */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0 right-0 h-6 w-6 origin-top-right bg-[#D7ECE8]"
              style={{
                clipPath: 'polygon(0 0, 100% 0, 100% 100%)',
                transform: hovered ? 'scale(1.38)' : 'scale(1)',
                transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0 right-0 h-6 w-6 origin-top-right bg-[#166F64]/25"
              style={{
                clipPath: 'polygon(0 0, 0 100%, 100% 100%)',
                transform: hovered ? 'scale(1.38)' : 'scale(1)',
                transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            />
            <div className="pr-6">
              <div className="flex items-center gap-2 text-xs font-medium text-[#166F64] whitespace-nowrap">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                <span>{candidate.mockupMeta}</span>
              </div>
              <div className="mt-1.5 font-display text-base font-semibold text-[#122623]">
                {candidate.mockupActionLabel}
              </div>
            </div>
          </button>
        )}

        {candidate.id === 'eucalyptus-vapor' && (
          <button
            type="button"
            aria-label={`Test hover motion for ${candidate.name}`}
            {...triggerProps}
            className="relative flex items-center justify-center px-6 py-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#166F64] rounded-lg cursor-pointer"
          >
            {/* Soft botanical mist backdrop */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full bg-[#166F64]/10 blur-sm"
              style={{
                opacity: hovered ? 1 : 0,
                transform: hovered ? 'scale(1.04)' : 'scale(0.9)',
                transition:
                  'opacity 200ms ease-out, transform 200ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            />
            {/* Left curved flank bracket */}
            <span
              aria-hidden="true"
              className="pointer-events-none h-9 w-2.5 rounded-l-full border-l-[2px] border-[#166F64]"
              style={{
                opacity: hovered ? 1 : 0.35,
                transform: hovered ? 'translateX(-5px)' : 'translateX(0px)',
                transition:
                  'transform 200ms ease-out, opacity 200ms ease-out',
              }}
            />
            <span className="relative z-10 flex items-center gap-2 px-3 text-sm font-semibold tracking-tight text-[#122623] whitespace-nowrap">
              <Leaf
                className="h-4 w-4 text-[#166F64] transition-transform duration-200 ease-out"
                style={{
                  transform: hovered ? 'scale(1.12)' : 'scale(1)',
                }}
              />
              <span>{candidate.mockupActionLabel}</span>
            </span>
            {/* Right curved flank bracket */}
            <span
              aria-hidden="true"
              className="pointer-events-none h-9 w-2.5 rounded-r-full border-r-[2px] border-[#166F64]"
              style={{
                opacity: hovered ? 1 : 0.35,
                transform: hovered ? 'translateX(5px)' : 'translateX(0px)',
                transition:
                  'transform 200ms ease-out, opacity 200ms ease-out',
              }}
            />
          </button>
        )}

        {candidate.id === 'checklist-notch' && (
          <button
            type="button"
            aria-label={`Test hover motion for ${candidate.name}`}
            {...triggerProps}
            className="relative w-full max-w-[300px] rounded-xl px-4 py-3.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#166F64] cursor-pointer"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-xl bg-white shadow-[0_4px_16px_rgba(22,111,100,0.07)]"
              style={{
                opacity: hovered ? 1 : 0.55,
                transition: 'opacity 180ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            />
            <div
              className="relative z-10 flex items-center gap-3.5"
              style={{
                transform: hovered ? 'translateX(5px)' : 'translateX(0px)',
                transition: 'transform 180ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              {/* Leading architectural registration tick pivoting into check angle */}
              <span
                aria-hidden="true"
                className="relative flex h-5 w-5 shrink-0 items-center justify-center"
              >
                <span
                  className="block h-2.5 w-1.5 border-b-[2px] border-r-[2px] border-[#166F64]"
                  style={{
                    transform: hovered
                      ? 'rotate(42deg) scale(1.15) translate(-1px, -1px)'
                      : 'rotate(0deg) scale(0.95)',
                    transition:
                      'transform 180ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                />
              </span>
              <div className="min-w-0 flex-1">
                <div className="font-display text-sm font-semibold text-[#122623] truncate">
                  {candidate.mockupActionLabel}
                </div>
                <div className="text-xs text-[#4C6460] truncate">
                  {candidate.mockupMeta}
                </div>
              </div>
              <Check
                className="h-4 w-4 text-[#166F64] shrink-0"
                style={{
                  opacity: hovered ? 1 : 0.25,
                  transform: hovered ? 'scale(1)' : 'scale(0.85)',
                  transition:
                    'opacity 180ms ease-out, transform 180ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              />
            </div>
          </button>
        )}

        {candidate.id === 'sapling-ring' && (
          <button
            type="button"
            aria-label={`Test hover motion for ${candidate.name}`}
            {...triggerProps}
            className="relative flex items-center gap-3.5 rounded-xl bg-white px-5 py-3.5 text-left shadow-[0_2px_10px_rgba(22,111,100,0.06)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#166F64] cursor-pointer"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-xl bg-[#E8F3F1]"
              style={{
                opacity: hovered ? 1 : 0,
                transition: 'opacity 220ms ease-out',
              }}
            />
            <span
              aria-hidden="true"
              className="relative z-10 flex h-7 w-7 shrink-0 items-center justify-center"
            >
              {/* Open-arc growth ring */}
              <span
                className="absolute inset-0 rounded-full border-[2px] border-[#166F64] border-t-transparent"
                style={{
                  transform: hovered ? 'rotate(60deg)' : 'rotate(-15deg)',
                  transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              />
              {/* Seed core */}
              <span
                className="h-2 w-2 rounded-full bg-[#166F64]"
                style={{
                  transform: hovered ? 'scale(1.3)' : 'scale(1)',
                  transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              />
            </span>
            <span className="relative z-10 flex flex-col">
              <span className="text-sm font-semibold text-[#122623] whitespace-nowrap">
                {candidate.mockupActionLabel}
              </span>
              <span className="text-xs text-[#4C6460] whitespace-nowrap">
                {candidate.mockupMeta}
              </span>
            </span>
          </button>
        )}

        {candidate.id === 'parting-horizon' && (
          <button
            type="button"
            aria-label={`Test hover motion for ${candidate.name}`}
            {...triggerProps}
            className="relative w-full max-w-[300px] rounded-xl bg-white px-5 pt-4 pb-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#166F64] cursor-pointer"
            style={{
              transform: hovered ? 'translateY(-2px)' : 'translateY(0px)',
              boxShadow: hovered
                ? '0 12px 26px rgba(22, 111, 100, 0.1)'
                : '0 2px 8px rgba(22, 111, 100, 0.04)',
              transition:
                'transform 200ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 200ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <div
                  className="font-display text-sm font-semibold transition-colors duration-200"
                  style={{color: hovered ? '#166F64' : '#122623'}}
                >
                  {candidate.mockupActionLabel}
                </div>
                <div className="mt-0.5 text-xs text-[#4C6460]">
                  {candidate.mockupMeta}
                </div>
              </div>
              <ArrowUpRight
                className="h-4 w-4 text-[#166F64] shrink-0"
                style={{
                  opacity: hovered ? 1 : 0.45,
                  transform: hovered
                    ? 'translate(2px, -2px)'
                    : 'translate(0px, 0px)',
                  transition:
                    'transform 200ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms ease-out',
                }}
              />
            </div>
            {/* Twin horizon hairlines that part outward to reveal open space */}
            <div
              aria-hidden="true"
              className="mt-4 flex items-center justify-center gap-3.5 overflow-hidden"
            >
              <span
                className="h-[1.5px] flex-1 bg-[#166F64]"
                style={{
                  opacity: hovered ? 0.9 : 0.25,
                  transform: hovered ? 'translateX(-10px)' : 'translateX(0px)',
                  transition:
                    'transform 200ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms ease-out',
                }}
              />
              <span
                className="h-[1.5px] flex-1 bg-[#166F64]"
                style={{
                  opacity: hovered ? 0.9 : 0.25,
                  transform: hovered ? 'translateX(10px)' : 'translateX(0px)',
                  transition:
                    'transform 200ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms ease-out',
                }}
              />
            </div>
          </button>
        )}
      </div>

      <p className="text-xs text-[#546E6A] text-center">
        {hovered
          ? `Echo active · ${candidate.durationMs}ms motion`
          : `${candidate.mockupSurfaceLabel} · Hover to feel motion`}
      </p>
    </div>
  );
}
