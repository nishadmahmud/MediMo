import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHead } from "@/components/ui/SectionHead";
import {
  INITIAL_ALERTS,
  INITIAL_INVENTORY,
  INITIAL_KPIS,
} from "@/data/demo";

export function DashboardPreview() {
  const stockExcerpt = INITIAL_INVENTORY.slice(0, 6);

  return (
    <section className="mx-auto max-w-[1200px] px-6 py-20 md:px-12 md:py-28">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <SectionHead
          number="04"
          label="DEMO DATA — STATIC PREVIEW"
          title="Live stock, demand alerts, and swap revenue."
          subtitle="Every sale at the counter updates batch inventory, triggers demand-driven reorders, and logs revenue saved from out-of-stock swaps."
          className="mb-8"
        />
        <Link
          href="/pharmacy?view=dashboard"
          className="mb-8 inline-flex h-11 shrink-0 items-center gap-2 rounded-m border border-line-strong bg-surface px-4 font-mono text-[12px] uppercase tracking-[0.06em] text-accent transition-colors hover:border-accent"
        >
          <span>Launch full OS</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="rounded-l border border-line-strong bg-bg-deep p-5 md:p-6">
        {/* Today strip */}
        <div className="grid grid-cols-2 gap-4 border-b border-line pb-5 md:grid-cols-4">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-3">
              SALES TODAY · DEMO
            </div>
            <div className="mt-1 font-mono text-[26px] font-medium tabular-nums text-ink">
              ৳{INITIAL_KPIS.salesToday.toLocaleString()}
            </div>
          </div>
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-3">
              SCANS VERIFIED · DEMO
            </div>
            <div className="mt-1 font-mono text-[26px] font-medium tabular-nums text-ink">
              {INITIAL_KPIS.scansToday}
            </div>
          </div>
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-3">
              SAVED BY SWAPS · DEMO
            </div>
            <div className="mt-1 font-mono text-[26px] font-medium tabular-nums text-accent">
              ৳{INITIAL_KPIS.savedBySwaps}
            </div>
          </div>
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-3">
              OPEN ALERTS · DEMO
            </div>
            <div className="mt-1 font-mono text-[26px] font-medium tabular-nums text-warn">
              {INITIAL_KPIS.openAlerts}
            </div>
          </div>
        </div>

        {/* Stock table + Alerts column */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="overflow-x-auto lg:col-span-7">
            <div className="mb-3 flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-3">
                BATCH STOCK REGISTER (EXCERPT)
              </span>
              <span className="font-mono text-[11px] text-ink-3">
                1,284 SKUS · ৳4,12,300
              </span>
            </div>
            <table className="w-full border-collapse text-left text-[13px]">
              <thead>
                <tr className="border-b border-line font-mono text-[11px] uppercase tracking-[0.06em] text-ink-3">
                  <th className="py-2 pr-3 font-medium">Medicine</th>
                  <th className="py-2 pr-3 font-medium">Batch</th>
                  <th className="py-2 pr-3 text-right font-medium">Qty</th>
                  <th className="py-2 text-right font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {stockExcerpt.map((row) => {
                  const tone =
                    row.status === "In stock"
                      ? "text-accent border-accent/30 bg-accent-dim"
                      : row.status === "Out of stock"
                      ? "text-danger border-danger/30 bg-danger/10"
                      : "text-warn border-warn/30 bg-warn/10";
                  return (
                    <tr key={row.id}>
                      <td className="py-2.5 pr-3">
                        <div className="font-medium text-ink">{row.medicine}</div>
                        <div className="text-[12px] text-ink-3">{row.generic}</div>
                      </td>
                      <td className="py-2.5 pr-3 font-mono text-[12px] text-ink-2">
                        {row.batch} · {row.expiry}
                      </td>
                      <td className="py-2.5 pr-3 text-right font-mono tabular-nums text-ink">
                        {row.stock}
                      </td>
                      <td className="py-2.5 text-right">
                        <span
                          className={`inline-block rounded-s border px-2 py-0.5 font-mono text-[11px] ${tone}`}
                        >
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="space-y-3 lg:col-span-5">
            <div className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-3">
              DEMAND &amp; EXPIRY ALERTS
            </div>
            {INITIAL_ALERTS.slice(0, 3).map((a) => {
              const border =
                a.severity === "danger"
                  ? "border-l-danger"
                  : a.severity === "warn"
                  ? "border-l-warn"
                  : "border-l-accent";
              return (
                <div
                  key={a.id}
                  className={`rounded-m border border-line border-l-2 ${border} bg-surface p-3.5`}
                >
                  <div className="flex items-center justify-between font-mono text-[10px] text-ink-3">
                    <span>{a.timeAgo}</span>
                    <span>SYLHET COUNTER 1</span>
                  </div>
                  <div className="mt-1 text-[14px] font-medium text-ink">
                    {a.title}
                  </div>
                  <p className="mt-1 text-[12px] leading-[1.5] text-ink-2">
                    {a.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
