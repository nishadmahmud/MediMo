import React from "react";

interface MonoLabelProps {
  children: React.ReactNode;
  accent?: boolean;
  className?: string;
}

export function MonoLabel({ children, accent = false, className = "" }: MonoLabelProps) {
  return (
    <span
      className={`inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-ink-3 ${className}`}
    >
      <span
        aria-hidden="true"
        className={`inline-block h-1.5 w-1.5 shrink-0 ${
          accent ? "bg-accent" : "bg-ink-3"
        }`}
      />
      {children}
    </span>
  );
}
