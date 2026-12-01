/* Echo: Eucalyptus Droplet on role switcher tabs (Client vs Cleaner Team), Microfibre Fold on auth card */
'use client';

import React, { useState } from 'react';
import { EucalyptusDroplet, MicrofibreFoldCorner } from '../echo/EchoPrimitives';

export function Auth2() {
  const [role, setRole] = useState<'client' | 'cleaner'>('client');
  const [code, setCode] = useState('');
  const [verified, setVerified] = useState(false);

  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-[#F7F9F8] p-6 md:p-10">
      {/* Echo: Eucalyptus Droplet on portal role selector, Microfibre Fold on auth container */}
      <div className="group relative mx-auto max-w-md overflow-hidden rounded-2xl border border-[#DCE5E2] bg-white p-6 pb-10 md:p-8 md:pb-12">
        <div
          role="tablist"
          aria-label="Portal access role"
          className="grid grid-cols-2 gap-1 rounded-xl border border-[#DCE5E2] bg-[#F7F9F8] p-1"
        >
          {(
            [
              { id: 'client', label: 'Client Access' },
              { id: 'cleaner', label: 'Cleaner Roster' },
            ] as const
          ).map((item) => {
            const active = role === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setRole(item.id);
                  setVerified(false);
                }}
                className={`group/tab flex items-center justify-center gap-2 rounded-lg py-2 text-xs font-medium transition-colors cursor-pointer ${
                  active ? 'bg-white text-[#14201E] shadow-xs' : 'text-[#526460]'
                }`}
              >
                <EucalyptusDroplet active={active} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        <h2 className="mt-5 text-lg font-semibold text-[#14201E]">
          {role === 'client' ? 'Workplace Check-In Access' : 'Police-Checked Team Sign-In'}
        </h2>
        <p className="mt-1 text-xs text-[#526460]">
          {role === 'client'
            ? 'Enter your building reference code for schedule & Tree Nation records.'
            : 'Enter your Melbourne roster ID to view colour-coded site notes.'}
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (code.trim().length >= 3) setVerified(true);
          }}
          className="mt-4 space-y-3"
        >
          <label htmlFor="a2-code" className="sr-only">Access code</label>
          <input
            id="a2-code"
            type="text"
            value={code}
            onChange={(e) => {
              setCode(e.target.value);
              setVerified(false);
            }}
            placeholder={role === 'client' ? 'e.g. MEL-3205' : 'e.g. WCA-TEAM-04'}
            className="w-full rounded-xl border border-[#DCE5E2] bg-[#F7F9F8] px-3.5 py-2.5 text-sm text-[#14201E] focus:border-[#166F64] focus:bg-white focus:outline-none"
          />
          <button
            type="submit"
            className="w-full rounded-xl bg-[#166F64] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#125B52] transition-colors cursor-pointer"
          >
            {verified ? 'Session Verified' : 'Continue'}
          </button>
        </form>

        <MicrofibreFoldCorner />
      </div>
    </section>
  );
}
