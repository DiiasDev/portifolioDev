import * as React from "react";

import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "flex h-10 w-full rounded-xl border border-cyan-200/14 bg-[#040b1c] px-3 text-base text-slate-100 placeholder:text-slate-500 transition-colors outline-none disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 focus-visible:border-cyan-400/40 focus-visible:ring-2 focus-visible:ring-cyan-400/20",
        className
      )}
      {...props}
    />
  );
}

export { Input };
