import Image from "next/image";
import type { SpecialtyCardContent } from "@/lib/types";
import { FeatureIcon } from "@/components/ui/FeatureIcon";

export interface SpecialtyCardProps {
  item: SpecialtyCardContent;
  index?: number;
}

export function SpecialtyCard({ item, index }: SpecialtyCardProps) {
  return (
    <div className="card-lift group flex h-full flex-col bg-brand-cream p-7">
      <div className="mb-10 flex items-start justify-between">
        {item.iconSrc ? (
          <Image src={item.iconSrc} alt="" width={44} height={44} sizes="44px" className="h-11 w-11" />
        ) : (
          <FeatureIcon name={item.icon ?? "ivf"} className="h-9 w-9 text-brand-orange" />
        )}
        {index !== undefined && (
          <span className="font-serif text-[15px] italic text-brand-navy/40">
            {String(index + 1).padStart(2, "0")}
          </span>
        )}
      </div>
      <h3 className="mb-3 font-serif text-[23px] leading-snug text-brand-navy">{item.title}</h3>
      {item.description && (
        <p className="text-[15px] leading-[1.7] text-muted">{item.description}</p>
      )}
    </div>
  );
}
