export type RxLineStatus = "added" | "duplicate" | "low-stock" | "swap-offered" | "swap-confirmed";

export interface DemoRxLine {
  id: string;
  brand: string;
  generic: string;
  strength: string;
  form: "tab" | "cap";
  dose: string;
  days: number;
  confidence: number;
  prescribedQty: number;
  stockMatchBrand: string;
  stockQty: number;
  unitPrice: number;
  status: RxLineStatus;
  note?: string;
  swapBrand?: string;
  swapPrice?: number;
}

export interface InventoryBatch {
  id: string;
  medicine: string;
  generic: string;
  category: "Analgesic" | "Gastric" | "Antihistamine" | "ORS";
  supplier: "Beximco" | "Square" | "Renata" | "Incepta" | "SMC";
  batch: string;
  expiry: string;
  unitPrice: number;
  stock: number;
  maxBar: number;
  reorderAt: number;
  status: "In stock" | "Low stock" | "Out of stock" | "Expiring soon";
}

export interface QuickAddItem {
  id: string;
  name: string;
  generic: string;
  unitPrice: number;
  unitLabel: string;
  stock: number;
}

export interface PharmacyAlert {
  id: string;
  severity: "warn" | "danger" | "ok";
  timeAgo: string;
  title: string;
  detail: string;
  primaryAction: string;
  secondaryAction: string;
  dismissed?: boolean;
  actioned?: boolean;
}

export interface PurchaseOrderLine {
  id: string;
  name: string;
  qty: number;
  unitCost: number;
}

export interface RecentScanRow {
  time: string;
  invoice: string;
  lines: number;
  flags: ("Duplicate" | "Swap" | "Low stock" | "Clean")[];
  total: number;
  payment: "Cash" | "bKash" | "Card" | "Due";
}

export interface DayBar {
  day: string;
  amount: number;
  isToday?: boolean;
}

export interface AppScreenMeta {
  step: number;
  key: string;
  label: string;
  title: string;
  caption: string;
  src: string;
  alt: string;
}

export const SHOP_META = {
  name: "Rahman Pharmacy",
  initials: "RP",
  location: "Zindabazar · Sylhet",
  cashier: "Arif R.",
  cashierInitials: "AR",
  counter: "Counter 1",
  shift: "Day",
  doctor: "Dr. R. Karim, MBBS · Reg 44-2210",
  plan: "MEDIMO PHARMACY PRO",
  planNote: "Subscription active. Renews 1 Jan 2027.",
  skuSummary: "1,284 SKUs · STOCK VALUE ৳4,12,300 · UPDATED LIVE",
};

export const INITIAL_RX_LINES: DemoRxLine[] = [
  {
    id: "rx-napa",
    brand: "Napa 500 mg",
    generic: "Paracetamol",
    strength: "500 mg",
    form: "tab",
    dose: "1+0+1",
    days: 5,
    confidence: 98,
    prescribedQty: 10,
    stockMatchBrand: "Napa",
    stockQty: 240,
    unitPrice: 1.2,
    status: "added",
  },
  {
    id: "rx-ace",
    brand: "Ace 500 mg",
    generic: "Paracetamol",
    strength: "500 mg",
    form: "tab",
    dose: "1+0+1",
    days: 5,
    confidence: 96,
    prescribedQty: 10,
    stockMatchBrand: "Same generic as Napa",
    stockQty: 0,
    unitPrice: 1.2,
    status: "duplicate",
    note: "Removed · duplicate of Napa, customer informed",
  },
  {
    id: "rx-seclo",
    brand: "Omeprazole 20 mg",
    generic: "Omeprazole",
    strength: "20 mg",
    form: "cap",
    dose: "1+0+0",
    days: 14,
    confidence: 88,
    prescribedQty: 14,
    stockMatchBrand: "Seclo 20",
    stockQty: 6,
    unitPrice: 5,
    status: "low-stock",
    note: "Only 6 in stock · selling full course from 2 batches",
  },
  {
    id: "rx-cetirizine",
    brand: "Cetirizine 10 mg",
    generic: "Cetirizine",
    strength: "10 mg",
    form: "tab",
    dose: "0+0+1",
    days: 10,
    confidence: 61,
    prescribedQty: 10,
    stockMatchBrand: "Alatrol",
    stockQty: 0,
    unitPrice: 1.5,
    status: "swap-offered",
    swapBrand: "Cetriz",
    swapPrice: 1.5,
    note: "Brand swap: Alatrol → Cetriz · same generic · pharmacist confirmed",
  },
];

export const QUICK_ADD_ITEMS: QuickAddItem[] = [
  { id: "qa-napa", name: "Napa 500", generic: "Paracetamol", unitPrice: 1.2, unitLabel: "tab", stock: 240 },
  { id: "qa-seclo", name: "Seclo 20", generic: "Omeprazole", unitPrice: 5, unitLabel: "cap", stock: 132 },
  { id: "qa-histacin", name: "Histacin", generic: "Chlorpheniramine", unitPrice: 1.5, unitLabel: "tab", stock: 96 },
  { id: "qa-orsaline", name: "Orsaline-N", generic: "Oral saline", unitPrice: 12, unitLabel: "pc", stock: 58 },
  { id: "qa-maxpro", name: "Maxpro 20", generic: "Esomeprazole", unitPrice: 7, unitLabel: "tab", stock: 210 },
  { id: "qa-napa-ext", name: "Napa Extend", generic: "Paracetamol", unitPrice: 2, unitLabel: "tab", stock: 175 },
  { id: "qa-fexo", name: "Fexo 120", generic: "Fexofenadine", unitPrice: 8, unitLabel: "tab", stock: 84 },
  { id: "qa-sergel", name: "Sergel 20", generic: "Esomeprazole", unitPrice: 6, unitLabel: "cap", stock: 149 },
];

export const INITIAL_INVENTORY: InventoryBatch[] = [
  {
    id: "inv-napa",
    medicine: "Napa 500 mg",
    generic: "Paracetamol",
    category: "Analgesic",
    supplier: "Beximco",
    batch: "B-2214",
    expiry: "Feb 2027",
    unitPrice: 1.2,
    stock: 240,
    maxBar: 250,
    reorderAt: 80,
    status: "In stock",
  },
  {
    id: "inv-seclo",
    medicine: "Seclo 20 mg",
    generic: "Omeprazole",
    category: "Gastric",
    supplier: "Square",
    batch: "S-0917",
    expiry: "Aug 2026",
    unitPrice: 5.0,
    stock: 132,
    maxBar: 200,
    reorderAt: 60,
    status: "In stock",
  },
  {
    id: "inv-omep-bulk",
    medicine: "Omeprazole 20 mg (bulk)",
    generic: "Omeprazole",
    category: "Gastric",
    supplier: "Incepta",
    batch: "O-3310",
    expiry: "Mar 2026",
    unitPrice: 4.6,
    stock: 6,
    maxBar: 150,
    reorderAt: 100,
    status: "Low stock",
  },
  {
    id: "inv-alatrol",
    medicine: "Alatrol 10 mg",
    generic: "Cetirizine",
    category: "Antihistamine",
    supplier: "Square",
    batch: "A-1102",
    expiry: "Nov 2026",
    unitPrice: 1.5,
    stock: 0,
    maxBar: 100,
    reorderAt: 50,
    status: "Out of stock",
  },
  {
    id: "inv-histacin",
    medicine: "Histacin 4 mg",
    generic: "Chlorpheniramine",
    category: "Antihistamine",
    supplier: "Beximco",
    batch: "H-0871",
    expiry: "Jan 2026",
    unitPrice: 1.0,
    stock: 96,
    maxBar: 150,
    reorderAt: 40,
    status: "Expiring soon",
  },
  {
    id: "inv-maxpro",
    medicine: "Maxpro 20 mg",
    generic: "Esomeprazole",
    category: "Gastric",
    supplier: "Renata",
    batch: "M-5520",
    expiry: "Jun 2027",
    unitPrice: 7.0,
    stock: 210,
    maxBar: 250,
    reorderAt: 80,
    status: "In stock",
  },
  {
    id: "inv-fexo",
    medicine: "Fexo 120 mg",
    generic: "Fexofenadine",
    category: "Antihistamine",
    supplier: "Square",
    batch: "F-2290",
    expiry: "Sep 2026",
    unitPrice: 8.0,
    stock: 84,
    maxBar: 150,
    reorderAt: 60,
    status: "In stock",
  },
  {
    id: "inv-orsaline",
    medicine: "Orsaline-N",
    generic: "Oral saline",
    category: "ORS",
    supplier: "SMC",
    batch: "OR-771",
    expiry: "Dec 2026",
    unitPrice: 12.0,
    stock: 58,
    maxBar: 150,
    reorderAt: 100,
    status: "Low stock",
  },
];

export const INITIAL_ALERTS: PharmacyAlert[] = [
  {
    id: "al-omep",
    severity: "warn",
    timeAgo: "2H AGO",
    title: "Omeprazole 20 mg runs out tomorrow",
    detail: "6 capsules left at today's demand (14/day from scanned prescriptions). Reorder point was 100.",
    primaryAction: "Create purchase order",
    secondaryAction: "Snooze",
  },
  {
    id: "al-cet",
    severity: "danger",
    timeAgo: "YDAY",
    title: "Cetirizine 10 mg out of stock",
    detail: "3 customers turned away this week (2 via prescription scans). Same-generic brand Cetriz is available at Renata depot.",
    primaryAction: "Order Cetriz × 200",
    secondaryAction: "Dismiss",
  },
  {
    id: "al-histacin",
    severity: "warn",
    timeAgo: "YDAY",
    title: "Histacin batch H-0871 expires in 38 days",
    detail: "96 tablets in stock. Suggested: move to front shelf + 10% discount, or return to supplier by 20 Dec.",
    primaryAction: "Apply discount",
    secondaryAction: "Start return",
  },
  {
    id: "al-demand",
    severity: "ok",
    timeAgo: "MON",
    title: "Demand signal: Paracetamol up 38%",
    detail: "Seasonal fever in Sylhet. Suggested: raise Napa reorder point from 200 to 300 for December.",
    primaryAction: "Apply suggestion",
    secondaryAction: "Dismiss",
  },
];

export const INITIAL_PO_LINES: PurchaseOrderLine[] = [
  { id: "po-omep", name: "Omeprazole 20 mg × 200 cap", qty: 200, unitCost: 4.6 },
  { id: "po-cetriz", name: "Cetriz 10 mg × 200 tab", qty: 200, unitCost: 1.5 },
  { id: "po-napa", name: "Napa 500 mg × 500 tab", qty: 500, unitCost: 1.2 },
  { id: "po-ors", name: "Orsaline-N × 100 pc", qty: 100, unitCost: 12.0 },
];

export const INITIAL_KPIS = {
  salesToday: 8430,
  scansToday: 47,
  savedBySwaps: 615,
  swapCountToday: 5,
  openAlerts: 2,
};

export const SEVEN_DAY_BARS: DayBar[] = [
  { day: "SAT", amount: 4820 },
  { day: "SUN", amount: 6140 },
  { day: "MON", amount: 5390 },
  { day: "TUE", amount: 7420 },
  { day: "WED", amount: 6680 },
  { day: "THU", amount: 8160 },
  { day: "FRI", amount: 8430, isToday: true },
];

export const TOP_SELLERS_TODAY = [
  { rank: 1, name: "Napa 500 mg", amount: 1860 },
  { rank: 2, name: "Seclo 20 mg", amount: 1240 },
  { rank: 3, name: "Orsaline-N", amount: 864 },
  { rank: 4, name: "Maxpro 20 mg", amount: 735 },
  { rank: 5, name: "Fexo 120 mg", amount: 640 },
];

export const INITIAL_RECENT_SCANS: RecentScanRow[] = [
  {
    time: "17:26",
    invoice: "INV-0246",
    lines: 3,
    flags: ["Clean"],
    total: 212,
    payment: "bKash",
  },
  {
    time: "17:03",
    invoice: "INV-0245",
    lines: 6,
    flags: ["Low stock"],
    total: 486,
    payment: "Cash",
  },
  {
    time: "16:48",
    invoice: "INV-0244",
    lines: 2,
    flags: ["Clean"],
    total: 64,
    payment: "Card",
  },
];

export const APP_SCREEN_GALLERY: AppScreenMeta[] = [
  {
    step: 1,
    key: "scan",
    label: "Scan",
    title: "Capture on-device",
    caption: "Camera viewfinder reads handwritten prescriptions locally — zero upload, zero internet required.",
    src: "/screens/app/ai-ios-1-scan.png",
    alt: "MediMo patient app Scan screen with offline indicator and camera viewfinder",
  },
  {
    step: 2,
    key: "detected",
    label: "Detected",
    title: "Line-by-line extraction",
    caption: "Each brand, strength, and dose string (1+0+1) is extracted with a confidence score; unclear lines are flagged.",
    src: "/screens/app/ai-ios-2-detected.png",
    alt: "MediMo patient app Detected lines screen showing confidence scores",
  },
  {
    step: 3,
    key: "verify",
    label: "Safety checks",
    title: "Deterministic rules catch duplicates",
    caption: "Local registry check flags Napa and Ace as the same Paracetamol 500 mg generic before anything is taken.",
    src: "/screens/app/ai-ios-3-verification.png",
    alt: "MediMo patient app Verification screen catching Napa and Ace duplicate generic",
  },
  {
    step: 4,
    key: "confirm",
    label: "Confirm",
    title: "Human confirmation gate",
    caption: "Nothing enters the schedule until a human confirms. Duplicate lines default to Skip; unclear lines wait.",
    src: "/screens/app/ai-ios-4-confirm.png",
    alt: "MediMo patient app Confirmation gate screen",
  },
  {
    step: 5,
    key: "explain",
    label: "Explanation",
    title: "Plain English + বাংলা side by side",
    caption: "Confirmed medicines explained in clear Bangla and English with exact template-rendered doses.",
    src: "/screens/app/ai-ios-5-explanation.png",
    alt: "MediMo patient app Explanation screen in English and Bangla",
  },
  {
    step: 6,
    key: "checkins",
    label: "Check-ins",
    title: "Daily adherence & doctor brief",
    caption: "Track doses taken offline and generate an on-device summary brief for follow-up visits.",
    src: "/screens/app/ai-ios-6-checkins.png",
    alt: "MediMo patient app Check-ins and course progress screen",
  },
  {
    step: 7,
    key: "reminder",
    label: "Reminders",
    title: "Offline dose alerts",
    caption: "Local notifications fire on time in airplane mode so elderly patients never miss a dose.",
    src: "/screens/app/ai-ios-7-reminder.png",
    alt: "MediMo patient app Offline Reminders screen",
  },
];
