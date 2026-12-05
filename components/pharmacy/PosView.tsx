"use client";

import React, { useEffect, useState } from "react";
import { Check, Printer, RefreshCw, ShieldAlert, X } from "lucide-react";
import { INITIAL_RX_LINES, QUICK_ADD_ITEMS, SHOP_META } from "@/data/demo";
import { usePharmacyStore } from "./PharmacyContext";

export function PosView() {
  const {
    invoiceNumber,
    swapConfirmed,
    confirmSwap,
    cartLines,
    updateCartQty,
    quickAddToCart,
    discount,
    paymentMethod,
    setPaymentMethod,
    completeSale,
    lastReceipt,
    clearReceipt,
    rescanRx,
    showToast,
    searchQuery,
  } = usePharmacyStore();

  const [showPaperModal, setShowPaperModal] = useState(false);

  const subtotal = cartLines.reduce((sum, l) => sum + l.unitPrice * l.qty, 0);
  const total = Math.max(0, Math.round(subtotal - discount));
  const invLabel = `INV-${String(invoiceNumber).padStart(4, "0")}`;

  // Keyboard shortcuts: F2 new sale/rescan, F9 hold bill
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "F2") {
        e.preventDefault();
        rescanRx();
      } else if (e.key === "F9") {
        e.preventDefault();
        showToast(`${invLabel} held in counter queue.`);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [invLabel, rescanRx, showToast]);

  const filteredQuickAdd = searchQuery.trim()
    ? QUICK_ADD_ITEMS.filter(
        (i) =>
          i.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          i.generic.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : QUICK_ADD_ITEMS;

  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
      {/* Left 7 cols: Prescription scan + Quick add */}
      <div className="space-y-5 xl:col-span-7">
        {/* Prescription scan panel */}
        <section className="rounded-l border border-line bg-surface p-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-[16px] font-semibold text-ink">
              Prescription scan
            </h2>
            <span className="rounded-s border border-accent/30 bg-accent-dim px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.06em] text-accent">
              SCAN TIME 1.8 S · MATCHED TO STOCK
            </span>
          </div>

          {/* Mobile card list (<sm) */}
          <div className="space-y-2.5 sm:hidden">
            {INITIAL_RX_LINES.map((line) => {
              const isSwapLine = line.id === "rx-cetirizine";
              return (
                <div
                  key={line.id}
                  className="rounded-m border border-line bg-bg-deep p-3 text-[13px]"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="font-medium text-ink">{line.brand}</div>
                      <div className="font-mono text-[11px] text-ink-2">
                        {line.dose} × {line.days}d
                      </div>
                    </div>
                    {line.status === "added" && (
                      <span className="rounded-s border border-accent/30 bg-accent-dim px-2 py-0.5 font-mono text-[10px] text-accent">
                        Added
                      </span>
                    )}
                    {line.status === "duplicate" && (
                      <span className="rounded-s border border-danger/30 bg-danger/10 px-2 py-0.5 font-mono text-[10px] text-danger">
                        Duplicate · held
                      </span>
                    )}
                    {line.status === "low-stock" && (
                      <span className="rounded-s border border-warn/30 bg-warn/10 px-2 py-0.5 font-mono text-[10px] text-warn">
                        Low stock
                      </span>
                    )}
                    {isSwapLine && !swapConfirmed && (
                      <button
                        type="button"
                        onClick={confirmSwap}
                        className="inline-flex items-center gap-1 rounded-s bg-accent px-2 py-1 font-mono text-[10px] font-medium text-bg"
                      >
                        <RefreshCw className="h-3 w-3" />
                        Confirm Cetriz
                      </button>
                    )}
                    {isSwapLine && swapConfirmed && (
                      <span className="rounded-s border border-danger/30 bg-danger/10 px-2 py-0.5 font-mono text-[10px] text-danger">
                        Out · swap offered
                      </span>
                    )}
                  </div>
                  <div className="mt-1.5 text-[12px] text-ink-3">
                    {line.stockMatchBrand} ·{" "}
                    {line.status === "duplicate"
                      ? "Same generic"
                      : line.status === "low-stock"
                      ? "6 left"
                      : isSwapLine
                      ? "0 in stock"
                      : `${line.stockQty} in stock`}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="hidden overflow-x-auto sm:block">
            <table className="w-full border-collapse text-left text-[13px]">
              <thead>
                <tr className="border-b border-line font-mono text-[10px] uppercase tracking-[0.08em] text-ink-3">
                  <th className="py-2 pr-3 font-medium">DETECTED LINE</th>
                  <th className="py-2 pr-3 font-medium">PRESCRIBED</th>
                  <th className="py-2 pr-3 font-medium">STOCK MATCH</th>
                  <th className="py-2 text-right font-medium">STATUS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {INITIAL_RX_LINES.map((line) => {
                  const isSwapLine = line.id === "rx-cetirizine";
                  return (
                    <tr key={line.id}>
                      <td className="py-3 pr-3 font-medium text-ink">
                        {line.brand}
                      </td>
                      <td className="py-3 pr-3 font-mono text-[12px] tabular-nums text-ink-2">
                        {line.dose} × {line.days}d
                      </td>
                      <td className="py-3 pr-3 text-[13px] text-ink-2">
                        {line.stockMatchBrand} ·{" "}
                        {line.status === "duplicate"
                          ? ""
                          : line.status === "low-stock"
                          ? "6 left"
                          : isSwapLine
                          ? "0 in stock"
                          : `${line.stockQty} in stock`}
                      </td>
                      <td className="py-3 text-right">
                        {line.status === "added" && (
                          <span className="inline-block rounded-s border border-accent/30 bg-accent-dim px-2.5 py-0.5 font-mono text-[11px] text-accent">
                            Added
                          </span>
                        )}
                        {line.status === "duplicate" && (
                          <span className="inline-block rounded-s border border-danger/30 bg-danger/10 px-2.5 py-0.5 font-mono text-[11px] text-danger">
                            Duplicate · held
                          </span>
                        )}
                        {line.status === "low-stock" && (
                          <span className="inline-block rounded-s border border-warn/30 bg-warn/10 px-2.5 py-0.5 font-mono text-[11px] text-warn">
                            Low stock
                          </span>
                        )}
                        {isSwapLine && !swapConfirmed && (
                          <button
                            type="button"
                            onClick={confirmSwap}
                            className="inline-flex items-center gap-1 rounded-s border border-accent bg-accent px-2.5 py-1 font-mono text-[11px] font-medium text-bg hover:brightness-105"
                          >
                            <RefreshCw className="h-3 w-3" />
                            Confirm Cetriz
                          </button>
                        )}
                        {isSwapLine && swapConfirmed && (
                          <span className="inline-block rounded-s border border-danger/30 bg-danger/10 px-2.5 py-0.5 font-mono text-[11px] text-danger">
                            Out · swap offered
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={rescanRx}
                className="rounded-m border border-line bg-surface-2 px-3 py-1.5 text-[12px] font-medium text-ink hover:border-line-strong"
              >
                Rescan
              </button>
              <button
                type="button"
                onClick={() =>
                  showToast("Manual entry ready — type generic or brand in search.")
                }
                className="rounded-m border border-line bg-surface-2 px-3 py-1.5 text-[12px] font-medium text-ink hover:border-line-strong"
              >
                Type line manually
              </button>
            </div>
            <button
              type="button"
              onClick={() => setShowPaperModal(true)}
              className="rounded-m border border-line bg-surface-2 px-3 py-1.5 text-[12px] font-medium text-ink-2 hover:border-line-strong hover:text-ink"
            >
              View paper image
            </button>
          </div>
        </section>

        {/* Quick add · fast-moving */}
        <section className="rounded-l border border-line bg-surface p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-[15px] font-semibold text-ink">
              Quick add · fast-moving
            </h2>
            <span className="font-mono text-[11px] text-ink-3">
              TAP TO ADD TO {invLabel}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {filteredQuickAdd.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => quickAddToCart(item)}
                className="rounded-m border border-line bg-bg-deep p-3 text-left transition-colors hover:border-line-strong hover:bg-surface-2"
              >
                <div className="text-[13px] font-medium text-ink">
                  {item.name}
                </div>
                <div className="mt-1 font-mono text-[11px] tabular-nums text-ink-3">
                  ৳{item.unitPrice} / {item.unitLabel} · {item.stock}
                </div>
              </button>
            ))}
          </div>

          <div className="mt-4 border-t border-line pt-3 font-mono text-[10px] uppercase tracking-[0.06em] text-ink-3">
            BARCODE READY · F2 NEW SALE · F9 HOLD BILL · STOCK UPDATES ON EVERY SALE
          </div>
        </section>
      </div>

      {/* Right 5 cols: Invoice */}
      <aside className="xl:col-span-5">
        <div className="flex h-full flex-col justify-between rounded-l border border-line bg-surface p-5">
          <div>
            <div className="flex items-start justify-between border-b border-line pb-4">
              <div>
                <h2 className="font-display text-[18px] font-semibold text-ink">
                  Invoice
                </h2>
                <div className="mt-0.5 font-mono text-[12px] text-ink-3">
                  Customer: Walk-in · 5 Dec 2026, 17:41
                </div>
              </div>
              <span className="font-mono text-[12px] tabular-nums text-ink-2">
                {invLabel}
              </span>
            </div>

            <div className="divide-y divide-line py-2">
              {cartLines.map((line) => (
                <div key={line.id} className="py-3.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="font-medium text-ink">{line.name}</div>
                    <div className="font-mono text-[14px] font-medium tabular-nums text-ink">
                      ৳{Math.round(line.unitPrice * line.qty)}
                    </div>
                  </div>

                  <div className="mt-2 flex items-center justify-between">
                    <div className="inline-flex items-center rounded-s border border-line bg-bg-deep">
                      <button
                        type="button"
                        onClick={() => updateCartQty(line.id, -1)}
                        aria-label={`Decrease ${line.name} quantity`}
                        className="px-2.5 py-1 font-mono text-[12px] text-ink-2 hover:text-ink"
                      >
                        -
                      </button>
                      <span className="px-2 font-mono text-[12px] tabular-nums text-ink">
                        {line.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateCartQty(line.id, 1)}
                        aria-label={`Increase ${line.name} quantity`}
                        className="px-2.5 py-1 font-mono text-[12px] text-ink-2 hover:text-ink"
                      >
                        +
                      </button>
                    </div>
                    <span className="font-mono text-[12px] tabular-nums text-ink-3">
                      ৳{line.unitPrice} × {line.qty} {line.unitLabel}
                    </span>
                  </div>

                  {line.note && (
                    <div className="mt-2 rounded-s border border-warn/30 bg-warn/10 px-2.5 py-1 font-mono text-[11px] text-warn">
                      {line.note}
                    </div>
                  )}
                </div>
              ))}

              {/* Unconfirmed swap prompt if rescanned */}
              {!swapConfirmed && (
                <div className="py-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="text-[13px] font-medium text-warn">
                        Cetirizine 10 mg (Alatrol out of stock)
                      </div>
                      <div className="text-[12px] text-ink-3">
                        Same-generic swap available: Cetriz (৳1.5 × 10 tab)
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={confirmSwap}
                      className="shrink-0 rounded-s bg-accent px-3 py-1.5 font-mono text-[11px] font-medium text-bg hover:brightness-105"
                    >
                      Confirm swap
                    </button>
                  </div>
                </div>
              )}

              {/* Duplicate Ace held */}
              <div className="py-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-[14px] text-ink-2 line-through">
                    Ace 500 mg
                  </span>
                  <span className="font-mono text-[13px] text-ink-3">—</span>
                </div>
                <div className="mt-1 flex items-center gap-1.5 font-mono text-[11px] text-danger">
                  <ShieldAlert className="h-3.5 w-3.5" />
                  Removed · duplicate of Napa, customer informed
                </div>
              </div>
            </div>
          </div>

          {/* Totals & Payment */}
          <div className="border-t border-line pt-4">
            <div className="space-y-1.5 text-[13px]">
              <div className="flex justify-between text-ink-2">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums">
                  ৳{Math.round(subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-ink-2">
                <span>Discount</span>
                <span className="font-mono tabular-nums">৳{discount}</span>
              </div>
              <div className="flex items-baseline justify-between pt-2">
                <span className="font-display text-[16px] font-semibold text-ink">
                  Total
                </span>
                <span className="font-mono text-[24px] font-medium tabular-nums text-ink">
                  ৳{total}
                </span>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-4 gap-2">
              {(["Cash", "bKash", "Card", "Due"] as const).map((method) => {
                const active = paymentMethod === method;
                return (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setPaymentMethod(method)}
                    className={`h-10 rounded-m border text-[13px] font-medium transition-colors ${
                      active
                        ? "border-accent bg-accent-dim text-accent"
                        : "border-line bg-bg-deep text-ink-2 hover:border-line-strong hover:text-ink"
                    }`}
                  >
                    {method}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={completeSale}
              className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-m bg-accent font-sans text-[14px] font-medium text-bg transition-all duration-150 ease-expo-out hover:brightness-105 active:scale-[0.99]"
            >
              <Printer className="h-4 w-4" />
              <span>Complete sale · Print receipt</span>
            </button>

            <div className="mt-2.5 text-center font-mono text-[10px] uppercase tracking-[0.06em] text-ink-3">
              STOCK RESERVED · INVENTORY UPDATES ON COMPLETION
            </div>
          </div>
        </div>
      </aside>

      {/* Paper Rx Modal */}
      {showPaperModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
          <div className="w-full max-w-md rounded-l border border-line-strong bg-surface p-6">
            <div className="flex items-center justify-between border-b border-line pb-3">
              <div className="font-mono text-[12px] uppercase tracking-[0.06em] text-ink-2">
                CAPTURED PRESCRIPTION · {SHOP_META.doctor}
              </div>
              <button
                type="button"
                onClick={() => setShowPaperModal(false)}
                className="text-ink-3 hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 rounded-m border border-line bg-bg-deep p-4 font-mono text-[12px] leading-[1.8] text-ink">
              <div className="text-ink-3">Rx · Date: 05 Dec 2026</div>
              <div>1. Tab. Napa 500mg — 1+0+1 × 5 days (after meal)</div>
              <div className="text-danger">
                2. Tab. Ace 500mg — 1+0+1 × 5 days [DUPLICATE GENERIC]
              </div>
              <div>3. Cap. Omeprazole 20mg — 1+0+0 × 14 days (before meal)</div>
              <div className="text-warn">
                4. Tab. Cetirizine 10mg — 0+0+1 × 10 days [61% CONF]
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Receipt Modal */}
      {lastReceipt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
          <div className="w-full max-w-md rounded-l border border-accent/40 bg-surface p-6">
            <div className="flex items-center justify-between border-b border-line pb-3">
              <span className="inline-flex items-center gap-2 font-mono text-[12px] uppercase text-accent">
                <Check className="h-4 w-4" />
                SALE COMPLETED · {lastReceipt.invoiceNo}
              </span>
              <button
                type="button"
                onClick={clearReceipt}
                className="text-ink-3 hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 space-y-2 text-[13px]">
              <div className="font-mono text-[11px] text-ink-3">
                {SHOP_META.name} · {SHOP_META.location} · {lastReceipt.timestamp}
              </div>
              <div className="divide-y divide-line border-y border-line py-2">
                {lastReceipt.lines.map((l) => (
                  <div key={l.id} className="flex justify-between py-1.5">
                    <span>
                      {l.name} × {l.qty}
                    </span>
                    <span className="font-mono tabular-nums">
                      ৳{Math.round(l.unitPrice * l.qty)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between pt-2 font-mono text-[16px] font-medium text-accent">
                <span>PAID ({lastReceipt.payment})</span>
                <span>৳{lastReceipt.total}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={clearReceipt}
              className="mt-5 h-10 w-full rounded-m bg-accent font-sans text-[13px] font-medium text-bg hover:brightness-105"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
