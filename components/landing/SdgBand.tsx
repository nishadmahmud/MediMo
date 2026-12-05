import React from "react";

export function SdgBand() {
  return (
    <div id="sdg" className="border-b border-line bg-accent py-16 text-[#0A120D]">
      <div className="mx-auto max-w-[1240px] px-6">
        <span className="inline-block -rotate-3 border-2 border-[#0A120D] bg-[#0A120D] px-3.5 py-2.5 font-mono text-[12px] font-bold uppercase tracking-[0.12em] text-accent shadow-[5px_5px_0_rgba(10,18,13,0.9)]">
          ★ UN SDG 3.8 / ACCESS TO SAFE MEDICINES
        </span>

        <h2 className="mt-3 mb-3.5 max-w-[800px] font-display text-[clamp(34px,5vw,64px)] font-bold leading-[0.95] tracking-[-0.03em]">
          Good health is not a premium feature.
        </h2>

        <p className="max-w-[62ch] leading-[1.65] text-[#173325]">
          SDG Target 3.8 calls for access to safe, effective, quality and
          affordable essential medicines for all. MediMo maps directly to that
          target: safer use of medicines already prescribed, at the counter
          where most Bangladeshis actually get them.
        </p>

        <div className="mt-[30px] grid grid-cols-1 border-2 border-[#0A120D] md:grid-cols-3">
          <div className="border-b-2 border-[#0A120D] p-5 md:border-r-2 md:border-b-0">
            <b className="block font-display text-[22px] font-bold">
              Verification rate
            </b>
            <p className="mt-1.5 mb-0 text-[13px] leading-[1.55] text-[#173325]">
              Share of scanned prescriptions that complete all three safety
              checks before explanation.
            </p>
          </div>
          <div className="border-b-2 border-[#0A120D] p-5 md:border-r-2 md:border-b-0">
            <b className="block font-display text-[22px] font-bold">
              Flag resolution
            </b>
            <p className="mt-1.5 mb-0 text-[13px] leading-[1.55] text-[#173325]">
              Share of duplicate and interaction flags resolved by a pharmacist
              or doctor, not ignored.
            </p>
          </div>
          <div className="p-5">
            <b className="block font-display text-[22px] font-bold">
              Counter time saved
            </b>
            <p className="mt-1.5 mb-0 text-[13px] leading-[1.55] text-[#173325]">
              Median seconds from scan to ready cart versus manual entry,
              measured per counter workflow.
            </p>
          </div>
        </div>

        <p className="mt-[18px] font-mono text-[11px] uppercase tracking-[0.12em] text-[#0A120D]">
          UN SUSTAINABLE DEVELOPMENT GOAL 3 · TARGET 3.8
        </p>
      </div>
    </div>
  );
}
