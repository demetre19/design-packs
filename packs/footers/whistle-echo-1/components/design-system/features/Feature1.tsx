/* Echo: Microfibre Fold tucked cleanly into the bottom-right corner of each service card */
import React from 'react';
import {
  ArrowUpRight,
  Building2,
  HeartHandshake,
  KeyRound,
  ShieldCheck,
  Sparkles,
  Sun,
} from 'lucide-react';
import { SERVICES } from '@/lib/whistle-brand';
import { MicrofibreFoldCorner } from '../echo/EchoPrimitives';

const ICONS = [Building2, ShieldCheck, HeartHandshake, KeyRound, Sparkles, Sun];

export function Feature1() {
  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-white p-6 md:p-10">
      {/* Echo: Microfibre Fold on all six service cards */}
      <div className="max-w-2xl">
        <p className="text-xs font-medium tracking-[0.06em] text-[#166F64]">
          Melbourne Cleaning Services
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#14201E] md:text-3xl">
          Six specialist scopes tailored to your building.
        </h2>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((service, index) => {
          const Icon = ICONS[index % ICONS.length];
          return (
            <a
              key={service.id}
              href={`#${service.id}`}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E6ECEA] bg-[#F7F9F8] p-6 pb-10 transition-colors duration-[220ms] hover:border-[#166F64]/35 hover:bg-white focus-visible:outline-2 focus-visible:outline-[#166F64]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#166F64]/[0.09] text-[#166F64]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-medium tabular-nums text-[#526460]">
                    {service.number}
                  </span>
                </div>

                <h3 className="mt-4 text-base font-semibold tracking-[-0.01em] text-[#14201E]">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#526460]">
                  {service.summary}
                </p>
              </div>

              <p className="mt-4 text-xs font-medium text-[#166F64] pr-8">
                {service.tags}
              </p>

              <MicrofibreFoldCorner icon={<ArrowUpRight className="h-3.5 w-3.5" />} />
            </a>
          );
        })}
      </div>
    </section>
  );
}
