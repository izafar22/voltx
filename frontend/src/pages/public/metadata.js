import { vehicleGuides } from "./vehicleGuides";
export const publicPageMeta = {
  "/nexon-ev-charger-repair": [
    "Tata Nexon EV Charger – Repair & Diagnosis",
    "Replacing your Tata Nexon EV charger? Compare repair and replacement options. RushX offers diagnosis, upfront repair estimates and free pickup in Delhi NCR.",
  ],
  "/": [
    "Transparent EV charger repair in Delhi NCR",
    "RushX assesses your EV charger, explains the findings and quotation, and seeks approval before repair—with clear progress updates throughout the repair lifecycle.",
  ],
  ...Object.fromEntries(vehicleGuides.map(g => [g.path, [g.name + " Charger – Repair & Diagnosis", g.description]])),
  "/services": [
    "Transparent EV charger repair in Delhi NCR",
    "Charger repair for electric scooters, e-rickshaws and cars in Delhi NCR. Inspection, repair approval and free pickup arranged with RushX.",
  ],
  "/how-it-works": [
    "How EV charger repair works in Delhi NCR",
    "Follow RushX's transparent EV charger repair system in Delhi NCR: inspection acceptance, diagnosis, estimate approval, testing, payment and return milestones.",
  ],
  "/about": [
    "About our repair-first mission",
    "Meet RushX, an independent multi-brand EV charger repair enquiry and electronics service. Repair when possible. Replace when necessary.",
  ],
  "/faq": [
    "Repair questions, answered",
    "Learn about RushX repair eligibility, coverage, courier enquiries, quotations and service terms before requesting an assessment.",
  ],
  "/privacy-policy": [
    "Privacy Policy",
    "Learn how RushX handles information used for accounts, charger repairs, service updates and support requests.",
  ],
  "/data-deletion": [
    "Data-deletion Instructions",
    "Learn how to ask RushX to review or delete information associated with your account or charger repair.",
  ],
};

export const publicPageRobots = { ...Object.fromEntries(vehicleGuides.map(g => [g.path, "index,follow"])), "/nexon-ev-charger-repair": "index,follow" };
