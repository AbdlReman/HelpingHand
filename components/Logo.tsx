import Image from "next/image";
import Link from "next/link";
import { IMAGES } from "@/lib/images";
import { SITE } from "@/lib/constants";

type LogoProps = {
  variant?: "light" | "dark";
  className?: string;
};

export function Logo({ className = "" }: LogoProps) {
  return (
    <Link href="/" className={`group inline-flex items-center ${className}`}>
      <span className="relative block h-12 w-[148px] sm:h-14 sm:w-[168px]">
        <Image
          src={IMAGES.logo}
          alt={SITE.name}
          fill
          className="object-contain object-left"
          sizes="168px"
          priority
        />
      </span>
    </Link>
  );
}
