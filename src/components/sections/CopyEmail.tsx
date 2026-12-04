"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";
import { buttonBase, buttonVariants } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2200);
    return () => clearTimeout(t);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      // Clipboard can be blocked (permissions, insecure context). The mailto link still works.
      setCopied(false);
    }
  }

  return (
    <>
      <button type="button" onClick={copy} className={cn(buttonBase, buttonVariants.secondary)}>
        {copied ? <Check className="size-4 text-accent-2" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
        {copied ? "Copied" : "Copy email"}
      </button>
      <span role="status" className="sr-only">
        {copied ? "Email address copied to clipboard" : ""}
      </span>
    </>
  );
}
