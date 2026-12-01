'use client';
/* Echo: Parting Horizon — twin lower threshold rules separate on hover above the legal colophon */
import {useState} from 'react';
import {WHISTLE_FACTS} from '@/lib/whistle-data';

export function Footer1() {
  const [hovered, setHovered] = useState(false);

  return (
    <footer
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="rounded-2xl bg-white border border-[#166F64]/12 px-8 py-12"
    >
      {/* Echo: Parting Horizon — parting horizon hairline marks the transition to legal & address details */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-sm">
        <div className="md:col-span-2">
          <p className="text-base font-semibold text-[#166F64]">{WHISTLE_FACTS.brandName}</p>
          <p className="mt-2 max-w-sm text-[#39524E] leading-relaxed">
            {WHISTLE_FACTS.studioAddress}. Serving Melbourne CBD and inner suburbs since {WHISTLE_FACTS.founded}.
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[#546E6A]">Services</p>
          <ul className="mt-3 space-y-2 text-[#39524E]">
            <li>Office & Commercial</li>
            <li>Medical Clinics</li>
            <li>Childcare Centres</li>
            <li>Carpet & Glazing</li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[#546E6A]">Contact</p>
          <ul className="mt-3 space-y-2 text-[#39524E] tabular-nums">
            <li>{WHISTLE_FACTS.phonePrimary}</li>
            <li>{WHISTLE_FACTS.phoneSecondary}</li>
            <li className="truncate">{WHISTLE_FACTS.email}</li>
          </ul>
        </div>
      </div>

      <div aria-hidden="true" className="my-8 flex items-center gap-4 overflow-hidden">
        <span
          className="h-[1px] flex-1 bg-[#166F64]"
          style={{
            opacity: hovered ? 0.75 : 0.18,
            transform: hovered ? 'translateX(-12px)' : 'translateX(0px)',
            transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms ease-out',
          }}
        />
        <span
          className="h-[1px] flex-1 bg-[#166F64]"
          style={{
            opacity: hovered ? 0.75 : 0.18,
            transform: hovered ? 'translateX(12px)' : 'translateX(0px)',
            transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms ease-out',
          }}
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-[#546E6A]">
        <span>Whistle Clean Australia · No Lock-In Contracts</span>
        <span>90% Eucalyptus Biodegradable Standard</span>
      </div>
    </footer>
  );
}
