import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export function Badge({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border border-transparent bg-foreground/5 px-2 py-1 text-[11px] leading-tight text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}

export function StatusBadge({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded border border-primary/15 bg-accent px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-accent-foreground",
        className,
      )}
    >
      {children}
    </span>
  );
}
