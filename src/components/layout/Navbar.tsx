"use client";

import Link from "next/link";
import { Download, Menu, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { navLinks, personal } from "@/data/personal";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { buttonBase, buttonVariants } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeMenu = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section that crosses the upper-middle of the viewport.
  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(2));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300",
        scrolled || open
          ? "border-line bg-bg/90 backdrop-blur-xl"
          : "border-transparent bg-transparent",
      )}
    >
      <nav aria-label="Primary" className="mx-auto flex h-[var(--nav-h)] max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/#home"
          aria-label="Divesh Sharma, back to top"
          className="inline-flex min-h-11 items-center font-display text-2xl font-bold tracking-tighter text-fg"
        >
          DS<span className="text-accent">.</span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const isActive = active === link.href.slice(2);
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "relative rounded-md px-3.5 py-2 text-sm transition-colors",
                    isActive ? "text-fg" : "text-fg-2 hover:text-fg",
                  )}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-x-3.5 -bottom-0.5 h-px origin-left bg-accent transition-transform duration-300",
                      isActive ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        <div className="hidden items-center gap-2 lg:flex">
          <SocialLinks />
          <a
            href={personal.resumeHref}
            download={personal.resumeFileName}
            className={cn(buttonBase, buttonVariants.secondary, "min-h-10 px-4")}
          >
            Resume
          </a>
        </div>

        <button
          ref={toggleRef}
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-md text-fg lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
        </button>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="border-t border-line bg-bg/95 px-5 pb-6 pt-3 backdrop-blur-xl lg:hidden"
      >
        <ul className="flex flex-col">
          {navLinks.map((link) => (
            <li key={link.href} className="border-b border-line">
              <a
                href={link.href}
                onClick={closeMenu}
                aria-current={active === link.href.slice(2) ? "true" : undefined}
                className={cn(
                  "flex min-h-12 items-center font-display text-xl",
                  active === link.href.slice(2) ? "text-accent" : "text-fg",
                )}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-5 flex items-center justify-between">
          <SocialLinks />
          <a
            href={personal.resumeHref}
            download={personal.resumeFileName}
            className={cn(buttonBase, buttonVariants.primary)}
          >
            <Download className="size-4" aria-hidden="true" />
            Resume
          </a>
        </div>
      </div>
    </header>
  );
}
