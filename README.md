# MediMo — Your Offline Prescription Companion

**Team EURUS** · Team Code: `AM26-0269` · Track: **Medical & Healthcare** · **UN SDG 3, Target 3.8**  
Submitted for **Aethermind 2026 National Innovation Challenge** (BRAC University Computer Club).

---

## Overview

MediMo is an offline-first prescription companion and pharmacy counter system built for Bangladesh:

1. **Patient App (Free forever):** Photographs a handwritten prescription, extracts medicine lines on-device, runs deterministic safety checks against a local Bangladeshi medicine registry (duplicate generics, drug–drug interactions, dose range), requires human confirmation, and explains every confirmed medicine in plain **Bangla and English** with offline dose reminders.
2. **MediMo Pharmacy OS (`/pharmacy`, Paid B2B subscription):** Counter-top software for independent retail pharmacies. Scans a prescription in 1.8 s, matches against live batch inventory, holds duplicate generics out of the bill, surfaces same-generic brand swaps for explicit pharmacist confirmation, and generates demand-driven reorder alerts and purchase orders.

## Round 1 Scope (Static Frontend Prototype)

Per Aethermind 2026 Rulebook §3.2 & §5.3, this Round 1 repository contains **only the static Next.js 14 frontend prototype (`output: 'export'`) and documentation**. There is no backend, database, API key, or network `fetch()` in the demo flow.

### Routes
- `/` — Product landing page with live HTML/CSS `ScanPhone` + `AsciiRx` hero, sourced Bangladesh stats, 7-screen iOS patient app gallery, Pharmacy OS preview, B2B pricing, and SDG 3.8 impact.
- `/pharmacy` — Interactive click-through **MediMo Pharmacy OS** (`Point of Sale`, `Inventory`, `Alerts & Reorders`, `Dashboard`, `Prescriptions`, `Suppliers`, `Reports`, `Settings`) backed by shared client state in `data/demo.ts`.

## Local Development

```bash
npm install
npm run dev
```

Static export:

```bash
npm run build
```

## AI & Third-Party Tools Disclosure (Rulebook §7.2)

- **UI/Frontend Development Assistance:** AI coding assistants were used to help scaffold Next.js components and Tailwind CSS layout.
- **Icons & Fonts:** `lucide-react`, `Space Grotesk`, `Inter`, `JetBrains Mono`, and `Hind Siliguri` (self-hosted via `next/font/google`).

## Team EURUS

- **Nishad Mahmud Opu** — Team Lead
- **Shahriar Ahmed** — Member
- **Iftekhar Rahman** — Member
- **Md Saiful Islam** — Member
