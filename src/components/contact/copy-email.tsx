"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";

export function CopyEmail({
  email,
  label,
  copiedLabel,
  fullWidth = false,
}: {
  email: string;
  label: string;
  copiedLabel: string;
  fullWidth?: boolean;
}) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <Button
      type="button"
      variant="outline"
      onClick={handleCopy}
      className={cn("justify-center gap-2", fullWidth && "w-full")}
    >
      {copied ? (
        <>
          <Check size={15} className="text-primary" aria-hidden />
          <span>{copiedLabel}</span>
        </>
      ) : (
        <>
          <Copy size={15} aria-hidden />
          <span>{label}</span>
        </>
      )}
    </Button>
  );
}
