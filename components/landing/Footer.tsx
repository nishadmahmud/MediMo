import React from "react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="pt-14 pb-9">
      <div className="mx-auto max-w-[1240px] px-6">
        <div className="grid grid-cols-1 gap-9 md:grid-cols-[1.2fr_0.8fr]">
          <div>
            <div className="mb-3 flex items-center gap-2.5 font-display text-[28px] font-bold tracking-[-0.02em] text-ink">
              <i aria-hidden="true" className="block h-[9px] w-[9px] bg-accent" />
              <span>MEDIMO</span>
            </div>
            <p className="m-0 max-w-[48ch] leading-[1.65] text-ink-2">
              Your Offline Prescription Companion. Built for Bangladesh,
              designed to work where internet does not. MediMo explains a
              confirmed prescription only—it never diagnoses, prescribes, or
              changes a dose.
            </p>
            <p className="mt-[18px] font-mono text-[11px] uppercase tracking-[0.12em] text-ink-3">
              SDG 3.8 · SYLHET &amp; DHAKA, BANGLADESH
            </p>
            <div className="mt-4">
              <Link
                href="/pharmacy"
                className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent hover:underline"
              >
                OPEN PHARMACY OS →
              </Link>
            </div>
          </div>

          <div>
            <span className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
              Platform
            </span>
            <div className="grid grid-cols-2 border-t border-l border-line">
              <a
                href="#patients"
                className="border-r border-b border-line p-4 transition-colors hover:bg-surface"
              >
                <b className="block text-[15px] font-semibold">Patient App</b>
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-2">
                  Free · Offline
                </span>
              </a>
              <Link
                href="/pharmacy"
                className="border-r border-b border-line p-4 transition-colors hover:bg-surface"
              >
                <b className="block text-[15px] font-semibold">Pharmacy OS</b>
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-2">
                  Counter POS
                </span>
              </Link>
              <a
                href="#demo"
                className="border-r border-b border-line p-4 transition-colors hover:bg-surface"
              >
                <b className="block text-[15px] font-semibold">7-Step Flow</b>
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-2">
                  EN + বাংলা
                </span>
              </a>
              <a
                href="#pricing"
                className="border-r border-b border-line p-4 transition-colors hover:bg-surface"
              >
                <b className="block text-[15px] font-semibold">Pricing</b>
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-2">
                  Subscription
                </span>
              </a>
            </div>
            <p className="mt-3 text-[13px] leading-[1.6] text-ink-2">
              Designed for 4 GB Android phones and retail pharmacy counters
              across Bangladesh.
            </p>
          </div>
        </div>

        <div className="mt-9 flex flex-wrap justify-between gap-2.5 border-t border-line pt-[18px] font-mono text-[11px] uppercase tracking-[0.12em]">
          <span className="text-ink-3">MEDIMO © 2026</span>
          <span className="text-ink-3">
            OFFLINE PRESCRIPTION COMPANION · BANGLADESH
          </span>
          <span className="text-accent">SYS.OK</span>
        </div>
      </div>
    </footer>
  );
}
