import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva("inline-flex w-max items-center rounded-full px-2.5 py-1 text-xs font-medium", {
  variants: {
    variant: {
      default: "bg-[#3f8f83]/20 text-[#7cc8ba] ring-1 ring-[#3f8f83]/30",
      muted: "border border-white/10 bg-white/[0.04] text-[#9b9b92]",
      gold: "bg-[#c9973a]/16 text-[#e0b75b] ring-1 ring-[#c9973a]/25",
      danger: "bg-[#d96c6c] text-[#2a0c0c]"
    }
  },
  defaultVariants: {
    variant: "default"
  }
});

export function Badge({
  className,
  variant,
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & VariantProps<typeof badgeVariants>) {
  return <span className={cn(badgeVariants({ variant, className }))} {...props} />;
}
