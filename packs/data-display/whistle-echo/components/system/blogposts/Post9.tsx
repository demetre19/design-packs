'use client';
/* Artifact: Signed Ambassador Correspondence Letter | Echo: Parting Horizon | Interactions: letterhead and closing signature rules part 12px on hover */
import {useState} from 'react';
import {Mail} from 'lucide-react';
import {ARTICLE_PARAGRAPHS} from '@/lib/whistle-editorial';

export function Post9() {
  const [hoveredLine, setHoveredLine] = useState<'top' | 'sig' | null>(null);

  return (
    <article className="rounded-2xl bg-white border border-[#166F64]/15 px-6 py-10 md:px-14 md:py-14 max-w-4xl mx-auto">
      {/* Artifact: Signed Ambassador Correspondence Letter | Echo: Parting Horizon */}
      <header
        onMouseEnter={() => setHoveredLine('top')}
        onMouseLeave={() => setHoveredLine(null)}
        className="cursor-default"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] text-[#166F64]">
              <Mail className="h-3.5 w-3.5" />
              <span>Whistle Clean Australia · Studio Correspondence</span>
            </div>
            <p className="mt-2 text-xs text-[#546E6A]">
              Suite 65, Level 4 / 80 Market St, South Melbourne VIC 3205
            </p>
          </div>
          <p className="text-xs text-[#546E6A] tabular-nums">Ref · MEL-AMB-2026-11</p>
        </div>

        <div aria-hidden="true" className="mt-5 flex items-center gap-4 overflow-hidden">
          <span
            className="h-[1px] flex-1 bg-[#166F64]"
            style={{
              opacity: hoveredLine === 'top' ? 0.85 : 0.25,
              transform: hoveredLine === 'top' ? 'translateX(-12px)' : 'translateX(0px)',
              transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms ease-out',
            }}
          />
          <span
            className="h-[1px] flex-1 bg-[#166F64]"
            style={{
              opacity: hoveredLine === 'top' ? 0.85 : 0.25,
              transform: hoveredLine === 'top' ? 'translateX(12px)' : 'translateX(0px)',
              transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms ease-out',
            }}
          />
        </div>

        <h1 className="mt-8 text-2xl md:text-3xl font-semibold tracking-[-0.02em] text-[#122623]">
          A Note on Opening Your Workplace Quietly Every Morning
        </h1>
      </header>

      <div className="mt-8 space-y-5 text-base leading-[1.75] text-[#122623]">
        <p className="text-sm font-semibold text-[#166F64]">Dear Melbourne Workplace Lead,</p>
        <p>{ARTICLE_PARAGRAPHS[0]}</p>
        <p>{ARTICLE_PARAGRAPHS[1]}</p>
        <p>{ARTICLE_PARAGRAPHS[2]}</p>
        <p>{ARTICLE_PARAGRAPHS[3]}</p>
        <p>{ARTICLE_PARAGRAPHS[4]}</p>
      </div>

      <footer
        onMouseEnter={() => setHoveredLine('sig')}
        onMouseLeave={() => setHoveredLine(null)}
        className="mt-10 pt-6 cursor-default"
      >
        <div aria-hidden="true" className="mb-6 flex items-center gap-4 overflow-hidden">
          <span
            className="h-[1px] flex-1 bg-[#166F64]"
            style={{
              opacity: hoveredLine === 'sig' ? 0.85 : 0.25,
              transform: hoveredLine === 'sig' ? 'translateX(-12px)' : 'translateX(0px)',
              transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms ease-out',
            }}
          />
          <span
            className="h-[1px] flex-1 bg-[#166F64]"
            style={{
              opacity: hoveredLine === 'sig' ? 0.85 : 0.25,
              transform: hoveredLine === 'sig' ? 'translateX(12px)' : 'translateX(0px)',
              transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms ease-out',
            }}
          />
        </div>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-[#122623]">Warmly, Ivan</p>
            <p className="text-xs text-[#546E6A]">Client Wellbeing Ambassador · Whistle Clean Australia</p>
          </div>
          <p className="text-xs text-[#166F64] font-semibold tabular-nums">
            10-Minute Discovery Call · (03) 7003 2223
          </p>
        </div>
      </footer>
    </article>
  );
}
