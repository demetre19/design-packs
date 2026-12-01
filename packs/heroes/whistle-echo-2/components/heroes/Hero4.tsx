/* Echo: 02 The Eucalyptus Plume — translucent #166F64 botanical meniscus nestles top-right and blooms concentrically on hover. */
'use client';

import { ArrowRight, Building2, HeartPulse, Sprout } from 'lucide-react';
import { EucalyptusPlume } from '@/components/echo/EchoDecorators';

export function Hero4() {
  const plates = [
    {
      label: 'Commercial Offices',
      suburb: 'CBD · Cremorne · Fitzroy',
      tone: 'bg-gradient-to-b from-[#FFFFFF] to-[#EEF5F3]',
      icon: Building2,
    },
    {
      label: 'Medical Clinics',
      suburb: 'ISO-Compliant · Audited',
      tone: 'bg-gradient-to-b from-[#F4F9F7] to-[#E5F0ED]',
      icon: HeartPulse,
    },
    {
      label: 'Childcare Centres',
      suburb: '90% Eucalyptus · Non-Toxic',
      tone: 'bg-gradient-to-b from-[#EFF6F4] to-[#DFECE8]',
      icon: Sprout,
    },
  ];

  return (
    <section className="rounded-2xl bg-white border border-[#D9E6E3] p-8 md:p-12">
      {/* Echo: 02 The Eucalyptus Plume — translucent #166F64 botanical meniscus nestles top-right and blooms concentrically on hover. */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#166F64]">
            Environment-Specific Protocols
          </span>
          <h1 className="mt-2.5 text-3xl sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.1] text-[#132A26] text-balance">
            Three specialised standards, one dedicated Melbourne team.
          </h1>
        </div>

        <button
          type="button"
          className="group relative overflow-hidden inline-flex items-center gap-2.5 rounded-2xl bg-[#166F64] px-5 py-3 text-sm font-medium text-white cursor-pointer whitespace-nowrap self-start md:self-auto"
        >
          <EucalyptusPlume tone="dark" />
          <span className="relative z-10">Request Walkthrough</span>
          <ArrowRight className="relative z-10 w-4 h-4" />
        </button>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
        {plates.map((plate) => {
          const Icon = plate.icon;
          return (
            <div
              key={plate.label}
              className={`group relative overflow-hidden rounded-2xl border border-[#D9E6E3] p-6 min-h-[190px] flex flex-col justify-between ${plate.tone}`}
            >
              <EucalyptusPlume />
              <div className="relative z-10 flex items-center justify-between">
                <Icon className="w-5 h-5 text-[#166F64]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#4B6762]">
                  {plate.suburb}
                </span>
              </div>
              <div className="relative z-10">
                <h2 className="text-lg font-semibold text-[#132A26]">{plate.label}</h2>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
