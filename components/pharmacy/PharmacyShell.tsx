"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  LayoutGrid,
  ShoppingCart,
  FileText,
  Package,
  Bell,
  Truck,
  BarChart3,
  Settings,
  Search,
  RotateCcw,
  Menu,
  X,
  ArrowLeft,
} from "lucide-react";
import { SHOP_META } from "@/data/demo";
import { PharmacyViewKey, usePharmacyStore } from "./PharmacyContext";

const VIEW_TITLES: Record<PharmacyViewKey, string> = {
  dashboard: "Dashboard",
  pos: "Point of Sale",
  prescriptions: "Prescriptions",
  inventory: "Inventory",
  alerts: "Alerts & Reorders",
  suppliers: "Suppliers",
  reports: "Reports",
  settings: "Settings",
};

export function PharmacyShell({ children }: { children: React.ReactNode }) {
  const {
    activeView,
    setActiveView,
    searchQuery,
    setSearchQuery,
    isOffline,
    toggleOffline,
    alerts,
    toast,
    resetDemo,
  } = usePharmacyStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const openAlertCount = alerts.filter((a) => !a.dismissed).length;

  const navGroups: {
    group: string;
    items: { key: PharmacyViewKey; label: string; icon: React.ReactNode; badge?: number }[];
  }[] = [
    {
      group: "MAIN",
      items: [
        { key: "dashboard", label: "Dashboard", icon: <LayoutGrid className="h-4 w-4" /> },
        { key: "pos", label: "Point of Sale", icon: <ShoppingCart className="h-4 w-4" /> },
        { key: "prescriptions", label: "Prescriptions", icon: <FileText className="h-4 w-4" /> },
      ],
    },
    {
      group: "MANAGE",
      items: [
        { key: "inventory", label: "Inventory", icon: <Package className="h-4 w-4" /> },
        {
          key: "alerts",
          label: "Alerts",
          icon: <Bell className="h-4 w-4" />,
          badge: openAlertCount > 0 ? Math.min(openAlertCount, 2) : undefined,
        },
        { key: "suppliers", label: "Suppliers", icon: <Truck className="h-4 w-4" /> },
      ],
    },
    {
      group: "REPORTS",
      items: [
        { key: "reports", label: "Reports", icon: <BarChart3 className="h-4 w-4" /> },
        { key: "settings", label: "Settings", icon: <Settings className="h-4 w-4" /> },
      ],
    },
  ];

  const handleNav = (key: PharmacyViewKey) => {
    setActiveView(key);
    setMobileMenuOpen(false);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("view", key);
      window.history.replaceState({}, "", url.toString());
    }
  };

  return (
    <div className="min-h-screen bg-bg-deep text-ink flex flex-col">
      {/* Top window strip */}
      <div className="flex h-10 items-center justify-between border-b border-line bg-bg-deep px-4 text-[12px]">
        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#E5534B]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#E8B44A]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#3ECF8E]" />
          </div>
          <span className="font-medium text-ink">MediMo Pharmacy OS</span>
          <span className="hidden text-ink-3 sm:inline">
            · {SHOP_META.name} ·{" "}
            <span className={isOffline ? "text-warn" : "text-accent"}>
              {isOffline ? "• Offline local mode" : "• Synced 2 min ago"}
            </span>
          </span>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-accent hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Landing</span>
          </Link>
          <button
            type="button"
            onClick={resetDemo}
            className="inline-flex items-center gap-1.5 font-mono text-[11px] text-ink-2 hover:text-accent"
            title="Reset demo state"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Reset demo</span>
          </button>
          <span className="hidden font-mono text-[11px] text-ink-2 md:inline">
            Shift: {SHOP_META.shift} · {SHOP_META.counter} ·{" "}
            <strong className="font-medium text-ink">{SHOP_META.cashier}</strong>
          </span>
        </div>
      </div>

      {/* Main OS body */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar (desktop) */}
        <aside className="hidden w-[224px] shrink-0 flex-col justify-between border-r border-line bg-bg-deep p-4 lg:flex">
          <div>
            {/* Shop Identity */}
            <div className="mb-6 flex items-center gap-3 px-1">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-m bg-accent font-display text-[13px] font-bold text-bg">
                {SHOP_META.initials}
              </div>
              <div className="min-w-0">
                <div className="truncate text-[14px] font-medium text-ink">
                  {SHOP_META.name}
                </div>
                <div className="truncate font-mono text-[10px] uppercase tracking-[0.06em] text-ink-3">
                  {SHOP_META.location}
                </div>
              </div>
            </div>

            {/* Nav groups */}
            <nav aria-label="Pharmacy OS modules" className="space-y-5">
              {navGroups.map((grp) => (
                <div key={grp.group}>
                  <div className="mb-1.5 px-2.5 font-mono text-[10px] uppercase tracking-[0.08em] text-ink-3">
                    {grp.group}
                  </div>
                  <ul className="space-y-0.5">
                    {grp.items.map((item) => {
                      const active = activeView === item.key;
                      return (
                        <li key={item.key}>
                          <button
                            type="button"
                            onClick={() => handleNav(item.key)}
                            aria-current={active ? "page" : undefined}
                            className={`flex w-full items-center justify-between rounded-m px-2.5 py-2 text-[13px] transition-colors ${
                              active
                                ? "bg-surface-2 font-medium text-ink"
                                : "text-ink-2 hover:bg-surface hover:text-ink"
                            }`}
                          >
                            <span className="flex items-center gap-2.5">
                              <span className={active ? "text-accent" : "text-ink-3"}>
                                {item.icon}
                              </span>
                              <span>{item.label}</span>
                            </span>
                            {item.badge !== undefined && (
                              <span className="inline-flex h-4 min-w-[18px] items-center justify-center rounded-full bg-danger px-1 font-mono text-[10px] font-medium text-ink">
                                {item.badge}
                              </span>
                            )}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </nav>
          </div>

          {/* Subscription card */}
          <div className="space-y-2.5">
            <div className="rounded-m border border-line bg-surface p-3 text-[12px]">
              <div className="font-mono text-[10px] uppercase tracking-[0.06em] text-ink-3">
                {SHOP_META.plan}
              </div>
              <p className="mt-1 leading-[1.4] text-ink-2">{SHOP_META.planNote}</p>
              <button
                type="button"
                onClick={() => handleNav("settings")}
                className="mt-2 font-mono text-[11px] text-accent hover:underline"
              >
                Manage plan
              </button>
            </div>
            <Link
              href="/"
              className="flex h-9 w-full items-center justify-center gap-2 rounded-m border border-line-strong bg-surface font-mono text-[11px] uppercase tracking-[0.04em] text-ink-2 transition-colors hover:border-accent hover:text-accent"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Landing</span>
            </Link>
          </div>
        </aside>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <div
              className="fixed inset-0 bg-black/70"
              onClick={() => setMobileMenuOpen(false)}
            />
            <aside className="relative z-10 flex w-[260px] flex-col justify-between border-r border-line bg-bg-deep p-4">
              <div>
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-m bg-accent font-display text-[12px] font-bold text-bg">
                      {SHOP_META.initials}
                    </div>
                    <div>
                      <div className="text-[14px] font-medium text-ink">
                        {SHOP_META.name}
                      </div>
                      <div className="font-mono text-[10px] uppercase text-ink-3">
                        {SHOP_META.location}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    aria-label="Close menu"
                    className="rounded-s p-1 text-ink-2 hover:text-ink"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                <nav className="space-y-4">
                  {navGroups.map((grp) => (
                    <div key={grp.group}>
                      <div className="mb-1 px-2 font-mono text-[10px] uppercase tracking-[0.08em] text-ink-3">
                        {grp.group}
                      </div>
                      <ul className="space-y-1">
                        {grp.items.map((item) => (
                          <li key={item.key}>
                            <button
                              type="button"
                              onClick={() => handleNav(item.key)}
                              className={`flex w-full items-center justify-between rounded-m px-2.5 py-2 text-[14px] ${
                                activeView === item.key
                                  ? "bg-surface-2 font-medium text-ink"
                                  : "text-ink-2"
                              }`}
                            >
                              <span className="flex items-center gap-2.5">
                                {item.icon}
                                <span>{item.label}</span>
                              </span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </nav>
              </div>
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="flex h-10 w-full items-center justify-center gap-2 rounded-m border border-accent/40 bg-accent-dim font-mono text-[11px] font-medium uppercase tracking-[0.04em] text-accent"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Back to Landing</span>
              </Link>
            </aside>
          </div>
        )}

        {/* Right workspace */}
        <div className="flex flex-1 flex-col overflow-hidden bg-bg">
          {/* Top toolbar */}
          <header className="flex flex-wrap items-center justify-between gap-2.5 border-b border-line px-4 py-3 md:px-6">
            <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open navigation"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-m border border-line bg-surface text-ink-2 lg:hidden"
              >
                <Menu className="h-4 w-4" />
              </button>
              <Link
                href="/"
                className="hidden h-8 shrink-0 items-center gap-1.5 rounded-m border border-accent/40 bg-accent-dim px-3 font-mono text-[11px] font-medium uppercase tracking-[0.04em] text-accent transition-colors hover:bg-accent hover:text-bg sm:inline-flex"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Back to Landing</span>
              </Link>
              <h1 className="truncate font-display text-[17px] font-semibold tracking-[-0.02em] text-ink sm:text-[20px]">
                {VIEW_TITLES[activeView]}
              </h1>
            </div>

            <div className="relative order-3 w-full sm:order-2 sm:w-auto sm:min-w-[260px] md:min-w-[340px]">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-3" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search medicine, brand, generic or scan barcode..."
                className="h-9 w-full rounded-m border border-line bg-surface pl-9 pr-3 text-[13px] text-ink placeholder:text-ink-3 focus:border-accent focus:outline-none"
              />
            </div>

            <div className="order-2 flex shrink-0 items-center gap-2 sm:order-3 sm:gap-2.5">
              <button
                type="button"
                onClick={toggleOffline}
                className={`inline-flex h-8 items-center gap-1.5 rounded-s border px-2 font-mono text-[10px] uppercase tracking-[0.06em] transition-colors sm:px-2.5 sm:text-[11px] ${
                  isOffline
                    ? "border-warn/40 bg-warn/10 text-warn"
                    : "border-accent/30 bg-accent-dim text-accent"
                }`}
                title="Toggle offline counter mode"
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isOffline ? "bg-warn" : "bg-accent"
                  }`}
                />
                <span className="sm:hidden">{isOffline ? "OFFLINE" : "SYNCED"}</span>
                <span className="hidden sm:inline">
                  {isOffline ? "OFFLINE · LOCAL" : "ONLINE · SYNCED"}
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleNav("alerts")}
                aria-label="View alerts"
                className="relative inline-flex h-8 w-8 items-center justify-center rounded-m border border-line bg-surface text-ink-2 hover:text-ink"
              >
                <Bell className="h-4 w-4" />
              </button>

              <div className="flex h-8 w-8 items-center justify-center rounded-m bg-accent font-mono text-[11px] font-medium text-bg">
                {SHOP_META.cashierInitials}
              </div>
            </div>
          </header>

          {/* Main scrollable view */}
          <main className="flex-1 overflow-y-auto p-4 md:p-6">{children}</main>
        </div>
      </div>

      {/* Live toast */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 rounded-m border border-accent/40 bg-surface px-4 py-2.5 font-mono text-[12px] text-ink"
          style={{ boxShadow: "0 12px 32px rgba(0,0,0,0.5)" }}
        >
          <span className="mr-2 inline-block h-2 w-2 rounded-full bg-accent" />
          {toast}
        </div>
      )}
    </div>
  );
}
