import React from "react";
import { MonoLabel } from "./MonoLabel";

interface SectionHeadProps {
  number: string;
  label: string;
  title: string;
  subtitle?: string;
  className?: string;
}

export function SectionHead({
  number,
  label,
  title,
  subtitle,
  className = "",
}: SectionHeadProps) {
  return (
    <div className={`relative mb-12 ${className}`}>
      <span
        aria-hidden="true"
        className="pointer-events-none select-none font-display text-[96px] font-bold leading-none tracking-[-0.04em] text-surface-3 md:text-[128px] block -mb-8 md:-mb-12"
      >
        {number}
      </span>
      <div className="relative z-10 space-y-3">
        <MonoLabel>{label}</MonoLabel>
        <h2 className="font-display text-[32px] font-semibold leading-[1.05] tracking-[-0.03em] text-ink md:text-[48px] md:leading-[1.02]">
          {title}
        </h2>
        {subtitle && (
          <p className="max-w-2xl text-[16px] leading-[1.6] text-ink-2 md:text-[18px]">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
