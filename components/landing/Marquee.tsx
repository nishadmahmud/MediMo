import React from "react";

const TEXT =
  "Offline First ✦ Bangla + English ✦ No Cloud Upload ✦ Verified Medicines ✦ Pharmacy Stock Aware ✦ Free for Patients ✦ SDG 3.8 ✦\u00a0";

export function Marquee() {
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-y border-line bg-accent py-[11px] text-[#0A120D]"
    >
      <div className="marquee-track font-mono text-[12px] font-bold uppercase tracking-[0.14em] whitespace-nowrap">
        <span className="px-[18px]">{TEXT}</span>
        <span className="px-[18px]">{TEXT}</span>
        <span className="px-[18px]">{TEXT}</span>
        <span className="px-[18px]">{TEXT}</span>
      </div>
    </div>
  );
}
