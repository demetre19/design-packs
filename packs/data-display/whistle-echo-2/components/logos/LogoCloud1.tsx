/* Echo: 02 The Eucalyptus Plume — soft botanical corner meniscus blooms gently inside partner logo tiles. */
'use client';

import { CLIENT_LOGOS } from '@/lib/brand';
import { EucalyptusPlume } from '@/components/echo/EchoDecorators';

export function LogoCloud1() {
  const featured = CLIENT_LOGOS.slice(0, 6);

  return (
    <section className="rounded-2xl bg-white border border-[#D9E6E3] p-8 md:p-10">
      {/* Echo: 02 The Eucalyptus Plume — soft botanical corner meniscus blooms gently inside partner logo tiles. */}
      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4B6762] text-center">
        Trusted across Melbourne workplaces
      </p>

      <div className="mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {featured.map((client) => (
          <div
            key={client.name}
            className="group relative overflow-hidden rounded-2xl bg-[#F6F9F8] border border-[#E1ECE9] px-4 py-4 flex items-center justify-center text-center"
          >
            <EucalyptusPlume />
            <span className="relative z-10 text-xs font-semibold text-[#132A26] leading-tight">
              {client.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
