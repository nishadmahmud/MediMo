import React from "react";

export function PatientFlow() {
  return (
    <section id="patients" className="border-b border-line py-[84px]">
      <div className="mx-auto max-w-[1240px] px-6">
        <div className="mb-9 flex items-start gap-5">
          <div className="sec-num-stroke shrink-0 font-display text-[clamp(52px,7vw,88px)] font-bold leading-[0.85]">
            02
          </div>
          <div>
            <span className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
              For patients / Free consumer app
            </span>
            <h2 className="mt-1 mb-2.5 font-display text-[clamp(30px,4.2vw,52px)] font-bold leading-none tracking-[-0.03em] text-ink">
              Scan. Verify. Understand. In that order, every time.
            </h2>
            <p className="m-0 max-w-[62ch] leading-[1.6] text-ink-2">
              No step is skipped for speed. MediMo reads the prescription,
              checks it against a local medicine database and safety rules, then
              waits for confirmation before it explains anything.
            </p>
          </div>
        </div>

        {/* 3-column steps */}
        <div className="grid grid-cols-1 border border-line lg:grid-cols-3">
          <article className="border-b border-line bg-surface px-6 py-7 lg:border-r lg:border-b-0">
            <div className="mb-[18px] flex items-center justify-between">
              <span className="font-display text-[42px] font-bold leading-none">
                01
              </span>
              <span className="border border-accent-dim bg-accent-dim px-[7px] py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-accent">
                On device
              </span>
            </div>
            <h3 className="mb-2.5 font-display text-[22px] font-semibold tracking-[-0.02em] text-ink">
              Scan the paper
            </h3>
            <p className="text-[14px] leading-[1.65] text-ink-2">
              Point the camera at any handwritten prescription. Detection and
              reading run on the phone. The photo never needs to leave the
              device to work.
            </p>
            <ul className="mt-4 list-none p-0">
              <li className="flex justify-between gap-2.5 border-t border-dashed border-line py-2 text-[13px]">
                <span>Works without internet</span>
                <span className="font-mono text-[11px] text-ink-2">OFFLINE</span>
              </li>
              <li className="flex justify-between gap-2.5 border-t border-dashed border-line py-2 text-[13px]">
                <span>Low light guidance</span>
                <span className="font-mono text-[11px] text-ink-2">AUTO</span>
              </li>
              <li className="flex justify-between gap-2.5 border-t border-dashed border-line py-2 text-[13px]">
                <span>Retake if blurred</span>
                <span className="font-mono text-[11px] text-ink-2">CHECK</span>
              </li>
            </ul>
          </article>

          <article className="border-b border-line bg-surface px-6 py-7 lg:border-r lg:border-b-0">
            <div className="mb-[18px] flex items-center justify-between">
              <span className="font-display text-[42px] font-bold leading-none">
                02
              </span>
              <span className="border border-line-strong px-[7px] py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-warn">
                Safety gate
              </span>
            </div>
            <h3 className="mb-2.5 font-display text-[22px] font-semibold tracking-[-0.02em] text-ink">
              Verify every line
            </h3>
            <p className="text-[14px] leading-[1.65] text-ink-2">
              Each medicine is matched to its generic, strength and form.
              Duplicate generics, missing strength and known interactions are
              flagged in plain language.
            </p>
            <ul className="mt-4 list-none p-0">
              <li className="flex justify-between gap-2.5 border-t border-dashed border-line py-2 text-[13px]">
                <span>Napa 500 mg</span>
                <span className="font-mono text-[11px] text-ink-2">
                  PARACETAMOL
                </span>
              </li>
              <li className="flex justify-between gap-2.5 border-t border-dashed border-line py-2 text-[13px]">
                <span>Ace 500 mg</span>
                <span className="font-mono text-[11px] text-warn">
                  PARACETAMOL ⚠
                </span>
              </li>
              <li className="flex justify-between gap-2.5 border-t border-dashed border-line py-2 text-[13px]">
                <span>Omeprazole 20 mg</span>
                <span className="font-mono text-[11px] text-ink-2">
                  PPI · CLEAR
                </span>
              </li>
            </ul>
          </article>

          <article className="bg-surface px-6 py-7">
            <div className="mb-[18px] flex items-center justify-between">
              <span className="font-display text-[42px] font-bold leading-none">
                03
              </span>
              <span className="border border-accent-dim bg-accent-dim px-[7px] py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-accent">
                EN + বাংলা
              </span>
            </div>
            <h3 className="mb-2.5 font-display text-[22px] font-semibold tracking-[-0.02em] text-ink">
              Understand the plan
            </h3>
            <p className="text-[14px] leading-[1.65] text-ink-2">
              A clear schedule in English and Bangla: what to take, when, with
              food or without, and for how long. Reminders and check ins keep
              the course on track.
            </p>
            <ul className="mt-4 list-none p-0">
              <li className="flex justify-between gap-2.5 border-t border-dashed border-line py-2 text-[13px]">
                <span>Morning / Night plan</span>
                <span className="font-mono text-[11px] text-ink-2">DAILY</span>
              </li>
              <li
                lang="bn"
                className="flex justify-between gap-2.5 border-t border-dashed border-line py-2 font-bn text-[13px]"
              >
                <span>সকালে খাবারের আগে ১টি</span>
                <span className="font-mono text-[11px] text-ink-2">BN</span>
              </li>
              <li className="flex justify-between gap-2.5 border-t border-dashed border-line py-2 text-[13px]">
                <span>Doctor brief export</span>
                <span className="font-mono text-[11px] text-ink-2">
                  PDF / TEXT
                </span>
              </li>
            </ul>
          </article>
        </div>

        {/* 3-column verification strip */}
        <div className="mt-5 grid grid-cols-1 border border-line lg:grid-cols-3">
          <div className="border-b border-line px-5 py-[18px] text-[14px] leading-[1.55] lg:border-r lg:border-b-0">
            <b className="mb-2 block font-mono text-[11px] uppercase tracking-[0.1em] text-warn">
              ⚠ Duplicate generic found
            </b>
            <p className="m-0 text-ink-2">
              Napa and Ace are both paracetamol 500 mg. Taking both as written
              would double the dose. MediMo flags it and asks for pharmacist or
              doctor confirmation.
            </p>
          </div>
          <div className="border-b border-line px-5 py-[18px] text-[14px] leading-[1.55] lg:border-r lg:border-b-0">
            <b className="mb-2 block font-mono text-[11px] uppercase tracking-[0.1em] text-accent">
              ✓ Interaction check clear
            </b>
            <p className="m-0 text-ink-2">
              Omeprazole and cetirizine show no known major interaction in the
              local rules set used for this demo.
            </p>
          </div>
          <div className="px-5 py-[18px] text-[14px] leading-[1.55]">
            <b className="mb-2 block font-mono text-[11px] uppercase tracking-[0.1em] text-accent">
              ✓ Dosage rendered, not guessed
            </b>
            <p className="m-0 text-ink-2">
              Frequency and duration come only from the confirmed structured
              fields. Unclear handwriting stays marked unclear.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
