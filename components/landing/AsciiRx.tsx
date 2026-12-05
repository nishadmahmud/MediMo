import React from "react";
import { ASCII_RX_LINES } from "@/data/ascii";

export function AsciiRx() {
  return (
    <div
      aria-hidden="true"
      className="select-none rounded-l border border-line bg-bg-deep p-4 font-mono text-[11px] leading-[1.6] tracking-[0.01em] overflow-hidden"
    >
      <pre className="whitespace-pre">
        {ASCII_RX_LINES.map((line, i) => {
          const color =
            line.tone === "accent"
              ? "text-accent"
              : line.tone === "danger"
              ? "text-danger"
              : line.tone === "warn"
              ? "text-warn"
              : line.tone === "normal"
              ? "text-ink"
              : "text-ink-3";
          return (
            <span key={i} className={`block ${color}`}>
              {line.text}
            </span>
          );
        })}
      </pre>
    </div>
  );
}
