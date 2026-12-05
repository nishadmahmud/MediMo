import React from "react";
import Link from "next/link";

export function Hero() {
  return (
    <header
      id="top"
      className="hero-grid-bg border-b border-line pt-[84px] md:pt-[118px]"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        {/* Top telemetry bar */}
        <div className="flex flex-wrap items-center justify-between gap-x-7 gap-y-2 border-y border-line py-2.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-2 sm:text-[11px]">
          <span>
            <b className="font-medium text-ink">MEDIMO</b> / BANGLADESH EDITION
          </span>
          <span className="hidden md:inline">OFFLINE PRESCRIPTION COMPANION</span>
          <span className="hidden lg:inline">SYLHET → DHAKA / 23.81°N 90.41°E</span>
          <span className="text-accent">● SYS.OFFLINE READY</span>
        </div>

        {/* Giant MEDIMO wordmark */}
        <h1 className="mt-7 mb-0 select-none font-display text-[clamp(56px,14.5vw,196px)] font-bold uppercase leading-[0.86] tracking-[-0.05em]">
          Medi<span className="text-outline-mo">Mo</span>
        </h1>

        {/* 2-column hero row */}
        <div className="grid grid-cols-1 items-start gap-10 pb-9 pt-7 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="m-0 font-display text-[clamp(26px,3.4vw,44px)] font-semibold leading-[1.05] tracking-[-0.03em] text-ink">
              Your offline prescription companion.{" "}
              <em className="not-italic text-accent">
                Read clearly. Verified safely. Understood in Bangla.
              </em>
            </p>

            <div className="mt-[22px] flex flex-wrap gap-3">
              <a
                href="#patients"
                className="inline-flex h-[44px] items-center justify-center bg-accent px-5 text-[14px] font-semibold text-[#0A120D] transition-colors hover:bg-[#5AE0A6]"
              >
                For Patients: Free App ↓
              </a>
              <Link
                href="/pharmacy"
                className="inline-flex h-[44px] items-center justify-center border border-line-strong bg-transparent px-5 text-[14px] font-semibold text-ink transition-colors hover:border-ink-2"
              >
                For Pharmacies: Counter System →
              </Link>
            </div>

            <div className="mt-[22px] flex flex-wrap border border-line sm:flex-nowrap">
              <div className="min-w-[45%] flex-1 border-b border-r border-line px-3.5 py-3 sm:min-w-0 sm:border-b-0">
                <b className="block font-display text-[20px] font-semibold text-ink">
                  100%
                </b>
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-2">
                  Offline core
                </span>
              </div>
              <div className="min-w-[45%] flex-1 border-b border-line px-3.5 py-3 sm:min-w-0 sm:border-b-0 sm:border-r">
                <b className="block font-display text-[20px] font-semibold text-ink">
                  2
                </b>
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-2">
                  Languages EN + বাংলা
                </span>
              </div>
              <div className="min-w-[45%] flex-1 border-r border-line px-3.5 py-3 sm:min-w-0">
                <b className="block font-display text-[20px] font-semibold text-ink">
                  7
                </b>
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-2">
                  App screens
                </span>
              </div>
              <div className="min-w-[45%] flex-1 px-3.5 py-3 sm:min-w-0">
                <b className="block font-display text-[20px] font-semibold text-ink">
                  0
                </b>
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-2">
                  Cloud needed
                </span>
              </div>
            </div>
          </div>

          <div>
            <p className="mb-5 max-w-[52ch] text-[16px] leading-[1.65] text-ink-2">
              In Bangladesh a prescription is still a hurried handwritten note.
              MediMo turns that note into a{" "}
              <strong className="font-semibold text-ink">
                checked, plain language medicine plan
              </strong>{" "}
              on the phone itself, with no internet, no account and no cloud
              upload. At the pharmacy counter the same scan builds a cart from{" "}
              <strong className="font-semibold text-ink">
                what is actually in stock
              </strong>
              .
            </p>
            <p
              lang="bn"
              className="mb-5 max-w-[52ch] font-bn text-[15px] leading-[1.75] text-ink-2"
            >
              ইন্টারনেট ছাড়াই প্রেসক্রিপশন পড়ুন, যাচাই করুন, সহজ বাংলায় বুঝুন।
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 border border-line-strong px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-ink">
                <i className="block h-[7px] w-[7px] rounded-full bg-accent" />
                On device OCR
              </span>
              <span className="inline-flex items-center gap-1.5 border border-line-strong px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-ink">
                <i className="block h-[7px] w-[7px] rounded-full bg-accent" />
                Local medicine DB
              </span>
              <span className="inline-flex items-center gap-1.5 border border-line-strong px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-ink">
                <i className="block h-[7px] w-[7px] rounded-full bg-warn" />
                Human confirm gate
              </span>
            </div>
          </div>
        </div>

        {/* Scan-shell live preview */}
        <div
          aria-label="Prescription scan demo"
          className="-mb-px border border-line-strong bg-surface"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3 font-mono text-[11px] uppercase tracking-[0.12em]">
            <span className="text-ink-2">
              SCAN / <b className="font-medium text-accent">LIVE PREVIEW</b> / DEMO_RX_001
            </span>
            <span className="text-ink-2">CAM 01 · 720P · NO NETWORK CALLS</span>
            <span className="text-accent">CONFIDENCE 96.4%</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_0.75fr]">
            {/* Left: Cream ruled paper Rx */}
            <div className="rx-paper min-h-[340px] p-7 pb-6">
              <div className="scanline-sweep" aria-hidden="true" />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-2.5 left-2.5 z-[4] h-[18px] w-[18px] border-t-2 border-l-2 border-accent"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-2.5 right-2.5 z-[4] h-[18px] w-[18px] border-t-2 border-r-2 border-accent"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-2.5 left-2.5 z-[4] h-[18px] w-[18px] border-b-2 border-l-2 border-accent"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-2.5 bottom-2.5 z-[4] h-[18px] w-[18px] border-r-2 border-b-2 border-accent"
              />

              <div className="relative z-[2] flex items-center justify-between border-b-2 border-[#17181A] pb-3">
                <b className="font-display text-[18px]">℞ Prescription</b>
                <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#55554F]">
                  Demo only / Not a real prescription
                </span>
              </div>

              <div className="relative z-[2] my-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[10px] uppercase tracking-[0.08em] text-[#55554F]">
                <span>Patient: Demo Patient, 34Y</span>
                <span>Date: 05 Dec 2026</span>
                <span>Reg: Demo</span>
              </div>

              <div className="relative z-[2]">
                <div className="flex justify-between gap-3 border-b border-dashed border-[#C9C9BE] py-[11px] text-[15px]">
                  <b className="font-semibold">Tab. Napa 500 mg</b>
                  <span className="text-right text-[13px] text-[#55554F]">
                    1 + 0 + 1 · After food · 5 days
                  </span>
                </div>
                <div className="flex justify-between gap-3 border-b border-dashed border-[#C9C9BE] py-[11px] text-[15px]">
                  <b className="font-semibold">Tab. Ace 500 mg</b>
                  <span className="text-right text-[13px] text-[#55554F]">
                    1 + 0 + 1 · After food · 5 days
                  </span>
                </div>
                <div className="flex justify-between gap-3 border-b border-dashed border-[#C9C9BE] py-[11px] text-[15px]">
                  <b className="font-semibold">Cap. Omeprazole 20 mg</b>
                  <span className="text-right text-[13px] text-[#55554F]">
                    1 + 0 + 0 · Before food · 14 days
                  </span>
                </div>
                <div className="flex justify-between gap-3 border-b border-dashed border-[#C9C9BE] py-[11px] text-[15px]">
                  <b className="font-semibold">Tab. Cetirizine 10 mg</b>
                  <span className="text-right text-[13px] text-[#55554F]">
                    0 + 0 + 1 · At night · 10 days
                  </span>
                </div>
              </div>

              <p className="relative z-[2] mt-4 font-mono text-[10px] tracking-[0.06em] text-[#77776E]">
                NOTE: SAMPLE PRESCRIPTION PREVIEW. MEDIMO VERIFIES EVERY LINE BEFORE USE.
              </p>
            </div>

            {/* Right: Scan engine readout */}
            <aside className="flex flex-col gap-4 border-t border-line bg-surface-2 p-5 lg:border-t-0 lg:border-l">
              <pre className="overflow-hidden whitespace-pre font-mono text-[10px] leading-[1.25] text-accent opacity-90">
{`▓▓░░▓▓  MEDIMO / SCAN ENGINE
░▓▓▓░▓  RX → TEXT → CHECK → PLAN
▓░░▓▓░  LOCAL ONLY · SQLITE FTS5
▓▓▓░░▓  EN + BN · OFFLINE FIRST`}
              </pre>

              <div className="border border-line p-3.5">
                <div className="flex justify-between border-b border-dashed border-line py-[7px] font-mono text-[11px] tracking-[0.06em]">
                  <span className="text-ink-2">DETECTED LINES</span>
                  <b className="font-medium">4 / 4</b>
                </div>
                <div className="flex justify-between border-b border-dashed border-line py-[7px] font-mono text-[11px] tracking-[0.06em]">
                  <span className="text-ink-2">DUPLICATE GENERIC</span>
                  <b className="font-medium text-warn">1 FLAG</b>
                </div>
                <div className="flex justify-between border-b border-dashed border-line py-[7px] font-mono text-[11px] tracking-[0.06em]">
                  <span className="text-ink-2">INTERACTION CHECK</span>
                  <b className="font-medium text-accent">CLEAR</b>
                </div>
                <div className="flex justify-between border-b border-dashed border-line py-[7px] font-mono text-[11px] tracking-[0.06em]">
                  <span className="text-ink-2">DOSE STRENGTH</span>
                  <b className="font-medium">4 PRESENT</b>
                </div>
                <div className="flex justify-between py-[7px] font-mono text-[11px] tracking-[0.06em]">
                  <span className="text-ink-2">STATUS</span>
                  <b className="font-medium">AWAITING CONFIRM</b>
                </div>
              </div>

              <p className="m-0 text-[13px] leading-[1.6] text-ink-2">
                Dose, frequency and duration are rendered from structured fields
                only. The system never guesses a missing dose. If a line is
                unclear, it asks a human to confirm.
              </p>

              <a
                href="#demo"
                className="inline-flex h-[44px] self-start items-center justify-center bg-accent px-5 text-[14px] font-semibold text-[#0A120D] transition-colors hover:bg-[#5AE0A6]"
              >
                Explore the mobile app
              </a>
            </aside>
          </div>
        </div>
      </div>
    </header>
  );
}
