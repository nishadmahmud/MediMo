"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-line bg-[#101012]/95 backdrop-blur-md">
      <div className="mx-auto flex h-[60px] max-w-[1240px] items-center justify-between gap-3 px-4 sm:px-6">
        <a
          href="#top"
          className="flex shrink-0 items-center gap-2 font-display text-[20px] font-bold tracking-[-0.02em] text-ink sm:text-[22px]"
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

        {/* Desktop actions */}
        <div className="hidden shrink-0 items-center gap-2.5 md:flex">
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

        {/* Mobile actions: single CTA + hamburger */}
        <div className="flex items-center gap-2 md:hidden">
          <Link
            href="/pharmacy"
            className="inline-flex h-[36px] items-center justify-center bg-accent px-3 font-sans text-[12px] font-semibold text-[#0A120D]"
          >
            Pharmacy OS →
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="inline-flex h-[36px] w-[36px] items-center justify-center border border-line-strong bg-surface text-ink"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      {open && (
        <div className="border-t border-line bg-[#101012] px-4 py-4 md:hidden">
          <nav className="flex flex-col divide-y divide-line font-mono text-[12px] uppercase tracking-[0.1em] text-ink-2">
            {[
              { href: "#problem", label: "Problem" },
              { href: "#patients", label: "Patients" },
              { href: "#demo", label: "Mobile App (7 Screens)" },
              { href: "#pharmacy", label: "Pharmacy" },
              { href: "#pricing", label: "Pricing" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-3 hover:text-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <a
              href="#demo"
              onClick={() => setOpen(false)}
              className="inline-flex h-[42px] items-center justify-center border border-line-strong text-[13px] font-medium text-ink"
            >
              Mobile App
            </a>
            <Link
              href="/pharmacy"
              onClick={() => setOpen(false)}
              className="inline-flex h-[42px] items-center justify-center bg-accent text-[13px] font-semibold text-[#0A120D]"
            >
              Pharmacy OS →
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
