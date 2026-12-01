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
    <section aria-labelledby="faq-heading" className="bg-white py-20 sm:py-28">
      <div className="mx-auto grid max-w-site gap-12 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div data-reveal>
          <span className="eyebrow">{content.eyebrow ?? "FAQs"}</span>
          <h2 id="faq-heading" className="section-title">
            {content.heading}
          </h2>
        </div>
        <div className="border-t border-brand-navy/15" data-reveal>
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
    <div className="border-b border-brand-navy/15">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={panelId}
        className="flex w-full items-center justify-between gap-6 py-6 text-left font-serif text-[20px] leading-snug text-brand-navy transition-colors hover:text-brand-orange"
      >
        {item.question}
        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition duration-500 ${
            open ? "rotate-45 border-brand-orange bg-brand-orange" : "border-brand-navy/20"
          }`}
          aria-hidden="true"
        >
          <PlusIcon className={`h-3 w-3 ${open ? "fill-white" : "fill-brand-orange"}`} />
        </span>
      </button>
      <div
        id={panelId}
        role="region"
        className="grid transition-all duration-500 ease-out"
        style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <p className="max-w-[620px] pb-7 text-[16px] leading-[1.75] text-muted">
            {item.answer}
          </p>
        </div>
      </div>
    </div>
  );
}
