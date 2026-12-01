'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Copy, RotateCcw } from 'lucide-react';
import {
  ECHO_CANDIDATES,
  filterEchoCandidates,
  formatPickReplyPrompt,
  getEchoById,
  type EchoLens,
} from '@/lib/echoes';
import { EchoCard } from './EchoCard';

const LENS_FILTERS: Array<{ id: EchoLens; label: string }> = [
  { id: 'all', label: 'All Six' },
  { id: 'kept', label: 'Kept Picks' },
  { id: 'new', label: 'New Concepts' },
];

export function EchoSelectionScreen() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [activeLens, setActiveLens] = useState<EchoLens>('all');
  const [copied, setCopied] = useState(false);

  const visibleCandidates = filterEchoCandidates(ECHO_CANDIDATES, activeLens);
  const selectedCandidate = getEchoById(ECHO_CANDIDATES, selectedId);

  const handleToggleSelect = (id: string) => {
    setSelectedId((current) => (current === id ? null : id));
    setCopied(false);
  };

  const handleCopyPick = async () => {
    if (!selectedCandidate) return;
    const text = `${selectedCandidate.number}. ${selectedCandidate.name}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F8F7] text-[#14201E]">
      {/* Top Bar Contract: 3 clean zones separated by gap-8 */}
      <header className="sticky top-0 z-30 border-b border-[#E2E8E6] bg-[#F6F8F7]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-4">
          <a
            href="#echo-grid"
            className="font-display text-lg font-semibold tracking-tight text-[#14201E] whitespace-nowrap shrink-0"
          >
            Whistle Clean Australia
          </a>

          <nav
            aria-label="Phase navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#51635F]"
          >
            <a
              href="#direction"
              className="hover:text-[#166F64] transition-colors whitespace-nowrap shrink-0"
            >
              Direction
            </a>
            <a
              href="#echo-grid"
              className="hover:text-[#166F64] transition-colors whitespace-nowrap shrink-0"
            >
              Six Echoes
            </a>
            <a
              href="#reply-note"
              className="hover:text-[#166F64] transition-colors whitespace-nowrap shrink-0"
            >
              Your Pick
            </a>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            {selectedCandidate ? (
              <button
                type="button"
                onClick={() => {
                  setSelectedId(null);
                  setCopied(false);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#D7E1DF] bg-white px-3.5 py-2 text-xs font-medium text-[#14201E] hover:border-[#166F64]/45 hover:text-[#166F64] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Clear Pick ({selectedCandidate.number})</span>
              </button>
            ) : (
              <a
                href="#echo-grid"
                className="rounded-lg bg-[#166F64] px-4 py-2 text-xs font-medium text-white hover:bg-[#125B52] transition-colors whitespace-nowrap shrink-0"
              >
                Compare Echoes
              </a>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1200px] px-6 pt-10 pb-20">
        {/* Compact Phase 2 Direction Banner */}
        <section
          id="direction"
          aria-labelledby="direction-heading"
          className="border-b border-[#E2E8E6] pb-8"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-xs text-[#51635F]">
                <span>Phase 03</span>
                <span aria-hidden="true">·</span>
                <span>Signature Echo Selection</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums text-[#166F64]">
                  #166F64 Eucalyptus
                </span>
              </div>
              <h1
                id="direction-heading"
                className="mt-2 font-display text-[clamp(2rem,3.4vw,3rem)] leading-[1.12] font-medium tracking-tight text-[#14201E] text-balance"
              >
                One ownable gesture before the design system begins.
              </h1>
              <p className="mt-3 text-base leading-relaxed text-[#42524F]">
                Light, airy, eco-conscious clarity paired with Melbourne-grade
                precision—no hard boxes, no generic templates. Hover each live
                mockup below to feel how the device behaves at rest and in motion.
              </p>
            </div>

            {/* Interactive Lens Filter */}
            <div
              role="group"
              aria-label="Filter Echo candidates"
              className="flex flex-wrap items-center gap-1 self-start rounded-xl border border-[#E2E8E6] bg-white p-1 lg:self-end"
            >
              {LENS_FILTERS.map((filter) => {
                const isActive = activeLens === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => setActiveLens(filter.id)}
                    aria-pressed={isActive}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-[#166F64] text-white'
                        : 'text-[#51635F] hover:text-[#14201E]'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Six Echo Candidate Grid */}
        <section
          id="echo-grid"
          aria-label="Candidate Echoes"
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {visibleCandidates.map((candidate, index) => (
            <motion.div
              key={candidate.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.24,
                delay: index * 0.03,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex min-w-0 w-full"
            >
              <EchoCard
                candidate={candidate}
                isSelected={selectedId === candidate.id}
                onSelect={handleToggleSelect}
              />
            </motion.div>
          ))}
        </section>

        {/* Reply / Next-Step Note */}
        <section
          id="reply-note"
          aria-live="polite"
          className="mt-12 rounded-2xl border border-[#DCE5E2] bg-white px-6 py-5"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <p className="text-xs font-medium text-[#166F64]">
                Next Step — Awaiting Your Selection
              </p>
              <p className="text-sm leading-relaxed text-[#2B3B38]">
                {formatPickReplyPrompt(selectedCandidate)}
              </p>
            </div>

            {selectedCandidate && (
              <button
                type="button"
                onClick={handleCopyPick}
                className="inline-flex items-center gap-2 self-start rounded-lg bg-[#166F64] px-4 py-2.5 text-xs font-medium text-white hover:bg-[#125B52] transition-colors cursor-pointer whitespace-nowrap shrink-0 sm:self-center"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copied &ldquo;{selectedCandidate.number}&rdquo;</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy Pick Name</span>
                  </>
                )}
              </button>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
