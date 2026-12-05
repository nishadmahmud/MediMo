import React from "react";

export function StatsBand() {
  return (
    <section id="problem" className="border-b border-line py-[84px]">
      <div className="mx-auto max-w-[1240px] px-6">
        <div className="mb-9 flex items-start gap-5">
          <div className="sec-num-stroke shrink-0 font-display text-[clamp(52px,7vw,88px)] font-bold leading-[0.85]">
            01
          </div>
          <div>
            <span className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
              The problem / Bangladesh outpatient care
            </span>
            <h2 className="mt-1 mb-2.5 font-display text-[clamp(30px,4.2vw,52px)] font-bold leading-none tracking-[-0.03em] text-ink">
              Handwriting should not decide whether a medicine is safe.
            </h2>
            <p className="m-0 max-w-[62ch] leading-[1.6] text-ink-2">
              These are not design decorations. They are the sourced baseline
              MediMo is built against: illegible writing, missing strength, and
              interactions that slip through when a busy counter has seconds per
              patient.
            </p>
          </div>
        </div>

        {/* 4-column stats grid */}
        <div className="grid grid-cols-1 border border-line sm:grid-cols-2 lg:grid-cols-4">
          <div className="border-b border-line bg-surface px-[22px] py-[26px] sm:border-r lg:border-b-0">
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-3">
              Illegibility
            </span>
            <b className="mt-1 block font-display text-[clamp(38px,4.5vw,58px)] font-bold leading-none tracking-[-0.03em] tabular-nums">
              &gt;50<em className="not-italic text-accent">%</em>
            </b>
            <p className="mt-2.5 text-[14px] leading-[1.55] text-ink-2">
              of handwritten outpatient prescriptions were rated illegible in a
              900 prescription audit across five cities.
            </p>
          </div>

          <div className="border-b border-line bg-surface px-[22px] py-[26px] lg:border-r lg:border-b-0">
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-3">
              Missing strength
            </span>
            <b className="mt-1 block font-display text-[clamp(38px,4.5vw,58px)] font-bold leading-none tracking-[-0.03em] tabular-nums">
              43.8<em className="not-italic text-accent">%</em>
            </b>
            <p className="mt-2.5 text-[14px] leading-[1.55] text-ink-2">
              of prescriptions were missing dose strength, the field that
              separates a safe dose from a harmful one.
            </p>
          </div>

          <div className="border-b border-line bg-surface px-[22px] py-[26px] sm:border-r sm:border-b-0">
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-3">
              Interactions
            </span>
            <b className="mt-1 block font-display text-[clamp(38px,4.5vw,58px)] font-bold leading-none tracking-[-0.03em] tabular-nums">
              25.3<em className="not-italic text-accent">%</em>
            </b>
            <p className="mt-2.5 text-[14px] leading-[1.55] text-ink-2">
              contained at least one drug to drug interaction in a BRAC
              University study of prescription patterns.
            </p>
          </div>

          <div className="bg-surface px-[22px] py-[26px]">
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-3">
              Access point
            </span>
            <b className="mt-1 block font-display text-[clamp(38px,4.5vw,58px)] font-bold leading-none tracking-[-0.03em] tabular-nums">
              420<em className="not-italic text-accent">k+</em>
            </b>
            <p className="mt-2.5 text-[14px] leading-[1.55] text-ink-2">
              medicine outlets shape daily access when registered and informal
              shops are counted together.
            </p>
          </div>
        </div>

        {/* 3-column secondary stats row */}
        <div className="grid grid-cols-1 border border-t-0 border-line lg:grid-cols-3">
          <div className="border-b border-line px-[22px] py-5 lg:border-r lg:border-b-0">
            <b className="block font-display text-[26px] font-bold text-ink">
              ~120,000
            </b>
            <p className="mt-1.5 text-[13px] leading-[1.5] text-ink-2">
              registered pharmacies across Bangladesh, the formal counter MediMo
              for Pharmacy is designed for first.
            </p>
          </div>
          <div className="border-b border-line px-[22px] py-5 lg:border-r lg:border-b-0">
            <b className="block font-display text-[26px] font-bold text-ink">
              ~300,000
            </b>
            <p className="mt-1.5 text-[13px] leading-[1.5] text-ink-2">
              informal drug shops where advice is often the only guidance a
              patient receives.
            </p>
          </div>
          <div className="px-[22px] py-5">
            <b className="block font-display text-[26px] font-bold text-ink">
              ~$3.5B
            </b>
            <p className="mt-1.5 text-[13px] leading-[1.5] text-ink-2">
              domestic pharmaceutical market. Even a small reduction in
              dispensing error carries national scale.
            </p>
          </div>
        </div>

        <p className="mt-3 font-mono text-[10px] uppercase leading-[1.7] tracking-[0.06em] text-ink-3">
          Sources: multi-city outpatient prescription audit (n=900), BRAC
          University interaction study, DGDA and Bangladesh pharmaceutical
          industry counts for outlets and market size.
        </p>
      </div>
    </section>
  );
}
