/* Echo: Breath of Clearance on primary navbar quote CTA, Eucalyptus Droplet on nav links */
'use client';

import React, { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { BRAND } from '@/lib/whistle-brand';
import { BreathButton, EucalyptusDroplet } from '../echo/EchoPrimitives';

const LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Suburbs', href: '#suburbs' },
  { label: 'Eco Impact', href: '#impact' },
  { label: 'Reviews', href: '#reviews' },
];

export function Navbar1() {
  const [open, setOpen] = useState(false);

  return (
    <header className="rounded-2xl border border-[#DCE5E2] bg-white px-6 py-4">
      {/* Echo: Eucalyptus Droplet on clean text nav links, Breath of Clearance on single primary CTA */}
      <div className="flex items-center justify-between gap-8">
        <a
          href="#top"
          className="text-base font-semibold tracking-[-0.02em] text-[#14201E] whitespace-nowrap shrink-0"
        >
          {BRAND.shortName}
        </a>

        <nav aria-label="Primary navigation 1" className="hidden md:flex items-center gap-6">
          {LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#526460] hover:text-[#166F64] transition-colors whitespace-nowrap shrink-0"
            >
              <EucalyptusDroplet />
              <span>{link.label}</span>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden sm:block">
            <BreathButton href="#quote">
              <span>Request Quote</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#166F64]" aria-hidden="true" />
            </BreathButton>
          </div>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#DCE5E2] text-[#14201E] md:hidden cursor-pointer"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="mt-4 flex flex-col gap-3 border-t border-[#E6ECEA] pt-4 md:hidden">
          {LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-[#14201E] hover:text-[#166F64]"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
