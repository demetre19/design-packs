/* Echo: 06 The Breath Mark — twin open #166F64 curved arcs frame the active discipline icon and quote action. */
'use client';

import { useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { WHISTLE_BRAND } from '@/lib/brand';
import { BreathMark } from '@/components/echo/EchoDecorators';

export function Navbar3() {
  const navItems = ['Overview', 'Disciplines', 'Tree-Nation', 'Guides'];
  const [active, setActive] = useState(navItems[0]);

  return (
    <header className="rounded-2xl bg-white border border-[#D9E6E3] px-6 h-16 flex items-center justify-between gap-8">
      {/* Echo: 06 The Breath Mark — twin open #166F64 curved arcs frame the active discipline icon and quote action. */}
      <a
        href="#top"
        className="text-base font-semibold tracking-tight text-[#132A26] whitespace-nowrap shrink-0"
      >
        {WHISTLE_BRAND.name}
      </a>

      <nav className="hidden md:flex items-center gap-2">
        {navItems.map((item) => {
          const isActive = active === item;
          return (
            <button
              key={item}
              type="button"
              onClick={() => setActive(item)}
              className={`group rounded-2xl px-3.5 py-1.5 text-sm font-medium text-[#132A26] cursor-pointer whitespace-nowrap shrink-0 inline-flex items-center gap-2 transition-colors duration-[220ms] ${
                isActive ? 'bg-[#E9F3F1]' : 'bg-transparent'
              }`}
            >
              {isActive && (
                <BreathMark active>
                  <Sparkles className="w-3 h-3 text-[#166F64]" />
                </BreathMark>
              )}
              <span>{item}</span>
            </button>
          );
        })}
      </nav>

      <a
        href="#contact"
        className="group rounded-2xl bg-[#F6F9F8] border border-[#D9E6E3] px-3.5 py-1.5 text-xs font-semibold text-[#132A26] whitespace-nowrap shrink-0 inline-flex items-center gap-2.5"
      >
        <BreathMark>
          <ArrowRight className="w-3.5 h-3.5 text-[#166F64]" />
        </BreathMark>
        <span>Get Quote</span>
      </a>
    </header>
  );
}
