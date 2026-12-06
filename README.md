# MediMo — Your Offline Prescription Companion

**Team EURUS** · Aethermind 2026 · Track: Medical and Healthcare · Team code: AM26-0269

MediMo turns a handwritten prescription into a checked, plain-language medicine plan — fully offline, in English and Bangla. At the pharmacy counter, the same scan builds the bill from what is actually in stock.

## The problem

- Over 50% of handwritten outpatient prescriptions in Bangladesh were rated illegible in a 900-prescription audit across five cities; 43.8% were missing the dose strength.
- 25.3% of prescriptions in a BRAC University study contained at least one drug–drug interaction.
- Most patients read Bangla; most prescriptions are handwritten in English. The pharmacist has seconds per patient to catch the difference.

## How it works

**For patients (free app)**
1. **Scan** — photograph the prescription; reading happens on the phone itself.
2. **Verify** — every line is matched to a local medicine database and checked by fixed safety rules: duplicate generics (for example Napa and Ace, both paracetamol), interactions, dose range. Anything unclear is marked unclear, never guessed.
3. **Confirm** — a human confirms every line before anything is explained.
4. **Understand** — plain-language schedule in Bangla or English, with dose reminders and a doctor brief.

**For pharmacies (subscription counter system)**
1. Scan the prescription once at the counter.
2. Each line is matched to live stock; the cart builds itself from what is on the shelf.
3. Duplicates are held out, low-stock lines warn before they are sold, and an out-of-stock brand can be swapped for the same medicine from another brand, confirmed by the pharmacist.
4. The sale updates inventory instantly; stock alerts fire before a fast-moving medicine runs out.

## Live links

- **Website:** https://medimo.eurus.studio/
- **Pitch deck (PDF):** https://drive.google.com/file/d/1ncdhrFa4eLOry8v5TkOVh4PcTPiiI7jB/view?usp=sharing
- **Video pitch:** https://youtu.be/Y5hqlyCebBk

## Repository status

This repository currently contains the **static frontend mockup and documentation only**, as required by the Aethermind 2026 Round 1 rules. The product build (on-device reading, local medicine database, pharmacy system) is scheduled for the 11–20 December build window if selected for the Top 50.

## SDG alignment

MediMo maps to **UN Sustainable Development Goal 3, Target 3.8** — access to safe, effective, quality and affordable essential medicines for all. We measure it directly: verification rate, flag resolution, and counter time saved.

## Team EURUS

| Member | Role |
| --- | --- |
| Nishad Mahmud Opu | Lead, product and frontend |
| Shahriar Ahmed | Team member |
| Iftekhar Rahman | Team member |
| Md Saiful Islam | Team member |

Sylhet Engineering College, Sylhet, Bangladesh.

## License

MIT — see `LICENSE`.

---

## Local Development & Static Build

### Routes
- `/` — Product landing page with live prescription scan preview, sourced Bangladesh stats, 7-screen mobile app showcase, Pharmacy OS preview, pricing, and SDG 3.8 impact.
- `/pharmacy` — Interactive click-through **MediMo Pharmacy OS** (`Point of Sale`, `Inventory`, `Alerts & Reorders`, `Dashboard`, `Prescriptions`, `Suppliers`, `Reports`, `Settings`).

### Commands

```bash
npm install
npm run dev
```

Static export:

```bash
npm run build
```

## AI tools and third-party services (Aethermind 7.2 disclosure)

- Patient app visuals in the pitch deck are AI-generated concept renders and are labelled as such in the deck.
- The pitch video narration is AI text-to-speech audio.
- AI coding assistance was used while building this frontend prototype.
- This repository is a static frontend mockup built with HTML, CSS and JavaScript. The live prototype at medimo.eurus.studio is built with Next.js and React.
- **Icons & Fonts:** `lucide-react`, `Space Grotesk`, `Inter`, `JetBrains Mono`, and `Hind Siliguri` (self-hosted via `next/font/google`).
