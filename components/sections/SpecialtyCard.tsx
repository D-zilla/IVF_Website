import Image from "next/image";
import type { SpecialtyCardContent } from "@/lib/types";
import { FeatureIcon } from "@/components/ui/FeatureIcon";

export interface SpecialtyCardProps {
  item: SpecialtyCardContent;
}

export function SpecialtyCard({ item }: SpecialtyCardProps) {
  return (
    <div className="flex h-full flex-col items-center rounded-card bg-white px-[18px] py-[30px] text-center shadow-card ring-1 ring-black/[0.04] transition hover:-translate-y-1.5 hover:shadow-[0_14px_30px_rgba(0,0,0,0.12)]">
      {item.iconSrc ? (
        <Image
          src={item.iconSrc}
          alt=""
          width={52}
          height={60}
          sizes="52px"
          className="mb-[18px] h-[60px] w-[52px]"
        />
      ) : (
        <span className="mb-5 flex h-[76px] w-[76px] items-center justify-center rounded-full bg-brand-orangeBg">
          <FeatureIcon name={item.icon ?? "ivf"} className="h-[42px] w-[42px] text-brand-orange" />
        </span>
      )}
      <h3 className="mb-2 text-[19px] font-bold leading-snug text-brand-navy">{item.title}</h3>
      {item.description && (
        <p className="text-[14px] leading-[1.6] text-muted">{item.description}</p>
      )}
    </div>
  );
}
