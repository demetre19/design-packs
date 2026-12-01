/* Echo: Eucalyptus Droplet inline beside trusted client names and Tree Nation accreditation */
import React from 'react';
import { CLIENT_LOGOS } from '@/lib/whistle-brand';
import { EucalyptusDroplet } from '../echo/EchoPrimitives';

export function LogoCloud2() {
  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-[#F7F9F8] px-6 py-8 md:px-10">
      {/* Echo: Eucalyptus Droplet inline beside verified client directory links */}
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
        <div className="max-w-xs shrink-0">
          <p className="text-xs font-medium text-[#166F64]">Verified Melbourne Clients</p>
          <p className="mt-1 text-sm font-semibold text-[#14201E]">
            Long-term workspaces across 12+ inner suburbs.
          </p>
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-3">
          {CLIENT_LOGOS.slice(0, 6).map((client) => (
            <span
              key={client}
              tabIndex={0}
              className="group inline-flex items-center gap-2 text-xs font-medium text-[#526460] hover:text-[#166F64] transition-colors focus-visible:outline-2 focus-visible:outline-[#166F64]"
            >
              <EucalyptusDroplet />
              <span>{client}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
