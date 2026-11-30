import type { InfoPageContent } from "@/lib/types";

export const fertilityTesting: InfoPageContent = {
  path: "/treatments/fertility-testing",
  navLabel: "Fertility tests",
  cardSummary: "When to get checked, and the tests for women and men that show what is getting in the way of pregnancy.",
  parent: { name: "Treatments", href: "/treatments" },
  updated: "2026-11-30",
  medical: true,
  meta: {
    title: "Fertility Tests in Kathmandu for Women and Men | Alchemy IVF",
    description:
      "When to see a fertility specialist and which tests to expect: AMH, ultrasound, hormone tests, tubal tests and semen analysis. Fertility consultation in Kathmandu, Nepal.",
    canonical: "/treatments/fertility-testing",
  },
  about: {
    type: "MedicalTest",
    name: "Infertility evaluation",
    alternateName: ["Fertility tests", "Infertility tests"],
    description: "Tests for both partners that look for the cause of difficulty conceiving, including ovarian reserve, ovulation, fallopian tubes, uterus and sperm.",
  },
  eyebrow: "Fertility consultation in Kathmandu",
  title: "Fertility Tests for Women and Men: Where to Start",
  intro:
    "If you are under 35 and have not conceived after 12 months of regular unprotected sex, or you are 35 or older and it has been six months, it is time to get both partners tested. A basic fertility workup checks egg reserve, ovulation, the fallopian tubes and uterus, and sperm. Alchemy IVF arranges these tests in Kathmandu and explains the results in plain language.",
  facts: [
    { label: "Under 35", value: "Get checked after 12 months of trying" },
    { label: "35 and over", value: "Get checked after 6 months of trying" },
    { label: "40 and over", value: "Get checked straight away" },
    { label: "Who", value: "Both partners, at the same time" },
  ],
  sections: [
    {
      id: "when-to-get-tested",
      heading: "When should you get a fertility check?",
      paragraphs: ["Do not wait the full 12 or 6 months if any of these apply:"],
      bullets: [
        "Irregular or absent periods, or a diagnosis of PCOS.",
        "Known or suspected endometriosis, or very painful periods.",
        "Past pelvic infection, ectopic pregnancy or abdominal surgery.",
        "Two or more miscarriages.",
        "A known sperm problem, past testicular surgery or injury, or cancer treatment.",
        "The woman is 40 or older.",
      ],
    },
    {
      id: "tests-for-women",
      heading: "Fertility tests for women",
      table: {
        columns: ["Test", "What it shows", "When"],
        rows: [
          ["AMH blood test", "Egg reserve (how many eggs remain), not egg quality", "Any day of the cycle"],
          ["Antral follicle count", "Egg reserve, by counting small follicles on ultrasound", "Early in the cycle"],
          ["FSH, LH and estradiol", "How the ovaries and hormones are working", "Day 2–3 of the cycle"],
          ["Prolactin and thyroid (TSH)", "Hormone problems that can stop ovulation", "Any day"],
          ["Progesterone", "Whether ovulation happened", "About a week before the next period"],
          ["Pelvic ultrasound", "Fibroids, polyps, cysts and the shape of the uterus", "Usually early in the cycle"],
          ["HSG or saline sonography", "Whether the fallopian tubes are open", "After the period, before ovulation"],
        ],
      },
      after:
        "If scans suggest a problem inside the uterus or pelvis, a [hysteroscopy or laparoscopy](/treatments/laparoscopy-hysteroscopy) may be advised to diagnose and treat it.",
    },
    {
      id: "tests-for-men",
      heading: "Fertility tests for men",
      bullets: [
        "Semen analysis: sperm count, movement (motility) and shape (morphology). The lab will ask for a short abstinence period beforehand, usually a few days. An abnormal result is normally repeated.",
        "Hormone tests such as FSH, LH and testosterone if the count is low.",
        "Scrotal ultrasound to look for problems such as a varicocele.",
        "Sperm DNA fragmentation or genetic tests in selected cases, such as repeated miscarriage or very low counts.",
      ],
      after:
        "Male factors play a part in a large share of couples' fertility problems, which is why both partners should be tested together. Low sperm results often point to [ICSI](/treatments/icsi).",
    },
    {
      id: "after-tests",
      heading: "What happens after the tests?",
      paragraphs: [
        "Once results are in, a specialist explains what they mean and what your options are. For some couples, the answer is timed intercourse or ovulation medicines. Others are best served by [IUI](/treatments/iui), [IVF](/treatments/ivf) or surgery. A good plan considers age, how long you have been trying and both partners' results.",
        "Bring any previous reports to your consultation. Recent results often do not need repeating, which saves time.",
      ],
    },
  ],
  faq: {
    heading: "Fertility testing questions",
    items: [
      {
        question: "Does my husband need to be tested too?",
        answer:
          "Yes. Male factors contribute to a large share of fertility problems, and a semen analysis is a simple test. Testing both partners together avoids months of treatment aimed at the wrong cause.",
      },
      {
        question: "Can an AMH test tell me if I can get pregnant?",
        answer:
          "No. AMH estimates how many eggs remain, which helps plan IVF medicine doses. It does not measure egg quality or predict natural pregnancy on its own.",
      },
      {
        question: "Is an HSG test painful?",
        answer:
          "Many women feel period-like cramps for a few minutes. Your doctor may suggest a painkiller beforehand.",
      },
      {
        question: "Can I use test reports from another hospital?",
        answer:
          "Usually yes, if they are recent. Share them with us before your consultation and we will tell you which tests, if any, need repeating.",
      },
    ],
  },
  related: ["/treatments/iui", "/treatments/ivf", "/treatments/laparoscopy-hysteroscopy"],
};
