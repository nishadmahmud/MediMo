"use client";

import React from "react";
import { SHOP_META } from "@/data/demo";
import { usePharmacyStore } from "./PharmacyContext";

export function PrescriptionsView() {
  const { recentScans, setActiveView } = usePharmacyStore();
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-[14px] text-ink-2">
          On-device prescription scan log for {SHOP_META.name}.
        </p>
        <button
          type="button"
          onClick={() => setActiveView("pos")}
          className="rounded-m bg-accent px-3.5 py-2 text-[13px] font-medium text-bg"
        >
          New counter scan
        </button>
      </div>

      <div className="overflow-x-auto rounded-l border border-line bg-surface p-5">
        <table className="w-full border-collapse text-left text-[13px]">
          <thead>
            <tr className="border-b border-line font-mono text-[10px] uppercase tracking-[0.08em] text-ink-3">
              <th className="py-2 pr-4 font-medium">TIME</th>
              <th className="py-2 pr-4 font-medium">INVOICE</th>
              <th className="py-2 pr-4 font-medium">LINES</th>
              <th className="py-2 pr-4 font-medium">TOTAL</th>
              <th className="py-2 text-right font-medium">PAYMENT</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {recentScans.map((r) => (
              <tr key={r.invoice}>
                <td className="py-3 pr-4 font-mono text-ink-2">{r.time}</td>
                <td className="py-3 pr-4 font-mono text-ink">{r.invoice}</td>
                <td className="py-3 pr-4 text-ink-2">{r.lines} lines</td>
                <td className="py-3 pr-4 font-mono text-ink">৳{r.total}</td>
                <td className="py-3 text-right text-ink-2">{r.payment}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function SuppliersView() {
  const depots = [
    { name: "Renata Pharmaceuticals Depot", area: "Zindabazar, Sylhet", lead: "Same-day", status: "Active PO-0118" },
    { name: "Square Pharmaceuticals", area: "Mendibag, Sylhet", lead: "24h", status: "Active" },
    { name: "Beximco Pharma", area: "Kumarpara, Sylhet", lead: "24h", status: "Active" },
    { name: "Incepta Pharmaceuticals", area: "Subhanighat, Sylhet", lead: "48h", status: "Active" },
  ];
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {depots.map((d) => (
        <div key={d.name} className="rounded-l border border-line bg-surface p-5">
          <div className="font-medium text-ink">{d.name}</div>
          <div className="mt-1 text-[13px] text-ink-2">{d.area}</div>
          <div className="mt-3 flex items-center justify-between border-t border-line pt-3 font-mono text-[11px] text-ink-3">
            <span>LEAD TIME: {d.lead}</span>
            <span className="text-accent">{d.status}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

export function ReportsView() {
  const { kpis } = usePharmacyStore();
  return (
    <div className="rounded-l border border-line bg-surface p-6 space-y-4">
      <h2 className="font-display text-[18px] font-semibold text-ink">
        Daily Dispensing &amp; Safety Summary
      </h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 border-t border-line pt-4">
        <div>
          <div className="font-mono text-[11px] uppercase text-ink-3">TOTAL SALES TODAY</div>
          <div className="mt-1 font-mono text-[24px] text-ink">৳{kpis.salesToday.toLocaleString()}</div>
        </div>
        <div>
          <div className="font-mono text-[11px] uppercase text-ink-3">SAVED BY GENERIC SWAPS</div>
          <div className="mt-1 font-mono text-[24px] text-accent">৳{kpis.savedBySwaps.toLocaleString()}</div>
        </div>
        <div>
          <div className="font-mono text-[11px] uppercase text-ink-3">DUPLICATES BLOCKED</div>
          <div className="mt-1 font-mono text-[24px] text-danger">4</div>
        </div>
      </div>
    </div>
  );
}

export function SettingsView() {
  return (
    <div className="max-w-xl rounded-l border border-line bg-surface p-6 space-y-4">
      <div className="font-mono text-[11px] uppercase tracking-[0.06em] text-accent">
        {SHOP_META.plan}
      </div>
      <h2 className="font-display text-[18px] font-semibold text-ink">
        {SHOP_META.name} · {SHOP_META.location}
      </h2>
      <p className="text-[14px] text-ink-2">
        {SHOP_META.planNote} Counter 1 runs offline-first with automatic sync when connected.
      </p>
      <div className="border-t border-line pt-4 font-mono text-[12px] text-ink-3">
        CASHIER: {SHOP_META.cashier} · REGISTRY: v2026.11 (DGDA)
      </div>
    </div>
  );
}
