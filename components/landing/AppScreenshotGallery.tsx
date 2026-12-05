"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, WifiOff } from "lucide-react";
import { APP_SCREEN_GALLERY } from "@/data/demo";

export function AppScreenshotGallery() {
  const [active, setActive] = useState(0);
  const current = APP_SCREEN_GALLERY[active];

  const prev = () =>
    setActive((i) => (i - 1 + APP_SCREEN_GALLERY.length) % APP_SCREEN_GALLERY.length);
  const next = () =>
    setActive((i) => (i + 1) % APP_SCREEN_GALLERY.length);

  return (
    <div className="mt-12 grid grid-cols-1 items-center gap-10 rounded-l border border-line bg-surface p-6 md:grid-cols-12 md:p-10">
      {/* Left: Step selector + caption */}
      <div className="space-y-6 md:col-span-6">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent-dim px-3 py-1 font-mono text-[11px] uppercase tracking-[0.06em] text-accent">
            <WifiOff className="h-3 w-3" />
            PATIENT APP · FREE FOREVER
          </span>
          <span className="font-mono text-[12px] tabular-nums text-ink-3">
            {String(current.step).padStart(2, "0")} /{" "}
            {String(APP_SCREEN_GALLERY.length).padStart(2, "0")}
          </span>
        </div>

        <div className="space-y-2">
          <h3 className="font-display text-[28px] font-semibold leading-[1.1] tracking-[-0.02em] text-ink">
            {current.title}
          </h3>
          <p className="text-[15px] leading-[1.6] text-ink-2">
            {current.caption}
          </p>
        </div>

        {/* Stepper buttons */}
        <div
          role="tablist"
          aria-label="Patient app screens"
          className="grid grid-cols-2 gap-2 sm:grid-cols-4 md:grid-cols-2 lg:grid-cols-4"
        >
          {APP_SCREEN_GALLERY.map((item, idx) => {
            const isActive = idx === active;
            return (
              <button
                key={item.key}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(idx)}
                className={`flex min-h-[44px] items-center justify-start gap-2 rounded-s border px-3 py-2 text-left font-mono text-[11px] uppercase tracking-[0.04em] transition-colors duration-150 ease-expo-out ${
                  isActive
                    ? "border-accent bg-accent-dim text-accent"
                    : "border-line bg-bg-deep text-ink-2 hover:border-line-strong hover:text-ink"
                }`}
              >
                <span className="tabular-nums opacity-70">{item.step}.</span>
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3 pt-2">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous app screen"
            className="inline-flex h-11 w-11 items-center justify-center rounded-m border border-line bg-bg-deep text-ink-2 transition-colors hover:border-line-strong hover:text-ink"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next app screen"
            className="inline-flex h-11 w-11 items-center justify-center rounded-m border border-line bg-bg-deep text-ink-2 transition-colors hover:border-line-strong hover:text-ink"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
          <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-3">
            ON-DEVICE ANDROID / IOS FLOW
          </span>
        </div>
      </div>

      {/* Right: Phone-framed light iOS screen inside dark surface */}
      <div className="flex justify-center md:col-span-6">
        <div
          className="relative w-full max-w-[290px] overflow-hidden rounded-[28px] border-2 border-line-strong bg-[#0B0B0D] p-2.5"
          style={{ boxShadow: "0 24px 80px rgba(0, 0, 0, 0.55)" }}
        >
          <div className="overflow-hidden rounded-[20px] bg-white">
            <img
              src={current.src}
              alt={current.alt}
              className="block h-auto w-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
