import * as React from "react";

import { cn } from "@/lib/utils";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex min-h-28 w-full rounded-xl border border-cyan-200/14 bg-[#040b1c] px-3 py-2 text-base text-slate-100 placeholder:text-slate-500 transition-colors outline-none disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 focus-visible:border-cyan-400/40 focus-visible:ring-2 focus-visible:ring-cyan-400/20",
        className
      )}
      {...props}
    />
  );
}

export { Textarea };
