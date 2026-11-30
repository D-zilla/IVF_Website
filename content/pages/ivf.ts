import type { InfoPageContent } from "@/lib/types";

export const ivf: InfoPageContent = {
  path: "/treatments/ivf",
  navLabel: "IVF",
  cardSummary: "How IVF works, who it helps, the step-by-step process and how long a cycle takes in Kathmandu.",
  parent: { name: "Treatments", href: "/treatments" },
  updated: "2026-11-30",
  medical: true,
  meta: {
    title: "IVF Treatment in Kathmandu, Nepal: Process & Timeline | Alchemy IVF",
    description:
      "IVF in Kathmandu explained: who it helps, each step from tests to embryo transfer, how long a cycle takes and what affects success. Free consultation with Alchemy IVF.",
    canonical: "/treatments/ivf",
  },
  about: {
    type: "MedicalProcedure",
    name: "In vitro fertilisation (IVF)",
    alternateName: ["IVF", "In vitro fertilization", "Test tube baby treatment"],
    description:
      "A fertility treatment in which eggs are collected from the ovaries, fertilised with sperm in a laboratory, and a resulting embryo is transferred to the uterus.",
  },
  eyebrow: "IVF treatment in Kathmandu, Nepal",
  title: "IVF Treatment in Kathmandu: How It Works, Step by Step",
  intro:
    "IVF (in vitro fertilisation) is a fertility treatment in which eggs are collected from the ovaries, fertilised with sperm in a laboratory, and an embryo is placed in the uterus a few days later. One IVF cycle usually takes four to six weeks. Alchemy IVF in Kathmandu reviews your reports, explains whether IVF is the right option, and coordinates your treatment with experienced specialists from the first test to the pregnancy test.",
  facts: [
    { label: "What it is", value: "Eggs and sperm are joined in a lab; an embryo is transferred to the uterus" },
    { label: "One cycle", value: "About 4–6 weeks from starting injections to the pregnancy test" },
    { label: "Procedures", value: "Egg retrieval under sedation; embryo transfer without anaesthesia" },
    { label: "Often used for", value: "Blocked tubes, low sperm count, PCOS, endometriosis, unexplained infertility" },
  ],
  sections: [
    {
      id: "what-is-ivf",
      heading: "What is IVF?",
      paragraphs: [
        "In a natural cycle, one egg is released each month and fertilisation happens inside the fallopian tube. IVF moves that step into a laboratory. Medicines help the ovaries grow several eggs at once, the eggs are collected in a short procedure, and an embryologist fertilises them with sperm. The embryos are watched as they grow, and usually one healthy embryo is placed in the uterus.",
        "IVF is sometimes called test tube baby treatment. When a single sperm is injected directly into each egg, the treatment is called [ICSI](/treatments/icsi), which is a form of IVF used mainly when sperm quality is low.",
      ],
    },
    {
      id: "who-is-ivf-for",
      heading: "Who is IVF for?",
      paragraphs: ["A fertility specialist may recommend IVF when:"],
      bullets: [
        "The fallopian tubes are blocked or damaged, so egg and sperm cannot meet naturally.",
        "There is a male factor such as low sperm count or poor movement (often treated with [ICSI](/treatments/icsi)).",
        "Ovulation problems such as PCOS have not responded to simpler treatment.",
        "Endometriosis is affecting fertility.",
        "Egg reserve is low or the woman is older, so time matters.",
        "Infertility is unexplained and simpler options such as [IUI](/treatments/iui) have not worked.",
      ],
      after:
        "The right treatment depends on test results for both partners. If you have not been tested yet, start with our guide to [fertility tests](/treatments/fertility-testing).",
    },
    {
      id: "ivf-process",
      heading: "The IVF process, step by step",
      steps: [
        {
          title: "Consultation and tests",
          text: "A specialist reviews your history and orders tests for both partners, such as an AMH blood test, an ultrasound scan of the ovaries and a semen analysis. This shows whether IVF is right for you and which medicine plan suits you.",
        },
        {
          title: "Ovarian stimulation",
          text: "Daily hormone injections, usually for about 8 to 14 days, help several eggs mature. Ultrasound scans and blood tests every few days track how the follicles grow and let the doctor adjust the dose.",
        },
        {
          title: "Trigger injection and egg retrieval",
          text: "When the follicles are ready, a final injection matures the eggs. About 34 to 36 hours later, the eggs are collected with a thin needle guided by ultrasound. It takes around 20 to 30 minutes under sedation, and most women go home the same day.",
        },
        {
          title: "Fertilisation in the lab",
          text: "On the same day, the eggs are mixed with sperm (conventional IVF) or each egg is injected with a single sperm (ICSI). The male partner usually gives a fresh semen sample that morning.",
        },
        {
          title: "Embryo culture",
          text: "Embryos grow in the lab for three to five days while the embryologist checks their development and picks the best one for transfer.",
        },
        {
          title: "Embryo transfer",
          text: "One embryo, occasionally two, is placed in the uterus through a thin, soft tube. It feels similar to a smear test and needs no anaesthesia. Depending on current rules and your clinic, good-quality extra embryos may be frozen for later use.",
        },
        {
          title: "Pregnancy test",
          text: "A blood test for the pregnancy hormone hCG is done about two weeks after the transfer. If it is positive, an early ultrasound follows a few weeks later.",
        },
      ],
    },
    {
      id: "ivf-timeline",
      heading: "How long does IVF take?",
      paragraphs: [
        "From the first injection to the pregnancy test, one IVF cycle takes about four to six weeks. Tests and planning beforehand usually add one to four weeks, depending on your menstrual cycle and any results that need follow-up.",
      ],
      table: {
        columns: ["Stage", "Typical duration"],
        rows: [
          ["Tests and treatment plan", "1–4 weeks before the cycle starts"],
          ["Ovarian stimulation", "About 8–14 days"],
          ["Egg retrieval", "1 day (procedure takes 20–30 minutes)"],
          ["Embryo culture", "3–5 days"],
          ["Transfer to pregnancy test", "About 2 weeks"],
        ],
      },
      after:
        "If you are travelling to Kathmandu for treatment, read our guide for [international patients](/international-patients) on planning your stay.",
    },
    {
      id: "ivf-success",
      heading: "What affects IVF success?",
      paragraphs: [
        "IVF success varies a lot from couple to couple, so a single headline success rate means little on its own. The main factors are:",
      ],
      bullets: [
        "The woman's age, which is the biggest single factor because egg quality falls with age.",
        "Egg reserve, measured by AMH and an antral follicle count.",
        "Sperm quality.",
        "Embryo quality and how many embryos reach day five.",
        "The health of the uterus, including fibroids, polyps or scarring.",
        "General health: smoking, weight and conditions such as thyroid disease.",
      ],
      after:
        "When you compare clinics, ask for success figures for women of your age and for live births, not only positive pregnancy tests. We help you read these numbers honestly.",
    },
    {
      id: "how-alchemy-helps",
      heading: "How Alchemy IVF helps you through IVF",
      bullets: [
        "A free, confidential first consultation to review your reports and explain your options.",
        "Coordination with experienced IVF specialists, embryologists and trusted facilities.",
        "Clear, upfront information before you commit, with no surprises along the way.",
        "Scheduling of scans, procedures and follow-ups so you know what happens each week.",
        "Counselling and emotional support for both partners, and aftercare once treatment ends.",
      ],
    },
    {
      id: "preparing-for-ivf",
      heading: "How to prepare for IVF",
      bullets: [
        "Bring all previous test results, scan reports and treatment records to your consultation.",
        "Make sure both partners are tested; male factors are involved in many cases.",
        "Ask your doctor about starting folic acid before treatment.",
        "Stop smoking, limit alcohol and aim for a healthy weight, since these affect egg and sperm quality.",
        "Plan time off around egg retrieval and transfer days.",
      ],
    },
  ],
  faq: {
    heading: "IVF questions couples ask us",
    items: [
      {
        question: "How long does IVF take in Nepal?",
        answer:
          "One IVF cycle takes about four to six weeks from the first stimulation injection to the pregnancy test. Tests and planning beforehand usually add one to four weeks.",
      },
      {
        question: "Is IVF painful?",
        answer:
          "Most women find the injections uncomfortable rather than painful. Egg retrieval is done under sedation, so you should not feel it, though mild cramping afterwards is common. Embryo transfer feels similar to a smear test.",
      },
      {
        question: "How many embryos are transferred?",
        answer:
          "Usually one. Transferring a single good-quality embryo lowers the risk of twins, which carry more risks for mother and babies. Your specialist may discuss two in some situations, depending on age and embryo quality.",
      },
      {
        question: "Does the male partner need to be present?",
        answer:
          "Usually yes, on the day of egg retrieval, to give a fresh semen sample. If that is not possible, a sample can sometimes be collected and frozen in advance. We plan this with you.",
      },
      {
        question: "What is the difference between IVF and ICSI?",
        answer:
          "In conventional IVF, eggs and sperm are placed together so fertilisation happens on its own. In ICSI, an embryologist injects one sperm into each egg. ICSI is mainly used when sperm count or movement is low. See our ICSI guide for details.",
      },
    ],
  },
  related: ["/treatments/icsi", "/treatments/fertility-testing", "/treatments/iui", "/international-patients"],
};
