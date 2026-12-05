"use client";

import React, { Suspense, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import {
  PharmacyStoreProvider,
  PharmacyViewKey,
  usePharmacyStore,
} from "@/components/pharmacy/PharmacyContext";
import { PharmacyShell } from "@/components/pharmacy/PharmacyShell";
import { PosView } from "@/components/pharmacy/PosView";
import { InventoryView } from "@/components/pharmacy/InventoryView";
import { AlertsView } from "@/components/pharmacy/AlertsView";
import { DashboardView } from "@/components/pharmacy/DashboardView";
import {
  PrescriptionsView,
  ReportsView,
  SettingsView,
  SuppliersView,
} from "@/components/pharmacy/StubViews";

const VALID_VIEWS: PharmacyViewKey[] = [
  "dashboard",
  "pos",
  "prescriptions",
  "inventory",
  "alerts",
  "suppliers",
  "reports",
  "settings",
];

function PharmacyViewRouter() {
  const searchParams = useSearchParams();
  const { activeView, setActiveView } = usePharmacyStore();

  useEffect(() => {
    const viewParam = searchParams.get("view") as PharmacyViewKey | null;
    if (viewParam && VALID_VIEWS.includes(viewParam)) {
      setActiveView(viewParam);
    }
  }, [searchParams, setActiveView]);

  return (
    <PharmacyShell>
      {activeView === "pos" && <PosView />}
      {activeView === "inventory" && <InventoryView />}
      {activeView === "alerts" && <AlertsView />}
      {activeView === "dashboard" && <DashboardView />}
      {activeView === "prescriptions" && <PrescriptionsView />}
      {activeView === "suppliers" && <SuppliersView />}
      {activeView === "reports" && <ReportsView />}
      {activeView === "settings" && <SettingsView />}
    </PharmacyShell>
  );
}

export default function PharmacyPage() {
  return (
    <PharmacyStoreProvider initialView="pos">
      <Suspense
        fallback={
          <div className="min-h-screen bg-bg-deep p-8 font-mono text-[12px] text-ink-3">
            Loading MediMo Pharmacy OS...
          </div>
        }
      >
        <PharmacyViewRouter />
      </Suspense>
    </PharmacyStoreProvider>
  );
}
