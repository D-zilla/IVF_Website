// /llms.txt — a plain-text summary of the business for AI assistants
// (ChatGPT, Gemini, Perplexity, Claude, Copilot). Built from the same content
// files as the pages, so it never drifts from what the site says.
// Format: https://llmstxt.org

import { plainText } from "@/components/info/RichText";
import homeContent from "@/content/home.json";
import { INFO_PAGES } from "@/content/pages";
import site from "@/content/site.json";
import { SITE_NAME, SITE_URL } from "@/lib/seo";
import type { HomeContent, SiteContent } from "@/lib/types";

export const dynamic = "force-static";

const home = homeContent as HomeContent;
const content = site as SiteContent;

function buildLlmsTxt(): string {
  const b = content.business;
  const phones = content.footer.contact.phones.map((p) => `- ${p.label}: ${p.value}`).join("\n");
  const services = b.services.map((s) => `- ${s}`).join("\n");
  const experts = home.doctors.doctors.map((d) => `- ${d.name}: ${d.title}`).join("\n");
  const faq = home.faq.items.map((q) => `### ${q.question}\n\n${q.answer}`).join("\n\n");
  const location = [b.streetAddress, b.locality, "Nepal"].filter(Boolean).join(", ");
  const pages = INFO_PAGES.filter((p) => p.path !== "/privacy-policy")
    .map((p) => `- [${p.navLabel}](${SITE_URL}${p.path}): ${plainText(p.intro)}`)
    .join("\n");

  return `# ${SITE_NAME}

> ${b.summary}

## Key facts

- Name: ${SITE_NAME}
- Type: Fertility and IVF consultancy (advisory and treatment facilitation)
- Location: ${location}
- Website: ${SITE_URL}
- WhatsApp: +${content.whatsapp.number}
${b.email ? `- Email: ${b.email}\n` : ""}${b.mapUrl ? `- Map: ${b.mapUrl}\n` : ""}
## Phone

${phones}

## Services

${services}

## Experts

${experts}

## Pages

- [Home](${SITE_URL}/): services, experts, why couples choose Alchemy IVF, reviews and FAQs
- [Contact and free consultation](${SITE_URL}/contact): request a free, confidential consultation callback
${pages}

## Frequently asked questions

${faq}
`;
}

export function GET() {
  return new Response(buildLlmsTxt(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
