import type { TopBarContent } from "@/lib/types";
import { LocationIcon, PhoneIcon } from "@/components/ui/icons";

export interface TopBarProps {
  content: TopBarContent;
}

export function TopBar({ content }: TopBarProps) {
  return (
    <div className="bg-gradient-to-r from-brand-navyDeep via-brand-navy to-[#13308a] text-white">
      <div className="mx-auto flex h-10 max-w-site items-center justify-center gap-6 px-6 text-[13px] font-medium sm:justify-end sm:gap-10 sm:text-sm">
        <span className="flex items-center gap-2">
          <LocationIcon className="h-4 w-4 text-brand-amber" aria-hidden="true" />
          {content.location}
        </span>
        <a
          href={`tel:${content.phone.tel}`}
          className="flex items-center gap-2 hover:underline"
          aria-label={`${content.phone.label} ${content.phone.display}`}
        >
          <PhoneIcon className="h-4 w-4 fill-brand-amber text-brand-amber" aria-hidden="true" />
          {content.phone.display}
        </a>
      </div>
    </div>
  );
}
