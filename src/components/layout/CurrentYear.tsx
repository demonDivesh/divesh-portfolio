"use client";

/** Renders the visitor's current year so a statically built page never goes stale. */
export function CurrentYear() {
  return <span suppressHydrationWarning>{new Date().getFullYear()}</span>;
}
