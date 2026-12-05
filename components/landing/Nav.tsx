"use client";

import React from "react";
import Link from "next/link";

export function Nav() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-[60px] border-b border-line bg-[#101012]/92 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1240px] items-center justify-between gap-4 px-6">
        <a
          href="#top"
          className="flex items-center gap-2.5 font-display text-[22px] font-bold tracking-[-0.02em] text-ink"
        >
          <i aria-hidden="true" className="block h-[9px] w-[9px] bg-accent" />
          <span>MEDIMO</span>
          <sup className="font-mono text-[9px] font-normal uppercase tracking-[0.1em] text-accent">
            OFFLINE
          </sup>
        </a>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-2 md:flex"
        >
          <a href="#problem" className="py-2.5 transition-colors hover:text-ink">
            Problem
          </a>
          <a href="#patients" className="py-2.5 transition-colors hover:text-ink">
            Patients
          </a>
          <a href="#demo" className="py-2.5 transition-colors hover:text-ink">
            Demo
          </a>
          <a href="#pharmacy" className="py-2.5 transition-colors hover:text-ink">
            Pharmacy
          </a>
          <a href="#pricing" className="py-2.5 transition-colors hover:text-ink">
            Pricing
          </a>
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href="#demo"
            className="inline-flex h-[38px] items-center justify-center border border-line-strong px-3.5 font-sans text-[13px] font-medium text-ink transition-colors hover:border-ink-2"
          >
            Mobile App
          </a>
          <Link
            href="/pharmacy"
            className="inline-flex h-[38px] items-center justify-center bg-accent px-4 font-sans text-[13px] font-semibold text-[#0A120D] transition-colors hover:bg-[#5AE0A6]"
          >
            Pharmacy OS →
          </Link>
        </div>
      </div>
    </header>
  );
}
