'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp, MessageSquare, RotateCcw } from 'lucide-react';
import { motion } from 'motion/react';
import {
  BRAND_DIRECTION,
  ECHO_CANDIDATES,
  buildReplyPrompt,
  getEchoById,
  type EchoId,
} from '@/lib/echoes';
import { EchoCard } from './EchoCard';

export function EchoSelectionBoard() {
  const [selectedId, setSelectedId] = useState<EchoId | null>(null);
  const [pinnedId, setPinnedId] = useState<EchoId | null>(null);
  const [showBrief, setShowBrief] = useState(false);

  const selectedEcho = getEchoById(selectedId);
  const replyNote = buildReplyPrompt(selectedId);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Three-zone Top Bar */}
      <header className="border-b border-[#E3ECEA] bg-white/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#echo-grid"
            className="font-display text-base font-semibold tracking-tight text-[#132A26] whitespace-nowrap shrink-0"
          >
            Whistle Clean Australia
          </a>

          <nav
            aria-label="Redesign phases"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4D6862]"
          >
            <a
              href="#discovery-direction"
              className="hover:text-[#166F64] transition-colors whitespace-nowrap shrink-0"
            >
              Discovery &amp; Direction
            </a>
            <a
              href="#echo-grid"
              className="text-[#166F64] whitespace-nowrap shrink-0"
            >
              Echo Selection
            </a>
            <a
              href="#reply-note"
              className="hover:text-[#166F64] transition-colors whitespace-nowrap shrink-0"
            >
              Next Step
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => {
                setSelectedId(null);
                setPinnedId(null);
              }}
              disabled={!selectedId && !pinnedId}
              className="px-3.5 py-2 rounded-lg text-xs font-medium bg-[#F2F7F6] text-[#1E3A35] hover:bg-[#E4EFECEB] disabled:opacity-45 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#166F64]"
            >
              <RotateCcw className="w-3.5 h-3.5 shrink-0" />
              <span>Reset Preview</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-6 sm:px-8 py-10 md:py-14">
        {/* Phase 1 & 2 Compact Direction Header */}
        <section id="discovery-direction" className="max-w-4xl">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-[#526E68]">
            <span>Phase 03 · Signature Visual Device</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-2">
              <span
                className="w-3 h-3 rounded-sm inline-block shrink-0"
                style={{ backgroundColor: BRAND_DIRECTION.colorHex }}
                aria-hidden="true"
              />
              <span className="font-mono text-[#166F64]">{BRAND_DIRECTION.colorHex}</span>
            </span>
            <span aria-hidden="true">·</span>
            <span>One word: {BRAND_DIRECTION.oneWord}</span>
          </div>

          <h1 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#132A26] text-balance">
            Choose the Echo that defines Whistle Clean Australia
          </h1>

          <p className="mt-4 text-base leading-relaxed text-[#38524D] max-w-3xl">
            {BRAND_DIRECTION.directionParagraph}
          </p>

          <div className="mt-5">
            <button
              type="button"
              onClick={() => setShowBrief((prev) => !prev)}
              aria-expanded={showBrief}
              className="inline-flex items-center gap-2 text-xs font-medium text-[#166F64] hover:text-[#0F524A] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#166F64] rounded py-1"
            >
              <span>
                {showBrief
                  ? 'Hide Phase 1 Discovery Summary'
                  : 'View Phase 1 Discovery Summary'}
              </span>
              {showBrief ? (
                <ChevronUp className="w-3.5 h-3.5 shrink-0" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5 shrink-0" />
              )}
            </button>

            {showBrief && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="mt-4 rounded-2xl bg-white p-6 ring-1 ring-[#E2EBE9] grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-[#38524D]"
              >
                <div>
                  <h2 className="font-display text-sm font-semibold text-[#132A26]">
                    The World &amp; Business
                  </h2>
                  <p className="mt-2 leading-relaxed">
                    {BRAND_DIRECTION.worldSentence}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-[#5C7670]">
                    Founded in 2014 · Commercial Office, ISO-Compliant Medical, Child-Safe
                    Childcare, End-of-Lease, Carpet Steam &amp; Window Cleaning · No lock-in
                    contracts, 90% eucalyptus products, 1 visit = 1 tree planted (18,200+ trees).
                  </p>
                </div>

                <div>
                  <h2 className="font-display text-sm font-semibold text-[#132A26]">
                    What the Current Site Misses
                  </h2>
                  <p className="mt-2 leading-relaxed">
                    Heavy local-SEO template clutter (400-character title tag, 20 suburb-spam
                    links, duplicate booking Step 3 labels, repeated shelf photo, and dark
                    vignette service cards) undersells an established team trusted by Cambridge
                    University Press, Bega, TBWA, and Atomos.
                  </p>
                </div>
              </motion.div>
            )}
          </div>
        </section>

        {/* Phase 3 — Six Candidate Echo Cards */}
        <section
          id="echo-grid"
          aria-label="Six candidate Echoes"
          className="mt-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
        >
          {ECHO_CANDIDATES.map((candidate) => (
            <EchoCard
              key={candidate.id}
              candidate={candidate}
              isSelected={selectedId === candidate.id}
              isPinned={pinnedId === candidate.id}
              onSelect={() =>
                setSelectedId((prev) => (prev === candidate.id ? null : candidate.id))
              }
              onTogglePin={() =>
                setPinnedId((prev) => (prev === candidate.id ? null : candidate.id))
              }
            />
          ))}
        </section>

        {/* Reply instruction note */}
        <section
          id="reply-note"
          className="mt-12 rounded-2xl bg-white px-6 py-6 sm:px-8 ring-1 ring-[#E2EBE9] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="flex items-start gap-3.5">
            <MessageSquare className="w-5 h-5 text-[#166F64] mt-0.5 shrink-0" />
            <div>
              <h2 className="font-display text-sm font-semibold text-[#132A26]">
                {selectedEcho
                  ? `Previewing ${selectedEcho.number} — ${selectedEcho.name}`
                  : 'Ready when you are'}
              </h2>
              <p className="mt-1 text-sm text-[#38524D] leading-relaxed">{replyNote}</p>
            </div>
          </div>

          {selectedEcho && (
            <div className="text-xs font-mono text-[#166F64] whitespace-nowrap shrink-0">
              Pick #{selectedEcho.number}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
