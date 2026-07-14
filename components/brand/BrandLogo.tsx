import Image from "next/image";
import { cn } from "@/lib/utils";

type BrandLogoProps = {
  className?: string;
  markClassName?: string;
  subtitle?: string;
};

export function BrandLogo({ className, markClassName, subtitle }: BrandLogoProps) {
  return (
    <span className={cn("flex items-center gap-3", className)}>
      <span
        className={cn(
          "flex size-10 items-center justify-center rounded-md border border-[#c9973a]/25 bg-[#c9973a]/10 p-1",
          markClassName
        )}
      >
        <Image
          alt="Indobox logo"
          className="block h-full w-full object-contain"
          height={96}
          priority
          src="/indobox-logo.png"
          width={96}
        />
      </span>
      <span>
        <span className="brand-wordmark block text-[0.95rem] text-[#ece9df]">Indobox</span>
        {subtitle ? <span className="mt-1 block text-xs font-medium text-[#9b9b92]">{subtitle}</span> : null}
      </span>
    </span>
  );
}
