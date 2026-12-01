import type { InfoPageContent } from "@/lib/types";

export const privacyPolicy: InfoPageContent = {
  path: "/privacy-policy",
  navLabel: "Privacy policy",
  cardSummary: "How Alchemy IVF collects, uses and protects your personal information.",
  updated: "2026-11-30",
  meta: {
    title: "Privacy Policy | Alchemy IVF",
    description: "How Alchemy IVF collects, uses and protects the personal information you share through this website.",
    canonical: "/privacy-policy",
  },
  eyebrow: "Privacy policy",
  title: "Privacy Policy",
  intro:
    "Alchemy IVF respects your privacy. This policy explains what personal information we collect through this website, why we collect it, who we share it with and the choices you have.",
  sections: [
    {
      id: "what-we-collect",
      heading: "Information we collect",
      bullets: [
        "Details you give us in the consultation form: your name, phone or WhatsApp number, city, country and email address.",
        "Messages you send us on WhatsApp, by phone or by email, and any reports you choose to share.",
        "Appointment details if you book through our scheduling tool.",
        "Website usage information, such as pages visited, device type and approximate location, collected through analytics cookies where enabled.",
      ],
    },
    {
      id: "how-we-use",
      heading: "How we use your information",
      bullets: [
        "To contact you about your enquiry and arrange consultations.",
        "To coordinate your care with the specialists and facilities involved in your treatment, with your agreement.",
        "To understand how visitors use the website so we can improve it. Analytics data is not used to identify you, and nothing you type into our forms is sent to analytics tools.",
      ],
    },
    {
      id: "services-we-use",
      heading: "Services we use",
      paragraphs: [
        "We use trusted third-party services to run this website: Google Forms to receive consultation requests, Calendly for appointment booking, WhatsApp for messaging, and Google Analytics and Microsoft Clarity to understand website usage. These providers process data under their own privacy policies.",
      ],
    },
    {
      id: "sharing",
      heading: "Sharing and confidentiality",
      paragraphs: [
        "We do not sell your personal information. We share it only with the specialists and facilities involved in your care, with your agreement, or when the law requires it.",
      ],
    },
    {
      id: "retention",
      heading: "How long we keep information",
      paragraphs: [
        "We keep enquiry details only for as long as needed to respond to you and provide our services, or as required by law.",
      ],
    },
    {
      id: "your-choices",
      heading: "Your choices",
      bullets: [
        "You can ask us to see, correct or delete the personal information we hold about you.",
        "You can block or delete cookies in your browser settings. The website will still work.",
      ],
    },
    {
      id: "contact-us",
      heading: "Contact us",
      paragraphs: [
        "For any privacy question or request, call or WhatsApp +977 9828528805, or [contact us](/contact).",
      ],
    },
  ],
};
