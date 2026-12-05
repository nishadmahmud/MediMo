import React from "react";
import Link from "next/link";

export function Pricing() {
  return (
    <section id="pricing" className="border-b border-line py-[84px]">
      <div className="mx-auto max-w-[1240px] px-6">
        <div className="mb-9 flex items-start gap-5">
          <div className="sec-num-stroke shrink-0 font-display text-[clamp(52px,7vw,88px)] font-bold leading-[0.85]">
            05
          </div>
          <div>
            <span className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
              Business model / Simple by design
            </span>
            <h2 className="mt-1 mb-2.5 font-display text-[clamp(30px,4.2vw,52px)] font-bold leading-none tracking-[-0.03em] text-ink">
              Free where it saves health. Paid where it saves time and stock.
            </h2>
            <p className="m-0 max-w-[62ch] leading-[1.6] text-ink-2">
              Patients never pay to understand their own prescription.
              Pharmacies pay for a counter tool that cuts dispensing time and
              stock loss.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 border border-line md:grid-cols-2">
          <div className="bg-surface px-7 py-8">
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
              FOR PATIENTS
            </span>
            <h3 className="mt-2.5 mb-1.5 font-display text-[26px] font-semibold">
              Consumer App
            </h3>
            <div className="my-4 mb-1.5 font-display text-[56px] font-bold leading-none tracking-[-0.03em]">
              Free
            </div>
            <p className="text-[14px] leading-[1.65] text-ink-2">
              For now and for the core safety flow. No paywall in front of a
              warning.
            </p>
            <ul className="my-[18px] list-none p-0 text-[14px] text-ink-2">
              {[
                "Unlimited prescription scans",
                "Bangla and English explanations",
                "Reminders and doctor brief",
                "Fully offline core flow",
              ].map((item) => (
                <li
                  key={item}
                  className="flex gap-2.5 border-t border-dashed border-line py-2.5"
                >
                  <span className="font-mono text-accent">→</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <a
              href="#demo"
              className="inline-flex h-[44px] w-full items-center justify-center border border-line-strong text-[14px] font-semibold text-ink transition-colors hover:border-ink-2"
            >
              Try the demo flow
            </a>
          </div>

          <div className="border-t border-line bg-surface-2 px-7 py-8 md:border-t-0 md:border-l">
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
              FOR PHARMACIES · SUBSCRIPTION
            </span>
            <h3 className="mt-2.5 mb-1.5 font-display text-[26px] font-semibold">
              Pharmacy Counter
            </h3>
            <div className="my-4 mb-1.5 font-display text-[34px] font-bold leading-[1.15] tracking-[-0.03em]">
              Subscription
              <br />
              <span className="font-sans text-[16px] font-normal tracking-normal text-ink-2">
                Per-counter monthly plan
              </span>
            </div>
            <p className="text-[14px] leading-[1.65] text-ink-2">
              Built for independent retail pharmacies and counter teams.
              Contact us to onboard your pharmacy and configure your counter.
            </p>
            <ul className="my-[18px] list-none p-0 text-[14px] text-ink-2">
              {[
                "Scan to cart from live inventory",
                "Out of stock flags and alternatives workflow",
                "Low stock alerts and reorder list",
                "Daily sales and stock summary",
              ].map((item) => (
                <li
                  key={item}
                  className="flex gap-2.5 border-t border-dashed border-line py-2.5"
                >
                  <span className="font-mono text-accent">→</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/pharmacy"
              className="inline-flex h-[44px] w-full items-center justify-center bg-accent text-[14px] font-semibold text-[#0A120D] transition-colors hover:bg-[#5AE0A6]"
            >
              Open Pharmacy OS →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
