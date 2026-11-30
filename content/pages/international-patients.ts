import type { InfoPageContent } from "@/lib/types";

export const internationalPatients: InfoPageContent = {
  path: "/international-patients",
  navLabel: "International patients",
  cardSummary: "Travelling to Kathmandu for IVF: planning your stay, what happens when, and how we support you.",
  updated: "2026-11-30",
  medical: true,
  meta: {
    title: "IVF in Nepal for International Patients | Alchemy IVF Kathmandu",
    description:
      "Planning IVF in Kathmandu from India, the UAE or elsewhere? How the process works, how long to stay, entry requirements and the travel support Alchemy IVF provides.",
    canonical: "/international-patients",
  },
  eyebrow: "Fertility treatment in Nepal for patients from abroad",
  title: "IVF in Kathmandu for International Patients",
  intro:
    "Couples travel to Kathmandu for IVF and other fertility treatment from India, the UAE and further afield. Alchemy IVF plans your treatment before you travel, reviews your reports remotely, books your appointments with specialists, and helps with travel and accommodation, so your time in Nepal is focused on treatment. We have contact numbers in Nepal and in Dubai.",
  facts: [
    { label: "First step", value: "Share your reports and have a free remote consultation" },
    { label: "Time in Kathmandu", value: "Depends on the treatment; we plan it with you before you book" },
    { label: "Indian citizens", value: "No visa needed to enter Nepal" },
    { label: "Contact", value: "Nepal +977 9828528805 · Dubai +971 55 799 5638" },
  ],
  sections: [
    {
      id: "how-it-works",
      heading: "How treatment from abroad works",
      steps: [
        { title: "Share your reports", text: "Send previous test results, scans and treatment records on WhatsApp or by email so our team can review them." },
        { title: "Remote consultation", text: "Talk through your history and options on a call. We explain which treatment may suit you and which tests are still needed." },
        { title: "Your treatment plan", text: "You receive a clear plan with the dates when you need to be in Kathmandu, timed to your menstrual cycle." },
        { title: "Travel and stay", text: "We help you arrange travel and accommodation close to where your appointments are." },
        { title: "Treatment in Kathmandu", text: "Scans, procedures and consultations are scheduled for you, with our team on hand throughout." },
        { title: "Follow-up from home", text: "After you return, we stay in touch for your pregnancy test results and next steps." },
      ],
    },
    {
      id: "how-long-to-stay",
      heading: "How long should you plan to stay?",
      paragraphs: [
        "It depends on the treatment. An [IVF](/treatments/ivf) or [ICSI](/treatments/icsi) cycle involves about 8 to 14 days of stimulation with regular scans, followed by egg retrieval and embryo transfer a few days later. Depending on your plan, some early monitoring may be possible with a doctor near home. An [IUI](/treatments/iui) cycle or a [fertility test](/treatments/fertility-testing) visit needs much less time.",
        "We confirm the exact dates in your plan before you book travel, and the male partner's dates too, since a semen sample is usually needed on the day of egg retrieval.",
      ],
    },
    {
      id: "entry-requirements",
      heading: "Entry requirements for Nepal",
      bullets: [
        "Indian citizens do not need a visa to enter Nepal. Carry a valid passport or another accepted photo ID.",
        "Many other nationalities can get a tourist visa on arrival or apply online in advance.",
        "Rules change, so check the latest requirements with the [Department of Immigration, Nepal](https://www.immigration.gov.np) or your nearest Nepali embassy before you travel.",
      ],
    },
    {
      id: "what-to-bring",
      heading: "What to bring",
      bullets: [
        "All previous fertility test results, scans and treatment summaries, for both partners.",
        "Any medicines you are currently taking, with prescriptions.",
        "Identity documents for both partners.",
        "A marriage certificate, if your clinic asks for one.",
      ],
    },
    {
      id: "donor-rules",
      heading: "A note on donor programs",
      paragraphs: [
        "Nepal's rules on egg donation and egg storage are under review following a Supreme Court interim order in August 2025, and surrogacy is not yet regulated by law. If your plan may involve donor eggs, donor sperm or surrogacy, please ask us about the current position before you travel. See our [treatments overview](/treatments#donor-and-preservation).",
      ],
    },
  ],
  faq: {
    heading: "Questions from international patients",
    items: [
      {
        question: "Do Indian couples need a visa for IVF in Nepal?",
        answer:
          "No. Indian citizens do not need a visa to enter Nepal, but must carry valid photo identification such as a passport. Check current rules with Nepal's Department of Immigration before travelling.",
      },
      {
        question: "Can I have the first consultation online?",
        answer: "Yes. Share your reports with us and we will arrange a remote consultation before you plan any travel.",
      },
      {
        question: "Does my husband need to travel with me?",
        answer:
          "For IVF or ICSI, the male partner is usually needed on the day of egg retrieval to give a sample. In some cases a sample can be frozen in advance. We will plan this with you.",
      },
      {
        question: "Can you help with accommodation in Kathmandu?",
        answer: "Yes. We help international patients arrange travel and accommodation as part of our support.",
      },
    ],
  },
  related: ["/treatments/ivf", "/treatments", "/about"],
};
