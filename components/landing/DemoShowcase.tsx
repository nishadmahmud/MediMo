"use client";

import React, { useState } from "react";
import { APP_SCREEN_GALLERY } from "@/data/demo";

export function DemoShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = APP_SCREEN_GALLERY[activeIndex] ?? APP_SCREEN_GALLERY[0];

  return (
    <section id="demo" className="border-b border-line py-[84px]">
      <div className="mx-auto max-w-[1240px] px-6">
        <div className="mb-9 flex items-start gap-5">
          <div className="sec-num-stroke shrink-0 font-display text-[clamp(52px,7vw,88px)] font-bold leading-[0.85]">
            03
          </div>
          <div>
            <span className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
              Mobile app / Offline patient companion
            </span>
            <h2 className="mt-1 mb-2.5 font-display text-[clamp(30px,4.2vw,52px)] font-bold leading-none tracking-[-0.03em] text-ink">
              Seven screens from scan to daily check-in.
            </h2>
            <p className="m-0 max-w-[62ch] leading-[1.6] text-ink-2">
              No internet, no cloud upload, no account required. Select any step
              to inspect the mobile app flow.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[340px_1fr]">
          {/* Left 7-tab selector */}
          <div
            role="tablist"
            aria-label="Mobile app screens"
            className="flex flex-col border border-line"
          >
            {APP_SCREEN_GALLERY.map((item, idx) => {
              const isActive = activeIndex === idx;
              return (
                <button
                  key={item.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={`flex min-h-[56px] items-center gap-3.5 border-b border-line px-[18px] py-3.5 text-left last:border-b-0 ${
                    isActive
                      ? "bg-surface-2 shadow-[inset_3px_0_0_#3ECF8E]"
                      : "bg-surface hover:bg-surface-2/60"
                  }`}
                >
                  <b
                    className={`font-mono text-[11px] ${
                      isActive ? "text-accent" : "text-ink-3"
                    }`}
                  >
                    {String(item.step).padStart(2, "0")}
                  </b>
                  <div>
                    <span className="block text-[14px] font-semibold text-ink">
                      {item.label}
                    </span>
                    <small className="mt-0.5 block text-[12px] font-normal text-ink-2">
                      {item.title}
                    </small>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right phone frame with actual iOS screenshot */}
          <div
            className="flex flex-col items-center pt-3 pb-1"
            style={{
              background:
                "radial-gradient(circle at 50% 0%, #1E1F22 0%, transparent 65%)",
            }}
          >
            <div className="w-[min(340px,92vw)] rounded-[32px] border border-line-strong bg-[#0B0B0C] p-3 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
              <div className="overflow-hidden rounded-[22px] border border-line bg-white">
                <img
                  src={current.src}
                  alt={current.alt}
                  className="block h-auto w-full object-cover"
                />
              </div>
            </div>

            <div className="mt-4 max-w-[380px] text-center">
              <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-accent">
                STEP {String(current.step).padStart(2, "0")} / {current.label}
              </div>
              <p className="mt-1.5 text-[13px] leading-[1.6] text-ink-2">
                {current.caption}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
