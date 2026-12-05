import React from "react";
import Link from "next/link";

export function PharmacyFlow() {
  return (
    <section id="pharmacy" className="border-b border-line py-[84px]">
      <div className="mx-auto max-w-[1240px] px-6">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
          <div className="flex items-start gap-5">
            <div className="sec-num-stroke shrink-0 font-display text-[clamp(52px,7vw,88px)] font-bold leading-[0.85]">
              04
            </div>
            <div>
              <span className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                For pharmacies / Paid counter product
              </span>
              <h2 className="mt-1 mb-2.5 font-display text-[clamp(30px,4.2vw,52px)] font-bold leading-none tracking-[-0.03em] text-ink">
                The scan that builds the cart from real stock.
              </h2>
              <p className="m-0 max-w-[62ch] leading-[1.6] text-ink-2">
                Consumer use is free. Pharmacies pay for time saved at the
                counter and fewer stock surprises: scan, verify, and sell only
                what is on the shelf, with alerts before a fast moving medicine
                runs out.
              </p>
            </div>
          </div>

          <Link
            href="/pharmacy"
            className="inline-flex h-[44px] shrink-0 items-center justify-center bg-accent px-5 text-[14px] font-semibold text-[#0A120D] transition-colors hover:bg-[#5AE0A6]"
          >
            Open Pharmacy OS →
          </Link>
        </div>

        {/* 4-step flow */}
        <div className="mb-5 grid grid-cols-1 border border-line sm:grid-cols-2 lg:grid-cols-4">
          <div className="border-b border-line bg-surface p-5 sm:border-r lg:border-b-0">
            <b className="font-mono text-[11px] tracking-[0.12em] text-accent">
              STEP 01
            </b>
            <h3 className="mt-2.5 mb-2 font-display text-[18px] font-semibold">
              Scan at counter
            </h3>
            <p className="m-0 text-[13px] leading-[1.6] text-ink-2">
              Staff scan the paper prescription once. Lines are detected in
              seconds, even on a low end Android phone.
            </p>
          </div>

          <div className="border-b border-line bg-surface p-5 lg:border-r lg:border-b-0">
            <b className="font-mono text-[11px] tracking-[0.12em] text-accent">
              STEP 02
            </b>
            <h3 className="mt-2.5 mb-2 font-display text-[18px] font-semibold">
              Cart from live stock
            </h3>
            <p className="m-0 text-[13px] leading-[1.6] text-ink-2">
              Each line is matched to inventory by generic and strength. In
              stock items are added to the cart automatically.
            </p>
          </div>

          <div className="border-b border-line bg-surface p-5 sm:border-r sm:border-b-0">
            <b className="font-mono text-[11px] tracking-[0.12em] text-accent">
              STEP 03
            </b>
            <h3 className="mt-2.5 mb-2 font-display text-[18px] font-semibold">
              Flag what is missing
            </h3>
            <p className="m-0 text-[13px] leading-[1.6] text-ink-2">
              Out of stock lines are never silently swapped. The counter sees
              the flag and can offer a pharmacist approved alternative.
            </p>
          </div>

          <div className="bg-surface p-5">
            <b className="font-mono text-[11px] tracking-[0.12em] text-accent">
              STEP 04
            </b>
            <h3 className="mt-2.5 mb-2 font-display text-[18px] font-semibold">
              Alert before it hurts
            </h3>
            <p className="m-0 text-[13px] leading-[1.6] text-ink-2">
              Low stock thresholds trigger reorder alerts, daily summaries and a
              clear out of stock log for the owner.
            </p>
          </div>
        </div>

        {/* Counter Dashboard preview */}
        <div className="border border-line-strong bg-surface">
          <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-line px-[18px] py-3.5">
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-2">
              PHARMACY / <b className="font-medium text-ink">COUNTER DASHBOARD</b> / DEMO DATA
            </span>
            <span className="inline-flex items-center gap-1.5 border border-line-strong px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-ink">
              <i className="block h-[7px] w-[7px] rounded-full bg-accent" />
              Inventory synced locally
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-warn">
              2 ALERTS NEED ACTION
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-[14px]">
                <thead>
                  <tr>
                    <th className="border-b border-line px-4 py-3 text-left font-mono text-[10px] uppercase tracking-[0.1em] text-ink-2">
                      Medicine
                    </th>
                    <th className="border-b border-line px-4 py-3 text-left font-mono text-[10px] uppercase tracking-[0.1em] text-ink-2">
                      Stock
                    </th>
                    <th className="border-b border-line px-4 py-3 text-left font-mono text-[10px] uppercase tracking-[0.1em] text-ink-2">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border-b border-line px-4 py-[13px]">
                      <b>Napa 500 mg</b>
                      <br />
                      <span className="text-[12px] text-ink-2">
                        Paracetamol · Tablet
                      </span>
                    </td>
                    <td className="border-b border-line px-4 py-[13px] font-mono tabular-nums">
                      <span className="mr-2 inline-block h-[6px] w-[90px] bg-line align-middle">
                        <i className="block h-full w-[78%] bg-accent" />
                      </span>
                      240
                    </td>
                    <td className="border-b border-line px-4 py-[13px]">
                      <span className="border border-accent-dim bg-accent-dim px-[7px] py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-accent">
                        In stock
                      </span>
                    </td>
                  </tr>

                  <tr>
                    <td className="border-b border-line px-4 py-[13px]">
                      <b>Ace 500 mg</b>
                      <br />
                      <span className="text-[12px] text-ink-2">
                        Paracetamol · Tablet · Same generic as Napa
                      </span>
                    </td>
                    <td className="border-b border-line px-4 py-[13px] font-mono tabular-nums">
                      <span className="mr-2 inline-block h-[6px] w-[90px] bg-line align-middle">
                        <i className="block h-full w-[4%] bg-danger" />
                      </span>
                      0
                    </td>
                    <td className="border-b border-line px-4 py-[13px]">
                      <span className="border border-line-strong px-[7px] py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-danger">
                        Duplicate · held
                      </span>
                    </td>
                  </tr>

                  <tr>
                    <td className="border-b border-line px-4 py-[13px]">
                      <b>Omeprazole 20 mg (Seclo)</b>
                      <br />
                      <span className="text-[12px] text-ink-2">Capsule</span>
                    </td>
                    <td className="border-b border-line px-4 py-[13px] font-mono tabular-nums">
                      <span className="mr-2 inline-block h-[6px] w-[90px] bg-line align-middle">
                        <i className="block h-full w-[16%] bg-warn" />
                      </span>
                      6
                    </td>
                    <td className="border-b border-line px-4 py-[13px]">
                      <span className="border border-line-strong px-[7px] py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-warn">
                        Low stock
                      </span>
                    </td>
                  </tr>

                  <tr>
                    <td className="px-4 py-[13px]">
                      <b>Cetirizine 10 mg (Cetriz)</b>
                      <br />
                      <span className="text-[12px] text-ink-2">
                        Tablet · Swap from Alatrol
                      </span>
                    </td>
                    <td className="px-4 py-[13px] font-mono tabular-nums">
                      <span className="mr-2 inline-block h-[6px] w-[90px] bg-line align-middle">
                        <i className="block h-full w-[64%] bg-accent" />
                      </span>
                      86
                    </td>
                    <td className="px-4 py-[13px]">
                      <span className="border border-accent-dim bg-accent-dim px-[7px] py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-accent">
                        Swap ready
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <aside className="border-t border-line bg-surface-2 p-[18px] lg:border-t-0 lg:border-l">
              <h4 className="mb-3 font-display text-[18px] font-semibold">
                Auto built cart · INV-0247
              </h4>
              <div className="flex justify-between border-b border-dashed border-line py-2.5 text-[14px]">
                <span className="text-ink-2">Napa 500 mg × 10</span>
                <b>৳12</b>
              </div>
              <div className="flex justify-between border-b border-dashed border-line py-2.5 text-[14px]">
                <span className="text-ink-2">Seclo 20 mg × 14</span>
                <b>৳70</b>
              </div>
              <div className="flex justify-between border-b border-dashed border-line py-2.5 text-[14px]">
                <span className="text-ink-2">Cetriz 10 mg × 10 (Swap)</span>
                <b>৳15</b>
              </div>
              <div className="flex justify-between border-b border-dashed border-line py-2.5 text-[14px]">
                <span className="text-ink-2">Ace 500 mg × 10</span>
                <b className="text-danger">Held: duplicate</b>
              </div>
              <div className="flex justify-between pt-3.5 font-bold">
                <span>Total (3 lines)</span>
                <span className="font-mono text-accent">৳97</span>
              </div>

              <div className="mt-4 border border-[#4A3410] bg-[#221A0B] p-3 text-[13px] leading-[1.6]">
                <b className="mb-1 block font-mono text-[11px] uppercase tracking-[0.1em] text-warn">
                  Low stock alert
                </b>
                Omeprazole 20 mg runs out tomorrow at today&apos;s demand.
                Suggested PO-0118 ready in Pharmacy OS.
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
