import * as React from "react";
import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      className={cn(
        "h-11 w-full rounded-xl border border-line bg-transparent px-4 text-sm",
        "placeholder:text-ink/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ochre",
        "dark:border-line-dark dark:placeholder:text-ink-dark/40",
        className
      )}
      {...props}
    />
  );
}

export { Input };
