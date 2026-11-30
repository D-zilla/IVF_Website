"use client";

import { useId, useState } from "react";
import type { FAQItem, FAQSectionContent } from "@/lib/types";
import { PlusIcon } from "@/components/ui/icons";

export interface FAQAccordionProps {
  content: FAQSectionContent;
}

export function FAQAccordion({ content }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section aria-labelledby="faq-heading" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-site px-6">
        <div className="mx-auto mb-12 max-w-3xl text-center" data-reveal>
          <span className="eyebrow">{content.eyebrow ?? "FAQs"}</span>
          <h2 id="faq-heading" className="section-title">
            {content.heading}
          </h2>
        </div>
        <div className="mx-auto grid max-w-[860px] grid-cols-1 gap-y-3.5" data-reveal>
          {content.items.map((item, i) => (
            <FaqItem
              key={item.question}
              item={item}
              open={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function FaqItem({
  item,
  open,
  onToggle,
}: {
  item: FAQItem;
  open: boolean;
  onToggle: () => void;
}) {
  const panelId = useId();
  return (
    <div
      className={`overflow-hidden rounded-2xl bg-white ring-1 transition duration-300 ${
        open
          ? "shadow-lift ring-brand-orange/40"
          : "shadow-[0_3px_14px_rgba(15,36,99,0.06)] ring-brand-navy/[0.07] hover:ring-brand-orange/30"
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={panelId}
        className={`flex w-full items-center justify-between gap-3.5 px-6 py-5 text-left text-[16.5px] font-bold transition-colors ${
          open ? "text-brand-orange" : "text-brand-navy hover:text-brand-orange"
        }`}
      >
        {item.question}
        <span
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition duration-300 ${
            open
              ? "rotate-45 bg-gradient-to-br from-brand-amber to-brand-orange shadow-glow"
              : "bg-brand-orangeBg"
          }`}
          aria-hidden="true"
        >
          <PlusIcon className={`h-3 w-3 ${open ? "fill-white" : "fill-brand-orange"}`} />
        </span>
      </button>
      <div
        id={panelId}
        role="region"
        className="grid transition-all duration-300 ease-in-out"
        style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <p className="px-6 pb-6 text-[15px] leading-[1.7] text-muted">
            {item.answer}
          </p>
        </div>
      </div>
    </div>
  );
}
