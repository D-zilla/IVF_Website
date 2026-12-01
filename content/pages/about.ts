import type { InfoPageContent } from "@/lib/types";

export const about: InfoPageContent = {
  path: "/about",
  navLabel: "About us",
  cardSummary: "Who Alchemy IVF is, how we work and what to expect when you contact us.",
  updated: "2026-11-30",
  meta: {
    title: "About Alchemy IVF: Fertility Consultancy in Kathmandu, Nepal",
    description:
      "Alchemy IVF is a fertility consultancy in Kathmandu guiding couples through fertility tests, IUI, IVF and ICSI with honest advice, trusted specialists and personal support.",
    canonical: "/about",
  },
  eyebrow: "About Alchemy IVF",
  title: "A Fertility Consultancy Built Around Couples",
  intro:
    "Alchemy IVF is a fertility consultancy and service provider in Kathmandu, Nepal. We help couples understand their fertility, choose the right treatment and get it from experienced specialists and trusted facilities, with counselling and personal support at every step. Our team brings more than 10 years of fertility experience and has supported over 5,000 families.",
  facts: [
    { label: "Based in", value: "Kathmandu, Nepal" },
    { label: "Experience", value: "10+ years in fertility care" },
    { label: "Families supported", value: "5,000+" },
    { label: "Contact", value: "Nepal +977 9828528805 · Dubai +971 55 799 5638" },
  ],
  sections: [
    {
      id: "what-we-do",
      heading: "What we do",
      paragraphs: [
        "Fertility treatment can feel overwhelming: many tests, unfamiliar terms and big decisions. We make it simpler. Our role is to guide you from your first question to the end of treatment, and to connect you with the right specialists for your situation.",
      ],
      bullets: [
        "Fertility consultation and [testing for both partners](/treatments/fertility-testing).",
        "Treatment guidance and facilitation for [IUI](/treatments/iui), [IVF](/treatments/ivf), [ICSI](/treatments/icsi) and [fertility surgery](/treatments/laparoscopy-hysteroscopy).",
        "Gynaecology support and reproductive wellness guidance.",
        "Support for patients travelling from outside Kathmandu or abroad. See [international patients](/international-patients).",
        "Counselling, nutrition guidance and aftercare.",
      ],
    },
    {
      id: "how-we-work",
      heading: "How we work",
      bullets: [
        "Honest advice: we recommend the simplest treatment likely to work, and tell you when a treatment is unlikely to help.",
        "Confidentiality: your details and medical history stay private.",
        "Trusted partners: we work with experienced specialists and accredited facilities that follow international standards.",
        "Transparency: you know what each step involves before you commit, with no hidden surprises.",
        "One point of contact: our team coordinates appointments, reports and follow-ups for you.",
      ],
    },
    {
      id: "our-experts",
      heading: "Our experts",
      paragraphs: [
        "Our team includes an IVF specialist, a specialist in reproductive medicine and embryology, a clinical embryologist and an anaesthesiologist. [Meet our experts](/experts).",
      ],
    },
    {
      id: "contact",
      heading: "Talk to us",
      paragraphs: [
        "The first consultation is free and confidential. [Request a call back](/contact), message us on WhatsApp, or call +977 9828528805 (Nepal) or +971 55 799 5638 (Dubai).",
      ],
    },
  ],
  faq: {
    heading: "About Alchemy IVF",
    items: [
      {
        question: "Is Alchemy IVF a hospital or clinic?",
        answer:
          "Alchemy IVF is a fertility consultancy and service provider. We guide you, coordinate your care and connect you with experienced specialists and trusted facilities, where treatment takes place.",
      },
      {
        question: "Is the first consultation free?",
        answer: "Yes. Your first consultation is free and confidential, in person or remotely.",
      },
      {
        question: "Where is Alchemy IVF located?",
        answer: "We are based in Kathmandu, Nepal, and also have a contact number in Dubai for patients in the UAE.",
      },
    ],
  },
  related: ["/experts", "/treatments", "/international-patients"],
};
