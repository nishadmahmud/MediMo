"use client";

import React, { createContext, useContext, useState } from "react";
import {
  INITIAL_ALERTS,
  INITIAL_INVENTORY,
  INITIAL_KPIS,
  INITIAL_PO_LINES,
  INITIAL_RECENT_SCANS,
  INITIAL_RX_LINES,
  InventoryBatch,
  PharmacyAlert,
  PurchaseOrderLine,
  QuickAddItem,
  RecentScanRow,
  SEVEN_DAY_BARS,
  TOP_SELLERS_TODAY,
} from "@/data/demo";

export type PharmacyViewKey =
  | "dashboard"
  | "pos"
  | "prescriptions"
  | "inventory"
  | "alerts"
  | "suppliers"
  | "reports"
  | "settings";

export interface CartLine {
  id: string;
  name: string;
  unitPrice: number;
  qty: number;
  unitLabel: string;
  note?: string;
  isSwap?: boolean;
  isLowStock?: boolean;
}

export interface CompletedReceipt {
  invoiceNo: string;
  timestamp: string;
  payment: "Cash" | "bKash" | "Card" | "Due";
  lines: CartLine[];
  total: number;
  swapConfirmed: boolean;
}

interface PharmacyState {
  activeView: PharmacyViewKey;
  setActiveView: (v: PharmacyViewKey) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  isOffline: boolean;
  toggleOffline: () => void;

  // POS state
  invoiceNumber: number;
  swapConfirmed: boolean;
  confirmSwap: () => void;
  cartLines: CartLine[];
  updateCartQty: (id: string, delta: number) => void;
  quickAddToCart: (item: QuickAddItem) => void;
  discount: number;
  setDiscount: (d: number) => void;
  paymentMethod: "Cash" | "bKash" | "Card" | "Due";
  setPaymentMethod: (p: "Cash" | "bKash" | "Card" | "Due") => void;
  completeSale: () => void;
  lastReceipt: CompletedReceipt | null;
  clearReceipt: () => void;
  rescanRx: () => void;

  // Inventory, Alerts, PO, Dashboard
  inventory: InventoryBatch[];
  addStockBatch: (batch: Omit<InventoryBatch, "id" | "maxBar" | "status">) => void;
  alerts: PharmacyAlert[];
  dismissAlert: (id: string) => void;
  actionAlert: (id: string) => void;
  poLines: PurchaseOrderLine[];
  updatePoQty: (id: string, delta: number) => void;
  poSent: boolean;
  sendPurchaseOrder: () => void;
  kpis: typeof INITIAL_KPIS;
  recentScans: RecentScanRow[];
  sevenDayBars: typeof SEVEN_DAY_BARS;
  topSellers: typeof TOP_SELLERS_TODAY;

  toast: string | null;
  showToast: (msg: string) => void;
  resetDemo: () => void;
}

const PharmacyContext = createContext<PharmacyState | null>(null);

function buildInitialCart(swapConfirmed: boolean): CartLine[] {
  const napa = INITIAL_RX_LINES[0];
  const seclo = INITIAL_RX_LINES[2];
  const cet = INITIAL_RX_LINES[3];

  const lines: CartLine[] = [
    {
      id: "rx-napa",
      name: napa.brand,
      unitPrice: napa.unitPrice,
      qty: napa.prescribedQty,
      unitLabel: napa.form,
    },
    {
      id: "rx-seclo",
      name: "Seclo 20 mg",
      unitPrice: seclo.unitPrice,
      qty: seclo.prescribedQty,
      unitLabel: seclo.form,
      note: seclo.note,
      isLowStock: true,
    },
  ];

  if (swapConfirmed) {
    lines.push({
      id: "rx-cetirizine",
      name: cet.brand,
      unitPrice: cet.swapPrice ?? 1.5,
      qty: cet.prescribedQty,
      unitLabel: cet.form,
      note: cet.note,
      isSwap: true,
    });
  }

  return lines;
}

function computeStatus(stock: number, reorderAt: number, expiry: string): InventoryBatch["status"] {
  if (stock <= 0) return "Out of stock";
  if (expiry.includes("Jan 2026")) return "Expiring soon";
  if (stock <= reorderAt) return "Low stock";
  return "In stock";
}

export function PharmacyStoreProvider({
  children,
  initialView = "pos",
}: {
  children: React.ReactNode;
  initialView?: PharmacyViewKey;
}) {
  const [activeView, setActiveView] = useState<PharmacyViewKey>(initialView);
  const [searchQuery, setSearchQuery] = useState("");
  const [isOffline, setIsOffline] = useState(false);

  const [invoiceNumber, setInvoiceNumber] = useState(247);
  const [swapConfirmed, setSwapConfirmed] = useState(true);
  const [cartLines, setCartLines] = useState<CartLine[]>(() => buildInitialCart(true));
  const [discount, setDiscount] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState<"Cash" | "bKash" | "Card" | "Due">("Cash");
  const [lastReceipt, setLastReceipt] = useState<CompletedReceipt | null>(null);

  const [inventory, setInventory] = useState<InventoryBatch[]>(INITIAL_INVENTORY);
  const [alerts, setAlerts] = useState<PharmacyAlert[]>(INITIAL_ALERTS);
  const [poLines, setPoLines] = useState<PurchaseOrderLine[]>(INITIAL_PO_LINES);
  const [poSent, setPoSent] = useState(false);
  const [kpis, setKpis] = useState(INITIAL_KPIS);
  const [recentScans, setRecentScans] = useState<RecentScanRow[]>(INITIAL_RECENT_SCANS);
  const [sevenDayBars, setSevenDayBars] = useState(SEVEN_DAY_BARS);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 3200);
  };

  const toggleOffline = () => {
    setIsOffline((prev) => {
      const next = !prev;
      showToast(
        next
          ? "Switched to Offline Local Mode — POS & safety checks continue uninterrupted."
          : "Reconnected — Counter 1 synced."
      );
      return next;
    });
  };

  const confirmSwap = () => {
    if (swapConfirmed) return;
    setSwapConfirmed(true);
    const cet = INITIAL_RX_LINES[3];
    setCartLines((prev) => [
      ...prev,
      {
        id: "rx-cetirizine",
        name: cet.brand,
        unitPrice: cet.swapPrice ?? 1.5,
        qty: cet.prescribedQty,
        unitLabel: cet.form,
        note: cet.note,
        isSwap: true,
      },
    ]);
    showToast("Swap confirmed: Alatrol → Cetriz 10 mg logged on invoice.");
  };

  const updateCartQty = (id: string, delta: number) => {
    setCartLines((prev) =>
      prev
        .map((line) =>
          line.id === id ? { ...line, qty: Math.max(1, line.qty + delta) } : line
        )
    );
  };

  const quickAddToCart = (item: QuickAddItem) => {
    setCartLines((prev) => {
      const existing = prev.find((l) => l.id === item.id);
      if (existing) {
        return prev.map((l) =>
          l.id === item.id ? { ...l, qty: l.qty + 1 } : l
        );
      }
      return [
        ...prev,
        {
          id: item.id,
          name: item.name,
          unitPrice: item.unitPrice,
          qty: 1,
          unitLabel: item.unitLabel,
        },
      ];
    });
    showToast(`Added ${item.name} to invoice.`);
  };

  const completeSale = () => {
    if (cartLines.length === 0) return;
    const subtotal = cartLines.reduce((sum, l) => sum + l.unitPrice * l.qty, 0);
    const total = Math.max(0, Math.round(subtotal - discount));
    const invLabel = `INV-${String(invoiceNumber).padStart(4, "0")}`;

    // Decrement batch-aware inventory
    setInventory((prev) =>
      prev.map((batch) => {
        let decrement = 0;
        for (const line of cartLines) {
          if (line.id === "rx-napa" && batch.id === "inv-napa") decrement += line.qty;
          if (line.id === "rx-seclo" && batch.id === "inv-omep-bulk") decrement += Math.min(batch.stock, 6);
          if (line.id === "rx-seclo" && batch.id === "inv-seclo") decrement += Math.max(0, line.qty - 6);
          if (line.id === "qa-napa" && batch.id === "inv-napa") decrement += line.qty;
          if (line.id === "qa-seclo" && batch.id === "inv-seclo") decrement += line.qty;
          if (line.id === "qa-histacin" && batch.id === "inv-histacin") decrement += line.qty;
          if (line.id === "qa-orsaline" && batch.id === "inv-orsaline") decrement += line.qty;
          if (line.id === "qa-maxpro" && batch.id === "inv-maxpro") decrement += line.qty;
          if (line.id === "qa-fexo" && batch.id === "inv-fexo") decrement += line.qty;
        }
        if (decrement === 0) return batch;
        const nextStock = Math.max(0, batch.stock - decrement);
        return {
          ...batch,
          stock: nextStock,
          status: computeStatus(nextStock, batch.reorderAt, batch.expiry),
        };
      })
    );

    const swapLine = cartLines.find((l) => l.isSwap);
    const swapSaved = swapLine ? Math.round(swapLine.unitPrice * swapLine.qty) : 0;

    setKpis((prev) => ({
      ...prev,
      salesToday: prev.salesToday + total,
      scansToday: prev.scansToday + 1,
      savedBySwaps: prev.savedBySwaps + swapSaved,
      swapCountToday: prev.swapCountToday + (swapLine ? 1 : 0),
    }));

    setSevenDayBars((prev) =>
      prev.map((bar) =>
        bar.isToday ? { ...bar, amount: bar.amount + total } : bar
      )
    );

    const flags: RecentScanRow["flags"] = [];
    if (cartLines.some((l) => l.id === "rx-napa")) flags.push("Duplicate");
    if (swapLine) flags.push("Swap");
    if (flags.length === 0) flags.push("Clean");

    setRecentScans((prev) => [
      {
        time: "17:41",
        invoice: invLabel,
        lines: 4,
        flags,
        total,
        payment: paymentMethod,
      },
      ...prev,
    ]);

    setLastReceipt({
      invoiceNo: invLabel,
      timestamp: "5 Dec 2026, 17:41",
      payment: paymentMethod,
      lines: cartLines,
      total,
      swapConfirmed,
    });

    setInvoiceNumber((n) => n + 1);
    showToast(`${invLabel} completed (৳${total}) · Inventory & Dashboard updated.`);
  };

  const rescanRx = () => {
    setSwapConfirmed(false);
    setCartLines(buildInitialCart(false));
    setDiscount(0);
    showToast("Rescanned prescription — confirm Cetriz swap to add to bill.");
  };

  const addStockBatch = (batch: Omit<InventoryBatch, "id" | "maxBar" | "status">) => {
    const newBatch: InventoryBatch = {
      ...batch,
      id: `inv-${Date.now()}`,
      maxBar: Math.max(batch.stock, 150),
      status: computeStatus(batch.stock, batch.reorderAt, batch.expiry),
    };
    setInventory((prev) => [newBatch, ...prev]);
    showToast(`Added ${batch.medicine} (${batch.stock} units) to Inventory.`);
  };

  const dismissAlert = (id: string) => {
    setAlerts((prev) =>
      prev.map((a) => (a.id === id ? { ...a, dismissed: true } : a))
    );
    setKpis((prev) => ({
      ...prev,
      openAlerts: Math.max(0, prev.openAlerts - 1),
    }));
  };

  const actionAlert = (id: string) => {
    setAlerts((prev) =>
      prev.map((a) => (a.id === id ? { ...a, actioned: true } : a))
    );
    showToast("Action applied and logged to PO-0118.");
  };

  const updatePoQty = (id: string, delta: number) => {
    setPoLines((prev) =>
      prev.map((l) =>
        l.id === id ? { ...l, qty: Math.max(0, l.qty + delta) } : l
      )
    );
  };

  const sendPurchaseOrder = () => {
    setPoSent(true);
    showToast("PO-0118 sent to Renata Pharmaceuticals depot, Sylhet.");
  };

  const resetDemo = () => {
    setInvoiceNumber(247);
    setSwapConfirmed(true);
    setCartLines(buildInitialCart(true));
    setDiscount(0);
    setPaymentMethod("Cash");
    setLastReceipt(null);
    setInventory(INITIAL_INVENTORY);
    setAlerts(INITIAL_ALERTS);
    setPoLines(INITIAL_PO_LINES);
    setPoSent(false);
    setKpis(INITIAL_KPIS);
    setRecentScans(INITIAL_RECENT_SCANS);
    setSevenDayBars(SEVEN_DAY_BARS);
    showToast("Demo reset to initial state (INV-0247).");
  };

  return (
    <PharmacyContext.Provider
      value={{
        activeView,
        setActiveView,
        searchQuery,
        setSearchQuery,
        isOffline,
        toggleOffline,
        invoiceNumber,
        swapConfirmed,
        confirmSwap,
        cartLines,
        updateCartQty,
        quickAddToCart,
        discount,
        setDiscount,
        paymentMethod,
        setPaymentMethod,
        completeSale,
        lastReceipt,
        clearReceipt: () => setLastReceipt(null),
        rescanRx,
        inventory,
        addStockBatch,
        alerts,
        dismissAlert,
        actionAlert,
        poLines,
        updatePoQty,
        poSent,
        sendPurchaseOrder,
        kpis,
        recentScans,
        sevenDayBars,
        topSellers: TOP_SELLERS_TODAY,
        toast,
        showToast,
        resetDemo,
      }}
    >
      {children}
    </PharmacyContext.Provider>
  );
}

export function usePharmacyStore() {
  const ctx = useContext(PharmacyContext);
  if (!ctx) {
    throw new Error("usePharmacyStore must be used inside PharmacyStoreProvider");
  }
  return ctx;
}
