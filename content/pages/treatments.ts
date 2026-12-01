import type { InfoPageContent } from "@/lib/types";

export const treatments: InfoPageContent = {
  path: "/treatments",
  navLabel: "Treatments",
  cardSummary: "Every fertility treatment we guide couples through, compared side by side.",
  updated: "2026-11-30",
  medical: true,
  meta: {
    title: "Fertility Treatments in Nepal: IVF, ICSI, IUI & More | Alchemy IVF",
    description:
      "Compare fertility treatments available in Kathmandu: IVF, ICSI, IUI, fertility tests, laparoscopy and hysteroscopy. Find out which may suit you, with expert guidance.",
    canonical: "/treatments",
  },
  eyebrow: "Fertility treatments in Kathmandu, Nepal",
  title: "Fertility Treatments We Guide You Through",
  intro:
    "Alchemy IVF helps couples in Kathmandu and from abroad find the right fertility treatment, from the first tests to IVF. The main options are fertility testing, ovulation support, IUI, IVF, ICSI and keyhole surgery such as laparoscopy and hysteroscopy. Which one is right depends on the cause of infertility, the woman's age and how long you have been trying.",
  facts: [
    { label: "Options", value: "Fertility tests, IUI, IVF, ICSI, laparoscopy and hysteroscopy" },
    { label: "First step", value: "A free, confidential consultation" },
    { label: "Where", value: "Kathmandu, Nepal" },
    { label: "Who we help", value: "Couples from across Nepal and abroad" },
  ],
  sections: [
    {
      id: "compare",
      heading: "Fertility treatments compared",
      table: {
        columns: ["Treatment", "What it is", "Often suitable for", "Time per cycle"],
        rows: [
          ["[Fertility tests](/treatments/fertility-testing)", "Tests for both partners to find the cause", "Every couple, as the first step", "1–4 weeks"],
          ["[IUI](/treatments/iui)", "Prepared sperm placed in the uterus at ovulation", "Mild male factor, ovulation problems, unexplained infertility", "About 4 weeks"],
          ["[IVF](/treatments/ivf)", "Eggs fertilised in the lab, embryo transferred", "Blocked tubes, endometriosis, low egg reserve, failed IUI", "About 4–6 weeks"],
          ["[ICSI](/treatments/icsi)", "One sperm injected into each egg during IVF", "Low sperm count or movement, past fertilisation failure", "About 4–6 weeks"],
          ["[Laparoscopy & hysteroscopy](/treatments/laparoscopy-hysteroscopy)", "Keyhole procedures to find and fix problems", "Endometriosis, tube damage, fibroids, polyps", "Single procedure"],
        ],
      },
    },
    {
      id: "choosing",
      heading: "How the right treatment is chosen",
      steps: [
        { title: "Test both partners", text: "A full picture of egg reserve, ovulation, tubes, uterus and sperm comes first. See [fertility tests](/treatments/fertility-testing)." },
        { title: "Fix what can be fixed", text: "Thyroid problems, irregular ovulation, polyps or a blocked, fluid-filled tube may be treated before anything else." },
        { title: "Start with the simplest effective option", text: "Younger couples with open tubes and mild problems often start with ovulation support or [IUI](/treatments/iui)." },
        { title: "Move to IVF when it gives the best chance", text: "With blocked tubes, low sperm counts, low egg reserve, older age or failed IUI cycles, [IVF](/treatments/ivf) or [ICSI](/treatments/icsi) is usually the better path." },
      ],
    },
    {
      id: "donor-and-preservation",
      heading: "Donor programs and egg freezing in Nepal",
      paragraphs: [
        "Rules on egg donation and egg storage in Nepal are changing. In August 2025, the Supreme Court issued an interim order halting egg extraction for donation and egg storage until the government introduces regulations, and Nepal has no law yet that governs surrogacy. Sperm donation is covered by existing rules.",
        "If you are considering donor eggs, donor sperm or fertility preservation, talk to us first. We will explain what is currently permitted and the options open to you.",
      ],
    },
    {
      id: "how-we-help",
      heading: "How Alchemy IVF helps",
      bullets: [
        "A free, confidential consultation to review your history and reports.",
        "Honest advice on which treatment fits your situation, and which does not.",
        "Coordination with experienced specialists and trusted, accredited facilities in Kathmandu.",
        "Support with travel and accommodation if you are coming from outside Kathmandu or from abroad. See [international patients](/international-patients).",
        "Counselling and aftercare throughout your treatment.",
      ],
    },
  ],
  faq: {
    heading: "Treatment questions",
    items: [
      {
        question: "Which fertility treatment is best?",
        answer:
          "There is no single best treatment. The right one depends on test results for both partners, the woman's age and how long you have been trying. Testing first avoids months spent on a treatment that does not fit the cause.",
      },
      {
        question: "Should we try IUI before IVF?",
        answer:
          "For younger couples with at least one open tube and mild sperm or ovulation problems, IUI is often a sensible first step. With blocked tubes, low sperm counts, low egg reserve or older age, going straight to IVF usually gives a better chance.",
      },
      {
        question: "Is egg donation available in Nepal?",
        answer:
          "Egg extraction for donation and egg storage were halted by a Supreme Court interim order in August 2025, pending government regulation. Contact us for the current position before making plans.",
      },
    ],
  },
  sources: [
    {
      label: "Kathmandu Post, 20 May 2026: Who is Nepal's egg donation ban actually protecting?",
      url: "https://kathmandupost.com/national/2026/05/20/who-is-nepal-s-egg-donation-ban-actually-protecting",
    },
    {
      label: "Kathmandu Post, 1 August 2025: Experts call for legal framework on assistive reproductive technologies",
      url: "https://kathmandupost.com/health/2025/08/01/experts-call-for-legal-framework-on-assistive-reproductive-technologies",
    },
  ],
  related: ["/treatments/ivf", "/treatments/icsi", "/treatments/iui", "/treatments/fertility-testing", "/treatments/laparoscopy-hysteroscopy", "/international-patients"],
};
