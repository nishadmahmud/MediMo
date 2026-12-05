export const MARQUEE_ITEMS = [
  "OFFLINE-FIRST",
  "BANGLA + ENGLISH",
  "NO SERVER IN LOOP",
  "PHARMACY COUNTER READY",
  "SDG 3.8",
];

export const SOURCED_STATS = [
  {
    value: ">50%",
    label: "Handwritten outpatient prescriptions illegible; 43.8% missing strength",
    source: "Study of 900 prescriptions across five cities in Bangladesh",
  },
  {
    value: "25.3%",
    label: "Prescriptions containing a drug–drug interaction risk",
    source: "BRAC University study on outpatient prescriptions",
  },
  {
    value: "420K+",
    label: "~120,000 registered pharmacies + ~300,000 informal drug shops",
    source: "Bangladesh retail pharmacy & drug-shop footprint",
  },
  {
    value: "~$3.5B",
    label: "Domestic pharmaceutical market serving 170M+ citizens",
    source: "Bangladesh pharmaceutical industry estimate",
  },
];

export const PATIENT_STEPS = [
  {
    step: "01",
    title: "Scan offline",
    body: "Point the phone camera at any handwritten prescription. Line detection and text reading run completely on-device.",
    meta: "0 PACKETS SENT",
  },
  {
    step: "02",
    title: "Verify by rules",
    body: "Deterministic checks against the local Bangladeshi registry flag duplicate generics, interactions, and unclear lines.",
    meta: "3 PASSED · 2 FLAGGED",
  },
  {
    step: "03",
    title: "Human confirm gate",
    body: "Nothing becomes a schedule until the patient or pharmacist taps Keep. Unclear lines are never guessed.",
    meta: "EXACT DOSE LOCKED",
  },
  {
    step: "04",
    title: "Understand in বাংলা",
    body: "Plain-language instructions in Bangla and English with offline reminders so every family caregiver can follow safely.",
    meta: "জ্বরের ও ব্যথার জন্য · ১+০+১",
  },
];

export const PHARMACY_FLOW_STEPS = [
  {
    step: "01",
    title: "Scan once at the counter",
    body: "Same on-device engine reads Dr. R. Karim's prescription in 1.8 seconds—even when counter internet drops.",
  },
  {
    step: "02",
    title: "Match against live shelf stock",
    body: "Napa 500 mg (240 in stock) and Seclo 20 (6 left, split across 2 batches) enter the invoice automatically.",
  },
  {
    step: "03",
    title: "Hold duplicate generics",
    body: "Ace 500 mg is caught as a Paracetamol duplicate of Napa, held out of the bill, and flagged for the customer.",
  },
  {
    step: "04",
    title: "Confirm same-generic swaps",
    body: "When Alatrol 10 mg is out of stock, MediMo surfaces Cetriz 10 mg. Swaps happen only on the pharmacist's explicit confirm tap.",
  },
];

export const PRICING_TIERS = {
  patients: {
    label: "FOR PATIENTS & CAREGIVERS",
    price: "Free, forever",
    note: "No ads, no data selling, no internet required.",
    features: [
      "Offline prescription scan on 4 GB Android phones",
      "Duplicate-generic & interaction safety flags",
      "Side-by-side Bangla + English plain explanations",
      "Offline dose reminders & doctor-ready brief",
    ],
  },
  pharmacies: {
    label: "FOR RETAIL PHARMACIES",
    price: "Paid subscription",
    note: "Pricing announced at launch — talk to the team",
    features: [
      "Counter POS with 1.8 s prescription-to-invoice build",
      "Batch-aware inventory & expiry tracking",
      "Demand-driven stock alerts & auto-built POs",
      "Same-generic swap logging & daily sales dashboard",
    ],
  },
};

export const SDG_CONTENT = {
  target: "3.8",
  headline: "UN SDG 3, Target 3.8 — Universal Health Coverage",
  body: "Access to safe, effective, quality and affordable essential medicines for all. MediMo pairs free patient safety with sustainable pharmacy counter software.",
  measurables: [
    { label: "VERIFIED-MEDICINE RATE", value: "Deterministic registry match" },
    { label: "OFFLINE EXPLANATIONS", value: "Zero data cost · Bangla + English" },
    { label: "PHARMACIES ONBOARDED", value: "Counter POS + stock-out recovery" },
  ],
};

export const TEAM_MEMBERS = [
  { name: "Nishad Mahmud Opu", role: "Team Lead & Architecture" },
  { name: "Shahriar Ahmed", role: "Member" },
  { name: "Iftekhar Rahman", role: "Member" },
  { name: "Md Saiful Islam", role: "Member" },
];
