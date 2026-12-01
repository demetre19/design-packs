/* Echo: Top navigation links and quote CTA carry a crisp left 2px #166F64 blade that glides laterally on hover. */
'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { WHISTLE_BRAND } from '@/lib/brand';

export function Navbar1() {
  const [open, setOpen] = useState(false);
  const links = ['Services', 'Eco Standard', 'Suburbs', 'Reviews'];

  return (
    <header className="rounded-2xl bg-white border border-[#D9E6E3]">
      {/* Echo: Top navigation links and quote CTA carry a crisp left 2px #166F64 blade that glides laterally on hover. */}
      <div className="px-6 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="text-base font-semibold tracking-tight text-[#132A26] whitespace-nowrap shrink-0"
        >
          {WHISTLE_BRAND.name}
        </a>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#4B6762]">
          {links.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
              className="group relative overflow-hidden px-2.5 py-1 rounded text-[#4B6762] hover:text-[#132A26] whitespace-nowrap shrink-0"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-full bg-[#166F64]/[0.07] border-r-2 border-[#166F64] -translate-x-full group-hover:translate-x-0 transition-transform duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
              />
              <span className="relative z-10">{item}</span>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#quote"
            className="hidden sm:inline-flex group relative overflow-hidden rounded-xl bg-[#166F64] px-4 py-2 text-xs font-medium text-white whitespace-nowrap shrink-0"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-full bg-[#0F524A] border-r-2 border-[#A7D8D1] -translate-x-[calc(100%-2px)] group-hover:translate-x-0 transition-transform duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            />
            <span className="relative z-10">Request Quote</span>
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="md:hidden p-2 rounded-lg text-[#132A26] hover:bg-[#F6F9F8] cursor-pointer"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden px-6 pb-5 pt-2 border-t border-[#EBF2F0] space-y-2">
          {links.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
              className="block py-2 text-sm font-medium text-[#132A26]"
            >
              {item}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
