"use client";

import React, { useState } from "react";
import { Download, Plus, Upload, X } from "lucide-react";
import { SHOP_META } from "@/data/demo";
import { usePharmacyStore } from "./PharmacyContext";

export function InventoryView() {
  const { inventory, addStockBatch, searchQuery, showToast } = usePharmacyStore();
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [supplierFilter, setSupplierFilter] = useState("All");
  const [showAddModal, setShowAddModal] = useState(false);

  const [newMed, setNewMed] = useState("");
  const [newGeneric, setNewGeneric] = useState("");
  const [newBatch, setNewBatch] = useState("B-2301");
  const [newExpiry, setNewExpiry] = useState("Dec 2027");
  const [newPrice, setNewPrice] = useState("2.0");
  const [newQty, setNewQty] = useState("100");

  const filtered = inventory.filter((row) => {
    const q = searchQuery.trim().toLowerCase();
    const matchQuery =
      !q ||
      row.medicine.toLowerCase().includes(q) ||
      row.generic.toLowerCase().includes(q) ||
      row.batch.toLowerCase().includes(q);
    const matchCat = categoryFilter === "All" || row.category === categoryFilter;
    const matchSup = supplierFilter === "All" || row.supplier === supplierFilter;
    return matchQuery && matchCat && matchSup;
  });

  const lowCount = inventory.filter((r) => r.status === "Low stock").length + 4;
  const outCount = inventory.filter((r) => r.status === "Out of stock").length + 1;

  const exportCsv = () => {
    const header = "Medicine,Generic,Batch,Expiry,UnitPrice,Stock,ReorderAt,Status\n";
    const rows = filtered
      .map(
        (r) =>
          `"${r.medicine}","${r.generic}","${r.batch}","${r.expiry}",${r.unitPrice},${r.stock},${r.reorderAt},"${r.status}"`
      )
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "rahman-pharmacy-inventory.csv";
    a.click();
    URL.revokeObjectURL(url);
    showToast("Exported current inventory register to CSV.");
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMed.trim() || !newGeneric.trim()) return;
    addStockBatch({
      medicine: newMed.trim(),
      generic: newGeneric.trim(),
      category: "Analgesic",
      supplier: "Beximco",
      batch: newBatch.trim() || "B-2301",
      expiry: newExpiry.trim() || "Dec 2027",
      unitPrice: Number(newPrice) || 2,
      stock: Number(newQty) || 100,
      reorderAt: 50,
    });
    setNewMed("");
    setNewGeneric("");
    setShowAddModal(false);
  };

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="inline-flex h-9 items-center gap-1.5 rounded-m bg-accent px-3.5 text-[13px] font-medium text-bg hover:brightness-105"
          >
            <Plus className="h-4 w-4" />
            <span>Add stock</span>
          </button>
          <button
            type="button"
            onClick={() => showToast("Import template ready (.csv / .xlsx).")}
            className="inline-flex h-9 items-center gap-1.5 rounded-m border border-line bg-surface px-3 text-[13px] text-ink-2 hover:border-line-strong hover:text-ink"
          >
            <Upload className="h-3.5 w-3.5" />
            <span>Import</span>
          </button>
          <button
            type="button"
            onClick={exportCsv}
            className="inline-flex h-9 items-center gap-1.5 rounded-m border border-line bg-surface px-3 text-[13px] text-ink-2 hover:border-line-strong hover:text-ink"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Export CSV</span>
          </button>

          <select
            aria-label="Filter by category"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="h-9 rounded-m border border-line bg-surface px-3 text-[13px] text-ink-2 focus:border-accent focus:outline-none"
          >
            <option value="All">Category: All</option>
            <option value="Analgesic">Analgesic</option>
            <option value="Gastric">Gastric</option>
            <option value="Antihistamine">Antihistamine</option>
            <option value="ORS">ORS</option>
          </select>

          <select
            aria-label="Filter by supplier"
            value={supplierFilter}
            onChange={(e) => setSupplierFilter(e.target.value)}
            className="h-9 rounded-m border border-line bg-surface px-3 text-[13px] text-ink-2 focus:border-accent focus:outline-none"
          >
            <option value="All">Supplier: All</option>
            <option value="Beximco">Beximco</option>
            <option value="Square">Square</option>
            <option value="Renata">Renata</option>
            <option value="Incepta">Incepta</option>
            <option value="SMC">SMC</option>
          </select>
        </div>

        <div className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-3">
          {SHOP_META.skuSummary}
        </div>
      </div>

      {/* Stock table */}
      <div className="overflow-x-auto rounded-l border border-line bg-surface">
        <table className="w-full border-collapse text-left text-[13px]">
          <thead>
            <tr className="border-b border-line font-mono text-[10px] uppercase tracking-[0.08em] text-ink-3">
              <th className="px-4 py-3 font-medium">MEDICINE</th>
              <th className="px-4 py-3 font-medium">GENERIC</th>
              <th className="px-4 py-3 font-medium">BATCH</th>
              <th className="px-4 py-3 font-medium">EXPIRY</th>
              <th className="px-4 py-3 font-medium">UNIT PRICE</th>
              <th className="px-4 py-3 font-medium">STOCK</th>
              <th className="px-4 py-3 font-medium">REORDER AT</th>
              <th className="px-4 py-3 text-right font-medium">STATUS</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {filtered.map((row) => {
              const pct = Math.min(100, Math.round((row.stock / row.maxBar) * 100));
              const barColor =
                row.status === "In stock"
                  ? "bg-accent"
                  : row.status === "Out of stock"
                  ? "bg-danger"
                  : "bg-warn";
              const pill =
                row.status === "In stock"
                  ? "border-accent/30 bg-accent-dim text-accent"
                  : row.status === "Out of stock"
                  ? "border-danger/30 bg-danger/10 text-danger"
                  : "border-warn/30 bg-warn/10 text-warn";

              return (
                <tr key={row.id} className="hover:bg-surface-2/60">
                  <td className="px-4 py-3 font-medium text-ink">{row.medicine}</td>
                  <td className="px-4 py-3 text-ink-2">{row.generic}</td>
                  <td className="px-4 py-3 font-mono text-[12px] text-ink-2">
                    {row.batch}
                  </td>
                  <td className="px-4 py-3 text-ink-2">{row.expiry}</td>
                  <td className="px-4 py-3 font-mono tabular-nums text-ink">
                    ৳{row.unitPrice.toFixed(row.unitPrice % 1 === 0 ? 0 : 1)}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="h-1.5 w-20 overflow-hidden rounded-full bg-surface-3">
                        <div
                          className={`h-full ${barColor}`}
                          style={{ width: `${Math.max(pct, row.stock > 0 ? 6 : 2)}%` }}
                        />
                      </div>
                      <span className="font-mono text-[12px] tabular-nums text-ink">
                        {row.stock}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 font-mono text-[12px] tabular-nums text-ink-3">
                    {row.reorderAt}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span
                      className={`inline-block rounded-s border px-2.5 py-0.5 font-mono text-[11px] ${pill}`}
                    >
                      {row.status}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        <div className="flex items-center justify-between border-t border-line px-4 py-3 font-mono text-[11px] text-ink-3">
          <span>Showing 1–{filtered.length} of 1,284</span>
          <span>&lt; PREV · 1 2 3 ... 161 · NEXT &gt;</span>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-l border border-line bg-surface p-4">
          <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-3">
            LOW STOCK
          </div>
          <div className="mt-2 font-mono text-[28px] font-medium tabular-nums text-warn">
            {lowCount}
          </div>
          <div className="mt-1 text-[12px] text-ink-2">Below reorder level</div>
        </div>

        <div className="rounded-l border border-line bg-surface p-4">
          <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-3">
            OUT OF STOCK
          </div>
          <div className="mt-2 font-mono text-[28px] font-medium tabular-nums text-danger">
            {outCount}
          </div>
          <div className="mt-1 text-[12px] text-ink-2">
            Demand lost this week: 3 sales
          </div>
        </div>

        <div className="rounded-l border border-line bg-surface p-4">
          <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-3">
            EXPIRING IN 30 DAYS
          </div>
          <div className="mt-2 font-mono text-[28px] font-medium tabular-nums text-ink">
            3
          </div>
          <div className="mt-1 text-[12px] text-ink-2">
            Worth ৳2,140 · return or discount
          </div>
        </div>

        <div className="rounded-l border border-line bg-surface p-4">
          <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-3">
            FASTEST MOVER
          </div>
          <div className="mt-2 font-display text-[24px] font-semibold text-ink">
            Napa 500
          </div>
          <div className="mt-1 text-[12px] text-ink-2">
            310 tabs this week · +38%
          </div>
        </div>
      </div>

      {/* Add Stock Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
          <form
            onSubmit={handleAddSubmit}
            className="w-full max-w-md space-y-4 rounded-l border border-line-strong bg-surface p-6"
          >
            <div className="flex items-center justify-between border-b border-line pb-3">
              <h3 className="font-display text-[16px] font-semibold text-ink">
                Add stock batch
              </h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="text-ink-3 hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-3 text-[13px]">
              <label className="block">
                <span className="font-mono text-[11px] uppercase text-ink-3">
                  Medicine brand &amp; strength
                </span>
                <input
                  required
                  value={newMed}
                  onChange={(e) => setNewMed(e.target.value)}
                  placeholder="e.g. Cetriz 10 mg"
                  className="mt-1 h-9 w-full rounded-m border border-line bg-bg-deep px-3 text-ink focus:border-accent focus:outline-none"
                />
              </label>

              <label className="block">
                <span className="font-mono text-[11px] uppercase text-ink-3">
                  Generic name
                </span>
                <input
                  required
                  value={newGeneric}
                  onChange={(e) => setNewGeneric(e.target.value)}
                  placeholder="e.g. Cetirizine"
                  className="mt-1 h-9 w-full rounded-m border border-line bg-bg-deep px-3 text-ink focus:border-accent focus:outline-none"
                />
              </label>

              <div className="grid grid-cols-2 gap-3">
                <label className="block">
                  <span className="font-mono text-[11px] uppercase text-ink-3">
                    Batch no.
                  </span>
                  <input
                    value={newBatch}
                    onChange={(e) => setNewBatch(e.target.value)}
                    className="mt-1 h-9 w-full rounded-m border border-line bg-bg-deep px-3 font-mono text-ink focus:border-accent focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="font-mono text-[11px] uppercase text-ink-3">
                    Expiry
                  </span>
                  <input
                    value={newExpiry}
                    onChange={(e) => setNewExpiry(e.target.value)}
                    className="mt-1 h-9 w-full rounded-m border border-line bg-bg-deep px-3 text-ink focus:border-accent focus:outline-none"
                  />
                </label>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <label className="block">
                  <span className="font-mono text-[11px] uppercase text-ink-3">
                    Unit price (৳)
                  </span>
                  <input
                    type="number"
                    step="0.1"
                    value={newPrice}
                    onChange={(e) => setNewPrice(e.target.value)}
                    className="mt-1 h-9 w-full rounded-m border border-line bg-bg-deep px-3 font-mono text-ink focus:border-accent focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="font-mono text-[11px] uppercase text-ink-3">
                    Quantity
                  </span>
                  <input
                    type="number"
                    value={newQty}
                    onChange={(e) => setNewQty(e.target.value)}
                    className="mt-1 h-9 w-full rounded-m border border-line bg-bg-deep px-3 font-mono text-ink focus:border-accent focus:outline-none"
                  />
                </label>
              </div>
            </div>

            <button
              type="submit"
              className="h-10 w-full rounded-m bg-accent font-sans text-[13px] font-medium text-bg hover:brightness-105"
            >
              Save batch to register
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
