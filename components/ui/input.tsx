import * as React from "react";
import { cn } from "@/lib/utils";

export const inputClassName =
  "min-h-10 w-full rounded-md border border-white/10 bg-[#20222b]/85 px-3 py-2 text-sm text-[#ece9df] outline-none transition placeholder:text-[#9b9b92]/55 focus:border-[#c9973a]/55 focus:ring-2 focus:ring-[#c9973a]/12";

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => <input className={cn(inputClassName, className)} ref={ref} {...props} />
);
Input.displayName = "Input";

export const Select = React.forwardRef<HTMLSelectElement, React.SelectHTMLAttributes<HTMLSelectElement>>(
  ({ className, ...props }, ref) => <select className={cn(inputClassName, "cursor-pointer", className)} ref={ref} {...props} />
);
Select.displayName = "Select";
