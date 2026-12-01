'use client';
/* Echo: Eucalyptus Vapor — curved open brackets cradle whichever Melbourne client name is hovered */
import {useState} from 'react';
import {WHISTLE_FACTS} from '@/lib/whistle-data';

export function LogoCloud1() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section className="rounded-2xl bg-white border border-[#166F64]/12 p-8">
      {/* Echo: Eucalyptus Vapor — curved open brackets frame each client wordmark on hover */}
      <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[#546E6A]">
        Trusted Across Melbourne Workplaces
      </p>
      <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {WHISTLE_FACTS.clients.slice(0, 8).map((client) => {
          const isHover = hovered === client;
          return (
            <div
              key={client}
              onMouseEnter={() => setHovered(client)}
              onMouseLeave={() => setHovered(null)}
              className="flex items-center justify-center rounded-xl bg-[#F8FBFA] px-3 py-4 cursor-default"
            >
              <span
                aria-hidden="true"
                className="h-5 w-1.5 rounded-l-full border-l-[1.5px] border-[#166F64]"
                style={{
                  opacity: isHover ? 1 : 0.2,
                  transform: isHover ? 'translateX(-4px)' : 'translateX(0px)',
                  transition: 'transform 200ms ease-out, opacity 200ms ease-out',
                }}
              />
              <span className="px-2 text-xs font-semibold text-[#122623] text-center truncate">{client}</span>
              <span
                aria-hidden="true"
                className="h-5 w-1.5 rounded-r-full border-r-[1.5px] border-[#166F64]"
                style={{
                  opacity: isHover ? 1 : 0.2,
                  transform: isHover ? 'translateX(4px)' : 'translateX(0px)',
                  transition: 'transform 200ms ease-out, opacity 200ms ease-out',
                }}
              />
            </div>
          );
        })}
      </div>
    </section>
  );
}
