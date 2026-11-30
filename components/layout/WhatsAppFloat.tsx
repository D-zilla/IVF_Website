import type { WhatsAppContent } from "@/lib/types";
import { WhatsAppIcon } from "@/components/ui/icons";

export interface WhatsAppFloatProps {
  content: WhatsAppContent;
}

export function WhatsAppFloat({ content }: WhatsAppFloatProps) {
  const params = new URLSearchParams();
  if (content.defaultMessage) params.set("text", content.defaultMessage);
  const query = params.toString();
  const href = `https://wa.me/${content.number}${query ? `?${query}` : ""}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={content.label}
      className="group fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#2bd46a] to-brand-green text-white shadow-[0_12px_28px_-8px_rgba(34,180,85,0.7)] ring-1 ring-black/5 transition hover:scale-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent/40 sm:bottom-6 sm:right-6"
    >
      <span aria-hidden="true" className="absolute inset-0 animate-pulse-ring rounded-full bg-brand-green/40" />
      <WhatsAppIcon className="relative h-7 w-7" aria-hidden="true" />
    </a>
  );
}
