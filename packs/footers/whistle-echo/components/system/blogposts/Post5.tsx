'use client';
/* Artifact: Sunlit Glazing & Architectural Surface Essay | Echo: Squeegee Pass | Interactions: 14deg refraction sheen sweeps across full-width tonal plates on hover */
import {useState} from 'react';
import {Sparkles} from 'lucide-react';
import {ARTICLE_PARAGRAPHS, ARCHIVE_ENTRIES} from '@/lib/whistle-editorial';

export function Post5() {
  const [hoveredPlate, setHoveredPlate] = useState<string | null>(null);
  const entry = ARCHIVE_ENTRIES[4];

  return (
    <article className="rounded-2xl bg-[#F8FBFA] border border-[#166F64]/12 overflow-hidden">
      {/* Artifact: Sunlit Glazing & Architectural Surface Essay | Echo: Squeegee Pass */}
      <header className="px-8 pt-10 pb-8 md:px-14">
        <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#166F64]">
          Visual Surface Essay · {entry.code}
        </p>
        <h1 className="mt-3 max-w-3xl text-3xl md:text-4xl font-semibold tracking-[-0.025em] leading-[1.15] text-[#122623]">
          {entry.title}
        </h1>
        <p className="mt-3 text-xs text-[#546E6A]">
          {entry.author} · {entry.date} · {entry.readTime}
        </p>
      </header>

      <figure
        onMouseEnter={() => setHoveredPlate('glaze-1')}
        onMouseLeave={() => setHoveredPlate(null)}
        className="mx-6 md:mx-14 rounded-2xl overflow-hidden bg-white border border-[#166F64]/12"
      >
        <div
          className="relative h-56 md:h-72 overflow-hidden flex items-end p-8"
          style={{
            background: 'linear-gradient(125deg, #E6F1EE 0%, #F8FBFA 48%, #D5E8E3 100%)',
          }}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-1/3"
            style={{
              background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.75), transparent)',
              transform: hoveredPlate === 'glaze-1' ? 'translateX(320%) skewX(-14deg)' : 'translateX(-120%) skewX(-14deg)',
              transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          />
          <div className="relative z-10 flex items-center gap-3 text-[#122623]">
            <Sparkles className="h-5 w-5 text-[#166F64]" />
            <span className="text-sm font-semibold tabular-nums">Plate 01 · Southbank Partition 000 PPM Pass</span>
          </div>
        </div>
        <figcaption className="px-6 py-3.5 text-xs text-[#39524E] flex flex-wrap justify-between gap-2">
          <span>Pure de-ionised rinse eliminates dissolved mineral rings along sunlit west-facing glazing.</span>
          <span className="tabular-nums text-[#166F64] font-semibold">0.00 PPM TDS</span>
        </figcaption>
      </figure>

      <div className="mx-auto max-w-[66ch] px-8 py-10 space-y-6 text-base leading-[1.75] text-[#122623]">
        <p>{ARTICLE_PARAGRAPHS[0]}</p>
        <p>{ARTICLE_PARAGRAPHS[1]}</p>
        <p>{ARTICLE_PARAGRAPHS[2]}</p>
      </div>

      <figure
        onMouseEnter={() => setHoveredPlate('glaze-2')}
        onMouseLeave={() => setHoveredPlate(null)}
        className="mx-6 md:mx-14 rounded-2xl overflow-hidden bg-[#122623] text-[#F8FBFA]"
      >
        <div className="relative h-48 md:h-60 overflow-hidden flex items-end p-8">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-1/3"
            style={{
              background: 'linear-gradient(90deg, transparent, rgba(230,241,238,0.22), transparent)',
              transform: hoveredPlate === 'glaze-2' ? 'translateX(320%) skewX(-14deg)' : 'translateX(-120%) skewX(-14deg)',
              transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          />
          <div className="relative z-10">
            <p className="text-xs uppercase tracking-[0.06em] text-[#9CC7BF]">Plate 02 · Dawn Ventilation Check</p>
            <p className="mt-1 text-lg font-semibold">Acoustic Glass &amp; Matte Anodised Mullions</p>
          </div>
        </div>
        <figcaption className="px-6 py-3.5 border-t border-white/10 text-xs text-[#CDE0DC] flex flex-wrap justify-between gap-2">
          <span>Blue-zone optical microfibre buff follows every eucalyptus mist cycle.</span>
          <span className="tabular-nums">07:15 AM Sign-off</span>
        </figcaption>
      </figure>

      <div className="mx-auto max-w-[66ch] px-8 py-10 space-y-6 text-base leading-[1.75] text-[#122623]">
        <p>{ARTICLE_PARAGRAPHS[3]}</p>
        <p>{ARTICLE_PARAGRAPHS[4]}</p>
      </div>

      <footer className="px-8 py-6 md:px-14 bg-white border-t border-[#166F64]/12 flex flex-wrap items-center justify-between gap-4 text-xs text-[#546E6A]">
        <span>Visual Glazing Series · South Melbourne &amp; Southbank Crew</span>
        <span className="font-semibold text-[#166F64]">Next Plate Essay: Four-Colour Zone Audit</span>
      </footer>
    </article>
  );
}
