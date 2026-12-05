"use client";

import React, { useEffect, useState } from "react";
import { WifiOff, ShieldAlert, Check } from "lucide-react";
import { INITIAL_RX_LINES, SHOP_META } from "@/data/demo";

const READOUTS = [
  "LINE 01 · NAPA 500MG · 98%",
  "LINE 02 · ACE 500MG · DUPLICATE",
  "LINE 03 · OMEPRAZOLE 20MG · 88%",
  "LINE 04 · CETIRIZINE 10MG · 61% REVIEW",
];

export function ScanPhone() {
  const [readoutIdx, setReadoutIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setReadoutIdx((prev) => (prev + 1) % READOUTS.length);
    }, 1400);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative mx-auto w-full max-w-[360px]">
      {/* Permitted 8% radial scanner glow behind phone */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-10 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(62,207,142,0.08) 0%, rgba(16,16,18,0) 70%)",
        }}
      />

      <div
        className="relative overflow-hidden rounded-l border border-line-strong bg-surface p-4"
        style={{ boxShadow: "0 24px 80px rgba(0, 0, 0, 0.55)" }}
      >
        {/* Top status bar */}
        <div className="mb-3 flex items-center justify-between border-b border-line pb-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent-dim px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-accent">
            <WifiOff className="h-3 w-3" strokeWidth={1.75} />
            OFFLINE · ON-DEVICE
          </span>
          <span className="font-mono text-[11px] tabular-nums text-ink-3">
            SCAN 001
          </span>
        </div>

        {/* Prescription viewfinder with animated scan line */}
        <div className="relative mb-3 overflow-hidden rounded-m border border-line bg-bg-deep p-3.5">
          <div className="scan-line" aria-hidden="true" />

          <div className="mb-2 flex items-center justify-between font-mono text-[10px] text-ink-3">
            <span>{SHOP_META.doctor}</span>
            <span>RX · 05 DEC</span>
          </div>

          <ul className="space-y-2 text-[13px]" aria-label="Scanned prescription lines">
            {INITIAL_RX_LINES.map((line) => {
              const isDup = line.status === "duplicate";
              const isLowConf = line.confidence < 75;
              return (
                <li
                  key={line.id}
                  className={`flex items-center justify-between rounded-s border px-2.5 py-1.5 ${
                    isDup
                      ? "border-danger/40 bg-danger/10"
                      : isLowConf
                      ? "border-warn/40 bg-warn/10"
                      : "border-line bg-surface"
                  }`}
                >
                  <div className="min-w-0 pr-2">
                    <div className="truncate font-medium text-ink">
                      {line.brand}
                    </div>
                    <div className="font-mono text-[11px] tabular-nums text-ink-2">
                      {line.dose} · {line.days}d
                    </div>
                  </div>
                  <div className="shrink-0 text-right font-mono text-[11px] tabular-nums">
                    {isDup ? (
                      <span className="inline-flex items-center gap-1 text-danger">
                        <ShieldAlert className="h-3 w-3" />
                        DUP
                      </span>
                    ) : isLowConf ? (
                      <span className="text-warn">{line.confidence}%</span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-accent">
                        <Check className="h-3 w-3" />
                        {line.confidence}%
                      </span>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Live mono readout synced with scan */}
        <div className="flex items-center justify-between rounded-s border border-line bg-surface-2 px-3 py-2 font-mono text-[11px] tabular-nums">
          <span className="text-accent">{READOUTS[readoutIdx]}</span>
          <span className="text-ink-3">0 KB SENT</span>
        </div>
      </div>
    </div>
  );
}
