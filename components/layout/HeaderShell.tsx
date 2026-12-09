"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { cn } from "@/lib/cn";

function subscribe(onChange: () => void): () => void {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

const getScrolled = () => window.scrollY > 8;
const getServerScrolled = () => false;

/**
 * Sticky header wrapper that adds a soft shadow once the page is scrolled.
 * Server-rendered children are passed through unchanged.
 *
 * Note: no backdrop-filter here. It would make the header the containing
 * block for the fixed-position mobile menu panel.
 */
export default function HeaderShell({ children }: { children: ReactNode }) {
  const scrolled = useSyncExternalStore(subscribe, getScrolled, getServerScrolled);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 bg-white transition-shadow duration-300",
        scrolled ? "shadow-[0_10px_30px_-18px_rgba(20,43,67,0.35)]" : "shadow-none",
      )}
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-gold/0 via-gold to-gold/0"
      />
      {children}
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-x-0 bottom-0 h-px bg-line transition-opacity duration-300",
          scrolled ? "opacity-0" : "opacity-100",
        )}
      />
    </header>
  );
}
