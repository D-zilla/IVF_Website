import Image from "next/image";
import Link from "next/link";
import type { FooterColumn, FooterContent } from "@/lib/types";
import { BuildingIcon, PhoneFooterIcon } from "@/components/ui/icons";

export interface FooterProps {
  content: FooterContent;
}

function LinkColumn({ column }: { column: FooterColumn }) {
  return (
    <nav aria-label={column.title}>
      <h2 className="mb-5 text-base font-bold tracking-wide text-white">{column.title}</h2>
      <ul className="space-y-3 text-[15px]">
        {column.links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="text-[#c3ceef] transition hover:text-white">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Footer({ content }: FooterProps) {
  return (
    <footer className="relative isolate overflow-hidden bg-brand-footer pb-8 pt-16 text-white">
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-amber via-brand-orange to-brand-coral" />
      <span aria-hidden="true" className="pointer-events-none absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full bg-brand-blue/30 blur-3xl" />
      <div className="mx-auto max-w-site px-6">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1.2fr_1.3fr] lg:gap-10">
          {/* Brand */}
          <div>
            <Link href="/" aria-label={`${content.brand.name} home`} className="inline-flex">
              <Image
                src="/images/logo.webp"
                alt={content.brand.logoAlt}
                width={184}
                height={52}
                className="mb-5 h-[52px] w-auto brightness-0 invert"
              />
            </Link>
            <p className="max-w-[280px] text-[15px] leading-relaxed text-[#c3ceef]">{content.description}</p>
          </div>

          <LinkColumn column={content.quickLinks} />
          <LinkColumn column={content.services} />

          <div>
            <h2 className="mb-5 text-base font-bold tracking-wide text-white">{content.contact.title}</h2>
            <div className="flex flex-col gap-5">
              <div className="flex items-start gap-3.5">
                <BuildingIcon className="mt-0.5 h-5 w-5 shrink-0 fill-brand-orange" aria-hidden="true" />
                <div className="text-[15px] font-medium">
                  <span className="sr-only">{content.contact.address.label}: </span>
                  {content.contact.address.href ? (
                    <a
                      href={content.contact.address.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-brand-orange"
                    >
                      {content.contact.address.value}
                    </a>
                  ) : (
                    content.contact.address.value
                  )}
                </div>
              </div>
              {content.contact.phones.map((phone) => (
                <div key={phone.value} className="flex items-start gap-3.5">
                  <PhoneFooterIcon className="mt-0.5 h-5 w-5 shrink-0 fill-brand-orange" aria-hidden="true" />
                  <div>
                    <div className="text-sm text-[#c3ceef]">{phone.label}</div>
                    {phone.href ? (
                      <a href={phone.href} className="mt-0.5 block text-[16px] font-bold hover:text-brand-orange">
                        {phone.value}
                      </a>
                    ) : (
                      <div className="mt-0.5 text-[16px] font-bold">{phone.value}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-8 text-sm text-[#c3ceef] sm:flex-row">
          <p>
            {content.copyright.replace("All Rights Reserved.", "").trim()} {content.brand.name}. All rights reserved.
          </p>
          <p className="text-center sm:text-right">
            General information only, not a substitute for medical advice.{" "}
            <Link href="/privacy-policy" className="underline-offset-2 hover:text-white hover:underline">
              Privacy policy
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
