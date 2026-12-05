"use client";

import React, { useState } from "react";
import { AlertTriangle, Check, XCircle } from "lucide-react";
import { usePharmacyStore } from "./PharmacyContext";

export function AlertsView() {
  const {
    alerts,
    dismissAlert,
    actionAlert,
    poLines,
    updatePoQty,
    poSent,
    sendPurchaseOrder,
  } = usePharmacyStore();

  const [editingPo, setEditingPo] = useState(false);

  const visibleAlerts = alerts.filter((a) => !a.dismissed);
  const poTotal = poLines.reduce((sum, l) => sum + l.qty * l.unitCost, 0);

  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
      {/* Left 7 cols: Alert feed */}
      <div className="space-y-4 xl:col-span-7">
        {visibleAlerts.length === 0 ? (
          <div className="rounded-l border border-line bg-surface p-8 text-center text-[14px] text-ink-2">
            All alerts resolved for Counter 1.
          </div>
        ) : (
          visibleAlerts.map((alert) => {
            const border =
              alert.severity === "danger"
                ? "border-danger/35"
                : alert.severity === "warn"
                ? "border-warn/35"
                : "border-accent/35";

            const icon =
              alert.severity === "danger" ? (
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-danger/15 text-danger">
                  <XCircle className="h-4 w-4" />
                </div>
              ) : alert.severity === "warn" ? (
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-warn/15 text-warn">
                  <AlertTriangle className="h-4 w-4" />
                </div>
              ) : (
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent-dim text-accent">
                  <Check className="h-4 w-4" />
                </div>
              );

            return (
              <div
                key={alert.id}
                className={`rounded-l border ${border} bg-surface p-5`}
              >
                <div className="flex items-start gap-3.5">
                  {icon}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-[15px] font-medium text-ink">
                        {alert.title}
                      </h3>
                      <span className="shrink-0 font-mono text-[10px] uppercase text-ink-3">
                        {alert.timeAgo}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[13px] leading-[1.5] text-ink-2">
                      {alert.detail}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => actionAlert(alert.id)}
                        className={`rounded-m px-3.5 py-1.5 text-[12px] font-medium transition-colors ${
                          alert.actioned
                            ? "border border-accent/40 bg-accent-dim text-accent"
                            : alert.severity === "danger" || alert.id === "al-omep"
                            ? "bg-accent text-bg hover:brightness-105"
                            : "border border-line bg-surface-2 text-ink hover:border-line-strong"
                        }`}
                      >
                        {alert.actioned ? "Applied ✓" : alert.primaryAction}
                      </button>

                      <button
                        type="button"
                        onClick={() => dismissAlert(alert.id)}
                        className="rounded-m border border-line bg-surface-2 px-3.5 py-1.5 text-[12px] font-medium text-ink-2 hover:border-line-strong hover:text-ink"
                      >
                        {alert.secondaryAction}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Right 5 cols: Suggested PO */}
      <aside className="xl:col-span-5">
        <div className="rounded-l border border-line bg-surface p-5">
          <div className="flex items-start justify-between border-b border-line pb-4">
            <div>
              <h2 className="font-display text-[17px] font-semibold text-ink">
                Suggested purchase order
              </h2>
              <div className="mt-1 text-[12px] text-ink-2">
                Supplier: Renata Pharmaceuticals depot, Sylhet
              </div>
            </div>
            <span
              className={`font-mono text-[11px] uppercase ${
                poSent ? "text-accent" : "text-ink-3"
              }`}
            >
              PO-0118 · {poSent ? "SENT" : "DRAFT"}
            </span>
          </div>

          <div className="divide-y divide-line py-2 text-[13px]">
            {poLines.map((line) => (
              <div
                key={line.id}
                className="flex items-center justify-between gap-3 py-3"
              >
                <div className="text-ink-2">{line.name}</div>
                <div className="flex items-center gap-3">
                  {editingPo && !poSent && (
                    <div className="inline-flex items-center rounded-s border border-line bg-bg-deep">
                      <button
                        type="button"
                        onClick={() => updatePoQty(line.id, -50)}
                        className="px-2 py-0.5 font-mono text-[11px] text-ink-2 hover:text-ink"
                      >
                        -
                      </button>
                      <span className="px-2 font-mono text-[11px] tabular-nums">
                        {line.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => updatePoQty(line.id, 50)}
                        className="px-2 py-0.5 font-mono text-[11px] text-ink-2 hover:text-ink"
                      >
                        +
                      </button>
                    </div>
                  )}
                  <span className="font-mono font-medium tabular-nums text-ink">
                    ৳{Math.round(line.qty * line.unitCost).toLocaleString()}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-line pt-4">
            <div className="flex items-baseline justify-between">
              <span className="text-[14px] font-medium text-ink">
                Order total
              </span>
              <span className="font-mono text-[20px] font-medium tabular-nums text-ink">
                ৳{Math.round(poTotal).toLocaleString()}
              </span>
            </div>
            <p className="mt-1 text-[12px] text-ink-3">
              Built from live stock + scanned prescription demand, not guesswork.
            </p>

            <button
              type="button"
              disabled={poSent}
              onClick={sendPurchaseOrder}
              className={`mt-4 h-11 w-full rounded-m font-sans text-[13px] font-medium transition-all ${
                poSent
                  ? "border border-accent/40 bg-accent-dim text-accent cursor-default"
                  : "bg-accent text-bg hover:brightness-105"
              }`}
            >
              {poSent ? "Order PO-0118 sent to Renata depot ✓" : "Send order to supplier"}
            </button>

            <button
              type="button"
              onClick={() => setEditingPo((e) => !e)}
              disabled={poSent}
              className="mt-2.5 h-10 w-full rounded-m border border-line bg-surface-2 text-[13px] font-medium text-ink-2 hover:border-line-strong hover:text-ink disabled:opacity-40"
            >
              {editingPo ? "Done editing" : "Edit order"}
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}
