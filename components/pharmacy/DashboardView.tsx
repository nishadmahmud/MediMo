"use client";

import React from "react";
import { usePharmacyStore } from "./PharmacyContext";

export function DashboardView() {
  const { kpis, sevenDayBars, topSellers, recentScans } = usePharmacyStore();

  const maxBar = Math.max(...sevenDayBars.map((b) => b.amount), 1);
  const weekTotal = sevenDayBars.reduce((s, b) => s + b.amount, 0);

  return (
    <div className="space-y-5">
      {/* 4 KPI cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-l border border-line bg-surface p-5">
          <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-3">
            SALES TODAY
          </div>
          <div className="mt-2 font-mono text-[32px] font-medium tabular-nums text-ink">
            ৳{kpis.salesToday.toLocaleString()}
          </div>
          <div className="mt-1 font-mono text-[11px] text-accent">
            ▲ 9% vs last Friday
          </div>
        </div>

        <div className="rounded-l border border-line bg-surface p-5">
          <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-3">
            PRESCRIPTIONS SCANNED
          </div>
          <div className="mt-2 font-mono text-[32px] font-medium tabular-nums text-ink">
            {kpis.scansToday}
          </div>
          <div className="mt-1 font-mono text-[11px] text-accent">
            ▲ 12 vs yesterday
          </div>
        </div>

        <div className="rounded-l border border-line bg-surface p-5">
          <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-3">
            SALES SAVED BY SWAPS
          </div>
          <div className="mt-2 font-mono text-[32px] font-medium tabular-nums text-ink">
            ৳{kpis.savedBySwaps.toLocaleString()}
          </div>
          <div className="mt-1 text-[12px] text-ink-2">
            {kpis.swapCountToday} same-generic swaps today
          </div>
        </div>

        <div className="rounded-l border border-line bg-surface p-5">
          <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-3">
            OPEN ALERTS
          </div>
          <div className="mt-2 font-mono text-[32px] font-medium tabular-nums text-warn">
            {kpis.openAlerts}
          </div>
          <div className="mt-1 text-[12px] text-ink-2">
            1 low stock · 1 out of stock
          </div>
        </div>
      </div>

      {/* 7-day bar chart + Top sellers */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="rounded-l border border-line bg-surface p-5 lg:col-span-8">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="font-display text-[16px] font-semibold text-ink">
              Sales · last 7 days
            </h2>
            <span className="font-mono text-[11px] tabular-nums text-ink-3">
              TOTAL ৳{weekTotal.toLocaleString()}
            </span>
          </div>

          <div className="grid h-44 grid-cols-7 items-end gap-3 pt-4">
            {sevenDayBars.map((bar) => {
              const heightPct = Math.max(18, Math.round((bar.amount / maxBar) * 100));
              return (
                <div
                  key={bar.day}
                  className="flex h-full flex-col items-center justify-end gap-2"
                >
                  <div
                    className={`w-full rounded-s transition-all duration-300 ${
                      bar.isToday ? "bg-accent" : "bg-surface-3 hover:bg-ink-3/40"
                    }`}
                    style={{ height: `${heightPct}%` }}
                    title={`${bar.day}: ৳${bar.amount.toLocaleString()}`}
                  />
                  <span
                    className={`font-mono text-[10px] ${
                      bar.isToday ? "text-accent" : "text-ink-3"
                    }`}
                  >
                    {bar.day}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-l border border-line bg-surface p-5 lg:col-span-4">
          <h2 className="mb-4 font-display text-[16px] font-semibold text-ink">
            Top sellers today
          </h2>
          <ul className="divide-y divide-line text-[13px]">
            {topSellers.map((item) => (
              <li
                key={item.name}
                className="flex items-center justify-between py-2.5"
              >
                <span className="text-ink-2">
                  <span className="mr-2 font-mono text-ink-3">{item.rank} ·</span>
                  <span className="text-ink">{item.name}</span>
                </span>
                <span className="font-mono tabular-nums text-ink">
                  ৳{item.amount.toLocaleString()}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Recent prescription scans */}
      <div className="overflow-x-auto rounded-l border border-line bg-surface p-5">
        <h2 className="mb-4 font-display text-[16px] font-semibold text-ink">
          Recent prescription scans
        </h2>
        <table className="w-full border-collapse text-left text-[13px]">
          <thead>
            <tr className="border-b border-line font-mono text-[10px] uppercase tracking-[0.08em] text-ink-3">
              <th className="py-2 pr-4 font-medium">TIME</th>
              <th className="py-2 pr-4 font-medium">INVOICE</th>
              <th className="py-2 pr-4 font-medium">LINES</th>
              <th className="py-2 pr-4 font-medium">FLAGS</th>
              <th className="py-2 pr-4 font-medium">TOTAL</th>
              <th className="py-2 text-right font-medium">PAYMENT</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {recentScans.map((row) => (
              <tr key={row.invoice}>
                <td className="py-3 pr-4 font-mono tabular-nums text-ink-2">
                  {row.time}
                </td>
                <td className="py-3 pr-4 font-mono font-medium text-ink">
                  {row.invoice}
                </td>
                <td className="py-3 pr-4 text-ink-2">{row.lines} lines</td>
                <td className="py-3 pr-4">
                  <div className="flex flex-wrap gap-1.5">
                    {row.flags.map((flag) => {
                      const cls =
                        flag === "Duplicate"
                          ? "border-danger/30 bg-danger/10 text-danger"
                          : flag === "Clean"
                          ? "border-accent/30 bg-accent-dim text-accent"
                          : "border-warn/30 bg-warn/10 text-warn";
                      return (
                        <span
                          key={flag}
                          className={`inline-block rounded-s border px-2 py-0.5 font-mono text-[11px] ${cls}`}
                        >
                          {flag}
                        </span>
                      );
                    })}
                  </div>
                </td>
                <td className="py-3 pr-4 font-mono tabular-nums text-ink">
                  ৳{row.total}
                </td>
                <td className="py-3 text-right text-ink-2">{row.payment}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
