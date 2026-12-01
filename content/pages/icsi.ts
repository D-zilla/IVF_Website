import type { InfoPageContent } from "@/lib/types";

export const icsi: InfoPageContent = {
  path: "/treatments/icsi",
  navLabel: "ICSI",
  cardSummary: "ICSI injects a single sperm into each egg. Learn when it helps with male infertility and how it differs from IVF.",
  parent: { name: "Treatments", href: "/treatments" },
  updated: "2026-11-30",
  medical: true,
  meta: {
    title: "ICSI Treatment in Nepal for Male Infertility | Alchemy IVF",
    description:
      "What ICSI is, when it is used for low sperm count or failed fertilisation, how it differs from IVF and what to expect. Expert ICSI guidance in Kathmandu.",
    canonical: "/treatments/icsi",
  },
  about: {
    type: "MedicalProcedure",
    name: "Intracytoplasmic sperm injection (ICSI)",
    alternateName: ["ICSI"],
    description: "An IVF laboratory technique in which a single sperm is injected directly into each mature egg.",
  },
  eyebrow: "ICSI in Kathmandu, Nepal",
  title: "ICSI Treatment: When Sperm Needs a Helping Hand",
  intro:
    "ICSI (intracytoplasmic sperm injection) is a type of IVF in which an embryologist injects a single sperm directly into each mature egg. It is used mainly for male infertility, such as a very low sperm count or poor sperm movement, and when eggs failed to fertilise in an earlier IVF cycle. Everything else about the cycle is the same as standard IVF.",
  facts: [
    { label: "What it is", value: "One sperm is injected into each egg in the IVF lab" },
    { label: "Main use", value: "Male infertility and previous fertilisation failure" },
    { label: "Cycle length", value: "Same as IVF, about 4–6 weeks" },
    { label: "Extra for her?", value: "No extra procedure; it happens in the lab" },
  ],
  sections: [
    {
      id: "what-is-icsi",
      heading: "What is ICSI?",
      paragraphs: [
        "In standard [IVF](/treatments/ivf), thousands of sperm are placed around each egg and one finds its own way in. In ICSI, the embryologist chooses a single healthy-looking sperm and injects it into the egg with a very fine needle under a microscope. This gets around problems with sperm numbers, movement or the sperm's ability to enter the egg.",
        "ICSI is part of an IVF cycle, not a separate treatment. The woman goes through the same stimulation, egg retrieval and embryo transfer either way.",
      ],
    },
    {
      id: "who-needs-icsi",
      heading: "When is ICSI recommended?",
      bullets: [
        "Very low sperm count, poor movement (motility) or abnormal shape (morphology).",
        "No or very few eggs fertilised in a previous IVF cycle.",
        "Sperm collected surgically from the testis or epididymis, for example when there is no sperm in the semen (azoospermia).",
        "Frozen sperm with limited numbers.",
        "Some cases of high sperm DNA damage or antisperm antibodies, at the specialist's discretion.",
      ],
      after:
        "A [semen analysis](/treatments/fertility-testing) is the first step in deciding between IVF and ICSI.",
    },
    {
      id: "icsi-vs-ivf",
      heading: "ICSI vs IVF: what is the difference?",
      table: {
        columns: ["", "Conventional IVF", "ICSI"],
        rows: [
          ["How fertilisation happens", "Sperm and eggs are placed together", "One sperm is injected into each egg"],
          ["Best suited to", "Tubal, ovulation or unexplained infertility with normal sperm", "Male-factor infertility or past fertilisation failure"],
          ["Sperm needed", "Many motile sperm", "Only one sperm per egg"],
          ["Steps for the woman", "Stimulation, egg retrieval, transfer", "Identical"],
        ],
      },
      after:
        "ICSI improves fertilisation when sperm is the problem. When sperm is normal, it does not usually improve pregnancy chances over standard IVF, so it should be recommended for a clear reason.",
    },
    {
      id: "icsi-process",
      heading: "The ICSI process",
      steps: [
        { title: "Tests and plan", text: "Both partners are assessed. For men, this includes a semen analysis and sometimes hormone tests or a scrotal ultrasound." },
        { title: "Stimulation and egg retrieval", text: "The woman follows the same steps as in [IVF](/treatments/ivf): about 8 to 14 days of injections, then egg collection under sedation." },
        { title: "Sperm preparation", text: "A semen sample is prepared on the day. If there is no sperm in the semen, a urologist may retrieve sperm directly from the testis in a minor procedure." },
        { title: "Injection", text: "The embryologist injects one sperm into each mature egg. Fertilisation is checked the next day." },
        { title: "Embryo culture and transfer", text: "Embryos grow for three to five days, then one is transferred to the uterus. A pregnancy test follows about two weeks later." },
      ],
    },
    {
      id: "icsi-risks",
      heading: "Is ICSI safe?",
      paragraphs: [
        "ICSI has been used worldwide since the 1990s. A small number of eggs can be damaged by the injection. Some causes of severe male infertility have a genetic basis that can be passed to a son, so your doctor may suggest genetic tests or counselling before treatment. These are questions to discuss openly at your consultation.",
      ],
    },
  ],
  faq: {
    heading: "ICSI questions",
    items: [
      {
        question: "Does ICSI increase the chance of pregnancy?",
        answer:
          "It improves the chance of fertilisation when sperm quality is the problem. When sperm is normal, ICSI does not usually raise pregnancy rates compared with standard IVF.",
      },
      {
        question: "Can ICSI help if there is no sperm in the semen?",
        answer:
          "Sometimes. Depending on the cause of azoospermia, a urologist may be able to retrieve sperm directly from the testis, which can then be used for ICSI. Tests beforehand show whether this is likely to work.",
      },
      {
        question: "Does ICSI add any procedure for the woman?",
        answer: "No. The injection happens in the laboratory. The woman's treatment is exactly the same as for IVF.",
      },
    ],
  },
  related: ["/treatments/ivf", "/treatments/fertility-testing", "/treatments/laparoscopy-hysteroscopy"],
};
