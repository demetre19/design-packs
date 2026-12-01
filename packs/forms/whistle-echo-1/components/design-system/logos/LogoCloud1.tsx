/* Echo: Microfibre Sweep passing subtly across Melbourne client logo tiles */
import React from 'react';
import { CLIENT_LOGOS } from '@/lib/whistle-brand';
import { SweepSheenOverlay } from '../echo/EchoPrimitives';

export function LogoCloud1() {
  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-white p-6 md:p-10">
      {/* Echo: Microfibre Sweep gliding gently across each client partner tile */}
      <p className="text-center text-xs font-medium tracking-[0.06em] text-[#526460]">
        Trusted by Melbourne institutions, clinics, and creative studios
      </p>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
        {CLIENT_LOGOS.map((logo) => (
          <div
            key={logo}
            tabIndex={0}
            className="group relative flex items-center justify-center overflow-hidden rounded-xl border border-[#E6ECEA] bg-[#F7F9F8] px-3 py-4 text-center text-xs font-semibold tracking-[-0.01em] text-[#14201E] transition-colors hover:border-[#166F64]/35 hover:text-[#166F64] focus-visible:outline-2 focus-visible:outline-[#166F64]"
          >
            <SweepSheenOverlay />
            <span className="relative z-10">{logo}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
