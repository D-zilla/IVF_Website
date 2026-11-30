import Image from "next/image";
import Link from "next/link";
import type { DoctorCardContent } from "@/lib/types";

export interface DoctorCardProps {
  doctor: DoctorCardContent;
}

export function DoctorCard({ doctor }: DoctorCardProps) {
  const Wrapper: React.ElementType = doctor.href ? Link : "div";
  const wrapperProps = doctor.href ? { href: doctor.href } : {};

  return (
    <Wrapper {...wrapperProps} className="group block">
      <div className="relative mb-5 aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[20px] bg-brand-sand">
        <Image
          src={doctor.image.src}
          alt={doctor.image.alt}
          fill
          sizes="(min-width: 1024px) 270px, 50vw"
          className="object-cover transition duration-[1.2s] ease-out group-hover:scale-105"
        />
      </div>
      <div className="font-serif text-[20px] leading-snug text-brand-navy">{doctor.name}</div>
      <div className="mt-2 inline-block rounded-pill bg-brand-orangeBg px-3 py-1 text-[12.5px] font-medium leading-snug text-brand-orangeDark">{doctor.title}</div>
    </Wrapper>
  );
}
