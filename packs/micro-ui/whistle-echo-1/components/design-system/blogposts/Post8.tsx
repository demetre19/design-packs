/* Artifact: Stepped Plate & Field Observation Visual Essay | Echo: Canopy Arch crowning interleaved botanical plates | Interactions: Hovering plates highlights biodegradable evaporation metrics alongside child-safe field text */
import React from 'react';
import { LONGFORM_PARAGRAPHS } from '@/lib/editorial-data';
import { CanopyArchCrown } from '../echo/EchoPrimitives';
import { EditorialPlate } from '../echo/EditorialPlate';

export function Post8() {
  return (
    <article className="rounded-3xl border border-[#DCE5E2] bg-[#F7F9F8] p-6 md:p-10">
      {/* Artifact: Stepped Plate & Observation Visual Essay | Echo: Canopy Arch | Interactions: Plate crowns widen gracefully on hover */}
      <header className="max-w-3xl border-b border-[#DCE5E2] pb-6">
        <p className="text-xs font-medium tracking-[0.06em] text-[#166F64]">
          VISUAL ESSAY · ECO FORMULARY · 19 OCT 2026
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#14201E] md:text-3xl">
          90% Australian Eucalyptus Oil vs Synthetic Quats on Childcare Play Mats
        </h2>
        <p className="mt-2 text-xs text-[#526460]">
          Field Observations by Maya T. · Richmond &amp; Footscray Early Learning
        </p>
      </header>

      <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-center">
        <figure className="group relative flex-1 overflow-hidden rounded-2xl border border-[#DCE5E2] bg-white p-3">
          <CanopyArchCrown />
          <EditorialPlate seed="canopy" label="FIG 01 · ZERO SYNTHETIC QUATS" className="h-52 w-full" />
          <figcaption className="mt-2.5 px-1 text-xs text-[#526460]">
            Botanical mist dries completely matte on timber toys and foam mats in under 4 minutes.
          </figcaption>
        </figure>
        <div className="flex-1 space-y-4 text-sm leading-[1.75] text-[#526460]">
          <p>{LONGFORM_PARAGRAPHS.morningCraft[0]}</p>
          <p>{LONGFORM_PARAGRAPHS.morningCraft[1]}</p>
        </div>
      </div>

      <div className="mt-8 flex flex-col-reverse gap-8 lg:flex-row lg:items-center">
        <div className="flex-1 space-y-4 text-sm leading-[1.75] text-[#526460]">
          <p>{LONGFORM_PARAGRAPHS.morningCraft[2]}</p>
          <p>{LONGFORM_PARAGRAPHS.morningCraft[3]}</p>
          <p>{LONGFORM_PARAGRAPHS.morningCraft[4]}</p>
        </div>
        <figure className="group relative flex-1 overflow-hidden rounded-2xl border border-[#DCE5E2] bg-white p-3">
          <CanopyArchCrown />
          <EditorialPlate seed="clinic" label="FIG 02 · AMBER SAFE ZONE" className="h-52 w-full" />
          <figcaption className="mt-2.5 px-1 text-xs text-[#526460]">
            Working With Children Checks verified for every early-learning cleaner prior to day one.
          </figcaption>
        </figure>
      </div>

      <footer className="mt-8 flex flex-wrap justify-between gap-3 border-t border-[#DCE5E2] pt-5 text-xs text-[#526460]">
        <span>Maya T. · Early Learning &amp; Medical Hygiene Lead</span>
        <a href="#childcare" className="font-semibold text-[#166F64] hover:underline">
          Read Educator Safety Sheet →
        </a>
      </footer>
    </article>
  );
}
