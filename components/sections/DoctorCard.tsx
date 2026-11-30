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
    <Wrapper {...wrapperProps} className="group block text-center">
      <div className="relative mx-auto mb-4 h-[150px] w-[150px] rounded-full bg-[conic-gradient(from_180deg,#ff6a13,#ffa23a,#1e4fe0,#ff5a36,#ff6a13)] p-[3px] shadow-[0_10px_26px_rgba(15,36,99,0.18)] transition duration-500 group-hover:-translate-y-1.5 group-hover:shadow-glow-lg sm:h-[175px] sm:w-[175px]">
        <div className="relative h-full w-full overflow-hidden rounded-full ring-4 ring-white">
        <Image
          src={doctor.image.src}
          alt={doctor.image.alt}
          fill
          sizes="175px"
          className="object-cover transition duration-700 group-hover:scale-110"
        />
        </div>
      </div>
      <div className="text-base font-bold text-brand-navy transition group-hover:text-brand-orange">
        {doctor.name}
      </div>
      <div className="mt-0.5 text-[14px] leading-snug text-muted">{doctor.title}</div>
    </Wrapper>
  );
}
