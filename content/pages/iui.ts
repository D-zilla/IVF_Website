import type { InfoPageContent } from "@/lib/types";

export const iui: InfoPageContent = {
  path: "/treatments/iui",
  navLabel: "IUI",
  cardSummary: "IUI places prepared sperm in the uterus at ovulation. A simpler first step for many couples.",
  parent: { name: "Treatments", href: "/treatments" },
  updated: "2026-11-30",
  medical: true,
  meta: {
    title: "IUI Treatment in Kathmandu, Nepal: Process & Who It Suits | Alchemy IVF",
    description:
      "IUI (intrauterine insemination) in Kathmandu: who it suits, the step-by-step process, how many cycles to try and how it compares with IVF. Book a free consultation.",
    canonical: "/treatments/iui",
  },
  about: {
    type: "MedicalProcedure",
    name: "Intrauterine insemination (IUI)",
    alternateName: ["IUI", "Artificial insemination"],
    description: "A fertility treatment in which washed, concentrated sperm is placed directly into the uterus around the time of ovulation.",
  },
  eyebrow: "IUI treatment in Kathmandu, Nepal",
  title: "IUI Treatment: A Simpler First Step Towards Pregnancy",
  intro:
    "IUI (intrauterine insemination) is a fertility treatment in which washed and concentrated sperm is placed directly into the uterus around the time of ovulation, using a thin, soft tube. The procedure takes a few minutes and is far less involved than IVF. It suits couples with at least one open fallopian tube and mild sperm or ovulation problems.",
  facts: [
    { label: "What it is", value: "Prepared sperm is placed in the uterus at ovulation" },
    { label: "Procedure", value: "A few minutes, no anaesthesia" },
    { label: "One cycle", value: "About 2 weeks of monitoring, then a pregnancy test 2 weeks later" },
    { label: "Needs", value: "At least one open fallopian tube and enough moving sperm" },
  ],
  sections: [
    {
      id: "what-is-iui",
      heading: "What is IUI?",
      paragraphs: [
        "IUI gives sperm a head start. On the day of ovulation, a semen sample is washed in the lab to select the most active sperm, and these are placed high in the uterus, close to where fertilisation happens in the fallopian tube. Fertilisation then happens naturally inside the body.",
        "IUI can be done in a natural cycle or combined with tablets or injections that help the ovaries release an egg at a predictable time.",
      ],
    },
    {
      id: "who-is-iui-for",
      heading: "Who is IUI suitable for?",
      bullets: [
        "Mild male-factor infertility, such as slightly low sperm count or movement.",
        "Unexplained infertility, especially in younger women.",
        "Irregular ovulation, for example with PCOS, combined with ovulation medicines.",
        "Couples who have difficulty with intercourse.",
        "Treatment with donor sperm, where current regulations allow.",
      ],
      after:
        "IUI is usually not the right choice when both fallopian tubes are blocked, sperm counts are very low, endometriosis is severe or egg reserve is low. In those cases, [IVF](/treatments/ivf) or [ICSI](/treatments/icsi) is often more effective.",
    },
    {
      id: "iui-process",
      heading: "The IUI process, step by step",
      steps: [
        { title: "Tests", text: "Both partners are assessed. The woman's tubes are checked to make sure at least one is open, and the man has a semen analysis. See [fertility tests](/treatments/fertility-testing)." },
        { title: "Cycle monitoring", text: "Ultrasound scans track the growing follicle. If needed, ovulation tablets or low-dose injections are given from early in the cycle." },
        { title: "Trigger and timing", text: "When the follicle is ready, a trigger injection may be given so ovulation happens at a known time, usually about a day and a half later." },
        { title: "Sperm preparation", text: "The male partner gives a semen sample on the day. The lab washes it and concentrates the most active sperm, which takes about one to two hours." },
        { title: "Insemination", text: "The prepared sperm is placed in the uterus through a thin catheter. It takes a few minutes and feels similar to a smear test. You can go back to normal activities the same day." },
        { title: "Pregnancy test", text: "A pregnancy test is done about two weeks later." },
      ],
    },
    {
      id: "iui-vs-ivf",
      heading: "IUI vs IVF",
      table: {
        columns: ["", "IUI", "IVF"],
        rows: [
          ["Where fertilisation happens", "Inside the body", "In the laboratory"],
          ["Procedures", "Insemination only, a few minutes", "Egg retrieval under sedation and embryo transfer"],
          ["Medicines", "None, tablets or low-dose injections", "Daily injections for about 8–14 days"],
          ["Needs open tubes", "Yes, at least one", "No"],
          ["Chance per cycle", "Lower than IVF", "Higher than IUI for most couples"],
        ],
      },
      after:
        "Many specialists suggest trying around three IUI cycles before moving to IVF, but this depends on age and test results. Women in their late thirties or older may be advised to move to IVF sooner.",
    },
  ],
  faq: {
    heading: "IUI questions",
    items: [
      {
        question: "Is IUI painful?",
        answer: "Most women feel little or no pain. It is similar to a smear test, and some notice mild cramping for a short time afterwards.",
      },
      {
        question: "How many IUI cycles should we try before IVF?",
        answer:
          "Often around three, if the woman is younger and tests are otherwise normal. Older women, or couples with other fertility factors, may be advised to move to IVF sooner. Your specialist will advise based on your results.",
      },
      {
        question: "Does IUI increase the chance of twins?",
        answer:
          "IUI on its own does not, but ovulation medicines can cause more than one egg to be released. Careful ultrasound monitoring keeps this risk low, and a cycle may be cancelled if too many follicles grow.",
      },
      {
        question: "Can IUI be done with donor sperm in Nepal?",
        answer:
          "Sperm donation is regulated in Nepal. Ask us about the current rules and what is possible in your situation before planning donor treatment.",
      },
    ],
  },
  related: ["/treatments/ivf", "/treatments/fertility-testing", "/treatments/icsi"],
};
