import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex min-h-10 items-center justify-center gap-2 rounded-md text-sm font-medium transition disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9973a]/35",
  {
    variants: {
      variant: {
        default: "bg-[#c9973a] text-[#17140c] hover:bg-[#d9ab4d]",
        secondary: "border border-white/10 bg-white/[0.04] text-[#ece9df] hover:border-[#c9973a]/35 hover:bg-white/[0.07]",
        ghost: "text-[#9b9b92] hover:bg-white/[0.05] hover:text-[#ece9df]",
        danger: "bg-[#d96c6c] text-[#2a0c0c] hover:bg-[#e37b7b]",
        icon: "size-10 border border-white/10 bg-white/[0.04] p-0 text-[#ece9df] hover:border-[#c9973a]/35 hover:bg-white/[0.07]"
      },
      size: {
        default: "px-3.5 py-2",
        sm: "min-h-9 px-3 py-1.5 text-xs",
        lg: "min-h-11 px-5 py-2.5",
        icon: "size-10 p-0"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & {
    asChild?: false;
  };

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant, size, ...props }, ref) => (
  <button className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
));
Button.displayName = "Button";

export { Button, buttonVariants };
