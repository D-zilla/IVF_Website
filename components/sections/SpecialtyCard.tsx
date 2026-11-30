import Image from "next/image";
import type { SpecialtyCardContent } from "@/lib/types";
import { FeatureIcon } from "@/components/ui/FeatureIcon";

export interface SpecialtyCardProps {
  item: SpecialtyCardContent;
}

export function SpecialtyCard({ item }: SpecialtyCardProps) {
  return (
    <div className="card-lift group relative flex h-full flex-col overflow-hidden px-6 pb-8 pt-8">
      {/* Orange wash that rises on hover */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-brand-amber via-brand-orange to-brand-coral transition-all duration-500 group-hover:h-1.5"
      />
      <span
        aria-hidden="true"
        className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brand-orangeBg transition-transform duration-500 group-hover:scale-[2.2]"
      />
      {item.iconSrc ? (
        <Image
          src={item.iconSrc}
          alt=""
          width={52}
          height={60}
          sizes="52px"
          className="relative mb-[18px] h-[60px] w-[52px]"
        />
      ) : (
        <span className="relative mb-6 flex h-[68px] w-[68px] items-center justify-center rounded-[20px] bg-gradient-to-br from-brand-amber via-brand-orange to-brand-coral text-white shadow-glow transition duration-500 group-hover:-rotate-6 group-hover:scale-105">
          <FeatureIcon name={item.icon ?? "ivf"} className="h-8 w-8" />
        </span>
      )}
      <h3 className="relative mb-2.5 text-[19px] font-bold leading-snug text-brand-navy">
        {item.title}
      </h3>
      {item.description && (
        <p className="relative text-[14.5px] leading-[1.65] text-muted">{item.description}</p>
      )}
    </div>
  );
}
