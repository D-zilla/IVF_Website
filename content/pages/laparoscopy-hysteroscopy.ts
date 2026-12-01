import type { InfoPageContent } from "@/lib/types";

export const laparoscopyHysteroscopy: InfoPageContent = {
  path: "/treatments/laparoscopy-hysteroscopy",
  navLabel: "Laparoscopy & hysteroscopy",
  cardSummary: "Keyhole procedures that find and treat problems such as endometriosis, blocked tubes, fibroids and polyps.",
  parent: { name: "Treatments", href: "/treatments" },
  updated: "2026-11-30",
  medical: true,
  meta: {
    title: "Laparoscopy & Hysteroscopy for Infertility in Nepal | Alchemy IVF",
    description:
      "How laparoscopy and hysteroscopy diagnose and treat endometriosis, blocked tubes, fibroids, polyps and uterine adhesions, and what recovery involves. Guidance in Kathmandu.",
    canonical: "/treatments/laparoscopy-hysteroscopy",
  },
  about: {
    type: "MedicalProcedure",
    name: "Laparoscopy and hysteroscopy for infertility",
    alternateName: ["Diagnostic laparoscopy", "Operative hysteroscopy", "Keyhole surgery for infertility"],
  },
  eyebrow: "Fertility surgery guidance in Kathmandu",
  title: "Laparoscopy and Hysteroscopy for Infertility",
  intro:
    "Laparoscopy and hysteroscopy are minimally invasive procedures that let a gynaecologist see and treat problems affecting fertility. Laparoscopy looks inside the pelvis through small cuts in the abdomen, to treat endometriosis, blocked tubes, cysts or scar tissue. Hysteroscopy looks inside the uterus through the cervix, to remove polyps, fibroids, a septum or adhesions. Both can often be done as day or short-stay procedures.",
  facts: [
    { label: "Laparoscopy", value: "Keyhole surgery in the pelvis under general anaesthesia" },
    { label: "Hysteroscopy", value: "Camera through the cervix, no cuts" },
    { label: "Treats", value: "Endometriosis, tube problems, cysts, fibroids, polyps, adhesions" },
    { label: "Recovery", value: "Hysteroscopy: about a day. Laparoscopy: about 1–2 weeks" },
  ],
  sections: [
    {
      id: "laparoscopy",
      heading: "What is laparoscopy?",
      paragraphs: [
        "Under general anaesthesia, the surgeon makes two or three small cuts in the abdomen and inserts a thin camera to look at the uterus, tubes and ovaries. Problems can often be treated in the same operation.",
      ],
      bullets: [
        "Endometriosis: removing deposits and cysts (endometriomas).",
        "Fallopian tubes: checking whether they are open, freeing them from scar tissue, or removing a badly damaged, fluid-filled tube (hydrosalpinx) before IVF.",
        "Ovarian cysts and adhesions (scar tissue) from past infection or surgery.",
        "Fibroids on the outside of the uterus, in selected cases.",
      ],
    },
    {
      id: "hysteroscopy",
      heading: "What is hysteroscopy?",
      paragraphs: [
        "A thin camera is passed through the vagina and cervix into the uterus, so there are no cuts. It can be diagnostic (to look) or operative (to treat), and is done with light sedation, local or general anaesthesia depending on what is needed.",
      ],
      bullets: [
        "Polyps in the lining of the uterus.",
        "Fibroids that bulge into the uterine cavity.",
        "A uterine septum (a wall of tissue dividing the uterus).",
        "Adhesions inside the uterus (Asherman's syndrome).",
        "Investigating repeated IVF failure or miscarriage.",
      ],
    },
    {
      id: "comparison",
      heading: "Laparoscopy vs hysteroscopy",
      table: {
        columns: ["", "Laparoscopy", "Hysteroscopy"],
        rows: [
          ["Looks at", "Outside the uterus, tubes and ovaries", "Inside the uterus"],
          ["Access", "2–3 small cuts in the abdomen", "Through the cervix, no cuts"],
          ["Anaesthesia", "General", "Sedation, local or general"],
          ["Usual stay", "Same day or overnight", "Same day"],
          ["Back to normal activities", "Usually within 1–2 weeks", "Usually within a day or two"],
        ],
      },
    },
    {
      id: "when-recommended",
      heading: "When is surgery recommended before or instead of IVF?",
      paragraphs: [
        "Surgery is not needed for everyone. It may be recommended when [fertility tests](/treatments/fertility-testing) or scans suggest a problem that surgery can fix, when symptoms such as severe period pain point to endometriosis, or before [IVF](/treatments/ivf) when a fluid-filled tube or a uterine polyp could lower the chance of the embryo implanting. Your specialist will weigh the benefit of surgery against simply moving ahead with IVF, especially if age is a factor.",
      ],
    },
    {
      id: "risks-recovery",
      heading: "Risks and recovery",
      paragraphs: [
        "Both procedures are common and generally safe. As with any surgery, there are small risks, including infection, bleeding and, rarely, injury to nearby organs. After laparoscopy, shoulder-tip pain from the gas used during surgery is common for a day or two. Your surgeon will explain the specific risks for your procedure and when you can try to conceive or start IVF.",
      ],
    },
  ],
  faq: {
    heading: "Laparoscopy and hysteroscopy questions",
    items: [
      {
        question: "Will laparoscopy improve my chances of pregnancy?",
        answer:
          "It can, when it treats a problem that is affecting fertility, such as endometriosis or scar tissue around the tubes. It is not a fertility treatment on its own, and some couples are better served by going straight to IVF.",
      },
      {
        question: "How long after hysteroscopy can I start IVF?",
        answer:
          "Often within one to two menstrual cycles, depending on what was treated. Your specialist will give you a timeline.",
      },
      {
        question: "Do I need to stay in hospital?",
        answer:
          "Hysteroscopy is usually a day procedure. After laparoscopy, most women go home the same day or the next day.",
      },
    ],
  },
  related: ["/treatments/fertility-testing", "/treatments/ivf", "/treatments"],
};
