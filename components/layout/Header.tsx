"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { HeaderContent } from "@/lib/types";

export interface HeaderProps {
  content: HeaderContent;
}

export function Header({ content }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || (href === "/treatments" && pathname.startsWith("/treatments/") && pathname !== "/treatments/ivf");
  const ctaExternal = content.ctaHref.startsWith("http");
  const CtaTag = ctaExternal ? "a" : Link;

  useEffect(() => {
    if (!open) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-black/[0.06] bg-white/95 shadow-[0_1px_12px_rgba(23,37,76,0.06)] backdrop-blur supports-[backdrop-filter]:bg-white/85">
      <div className="mx-auto flex h-[68px] max-w-site items-center justify-between gap-6 px-6 sm:h-[86px]">
        <Link href="/" aria-label={`${content.brand.name} home`}>
          <Image
            src="/images/logo.webp"
            alt={content.brand.logoAlt}
            width={198}
            height={88}
            className="h-12 w-auto sm:h-[60px]"
            priority
          />
        </Link>

        <nav
          aria-label="Primary"
          className="hidden lg:flex lg:items-center lg:gap-7"
        >
          {content.nav.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={`relative py-2 text-[15px] font-medium transition hover:text-brand-orange after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-brand-orange after:transition-transform ${
                isActive(link.href) ? "text-brand-orange after:scale-x-100" : "text-ink after:scale-x-0"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <CtaTag
            href={content.ctaHref}
            className="inline-flex items-center justify-center rounded-card bg-brand-orange px-5 py-2.5 text-sm font-bold text-white shadow-[0_6px_16px_rgba(239,118,35,0.28)] transition hover:-translate-y-0.5 hover:bg-brand-orangeDark sm:px-[30px] sm:py-[13px] sm:text-base"
          >
            {content.ctaLabel}
          </CtaTag>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-brand-navy hover:bg-brand-orangeBg lg:hidden"
          >
            {open ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="border-t border-divider bg-white lg:hidden"
      >
        <nav aria-label="Mobile" className="mx-auto max-w-site px-6 py-4">
          <ul className="flex flex-col gap-1">
            {content.nav.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={`block rounded-md px-3 py-3 text-base font-medium hover:bg-brand-orangeBg hover:text-brand-orange ${
                    isActive(link.href) ? "bg-brand-orangeBg text-brand-orange" : "text-ink"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

function MenuIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
    </svg>
  );
}

function CloseIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
    </svg>
  );
}
