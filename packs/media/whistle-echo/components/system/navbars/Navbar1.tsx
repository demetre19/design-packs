'use client';
/* Echo: Eucalyptus Vapor — active navigation link is cradled by twin curved botanical flank brackets */
import {useState} from 'react';
import {WHISTLE_FACTS} from '@/lib/whistle-data';

const LINKS = ['Services', 'Eco Impact', 'Wellbeing', 'Suburbs'];

export function Navbar1() {
  const [activeLink, setActiveLink] = useState('Services');

  return (
    <header className="rounded-xl bg-[#F8FBFA] border border-[#166F64]/12 px-6 py-4 flex items-center justify-between gap-8">
      {/* Echo: Eucalyptus Vapor — active navigation item opens twin curved flank brackets */}
      <a href="#top" className="text-lg font-semibold tracking-tight text-[#166F64] whitespace-nowrap shrink-0">
        {WHISTLE_FACTS.shortName}
      </a>

      <nav aria-label="Navbar 1 links" className="hidden md:flex items-center gap-5">
        {LINKS.map((link) => {
          const active = activeLink === link;
          return (
            <button
              key={link}
              type="button"
              onClick={() => setActiveLink(link)}
              className="inline-flex items-center px-2 py-1 text-sm font-medium text-[#122623] cursor-pointer"
            >
              <span
                aria-hidden="true"
                className="h-5 w-1.5 rounded-l-full border-l-[1.5px] border-[#166F64]"
                style={{
                  opacity: active ? 1 : 0,
                  transform: active ? 'translateX(-3px)' : 'translateX(0px)',
                  transition: 'transform 200ms ease-out, opacity 200ms ease-out',
                }}
              />
              <span className="px-1.5 whitespace-nowrap">{link}</span>
              <span
                aria-hidden="true"
                className="h-5 w-1.5 rounded-r-full border-r-[1.5px] border-[#166F64]"
                style={{
                  opacity: active ? 1 : 0,
                  transform: active ? 'translateX(3px)' : 'translateX(0px)',
                  transition: 'transform 200ms ease-out, opacity 200ms ease-out',
                }}
              />
            </button>
          );
        })}
      </nav>

      <a
        href="#quote"
        className="rounded-lg bg-[#166F64] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 hover:bg-[#125A51] transition-colors duration-150"
      >
        Request Quote
      </a>
    </header>
  );
}
