import type { InfoPageContent } from "@/lib/types";

export const experts: InfoPageContent = {
  path: "/experts",
  navLabel: "Our experts",
  cardSummary: "Meet the fertility specialists, embryologist and anaesthesiologist who guide your care.",
  updated: "2026-11-30",
  meta: {
    title: "Our Fertility Experts in Kathmandu | Alchemy IVF",
    description:
      "Meet the Alchemy IVF team in Kathmandu: IVF specialist, reproductive medicine and embryology expert, clinical embryologist and anaesthesiologist.",
    canonical: "/experts",
  },
  eyebrow: "The Alchemy IVF team",
  title: "Our Fertility Experts",
  intro:
    "Fertility treatment brings together several specialists. At Alchemy IVF, your care is guided by an IVF specialist, a specialist in reproductive medicine and embryology, a clinical embryologist and an anaesthesiologist, working together so each step of your treatment is in experienced hands.",
  sections: [
    {
      id: "roles",
      heading: "Who does what in your treatment",
      table: {
        columns: ["Role", "What they do for you"],
        rows: [
          ["IVF specialist", "Assesses both partners, chooses the treatment and medicine plan, monitors the cycle and performs egg retrieval and embryo transfer."],
          ["Reproductive medicine and embryology", "Brings together the clinical and laboratory sides of treatment, from diagnosis to embryo development."],
          ["Clinical embryologist", "Works in the IVF lab: prepares sperm, fertilises eggs by IVF or ICSI, grows and grades embryos, and freezes them where permitted."],
          ["Anaesthesiologist", "Keeps you safe and comfortable under sedation or anaesthesia during egg retrieval and surgical procedures."],
        ],
      },
    },
    {
      id: "consult",
      heading: "Consult our team",
      paragraphs: [
        "Your first consultation is free and confidential. Share your reports with us and we will arrange for the right expert to review them. [Request a call back](/contact).",
      ],
    },
  ],
  related: ["/about", "/treatments/ivf", "/treatments"],
};
