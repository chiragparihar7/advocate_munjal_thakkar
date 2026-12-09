"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import type { PracticeMenuGroup } from "@/data/practice-areas";
import { cn } from "@/lib/cn";

interface PracticeDropdownProps {
  label: string;
  href: string;
  practiceMenu: PracticeMenuGroup[];
  pathname: string | null;
  active: boolean;
}

/**
 * Desktop "Practice Areas" disclosure menu (mega menu).
 * - Opens on click/tap or Enter/Space; ArrowDown opens and moves into the menu.
 * - Arrow keys, Home and End move between links inside the panel.
 * - Escape closes and returns focus to the trigger; so does clicking outside.
 * - Closes when focus leaves the menu or the route changes.
 * The panel uses the `hidden` attribute when closed, so its links are not focusable.
 */
export default function PracticeDropdown({ label, href, practiceMenu, pathname, active }: PracticeDropdownProps) {
  const currentPath = pathname ?? "";
  // Open only for the path it was opened on: closes automatically after navigation.
  const [openOnPath, setOpenOnPath] = useState<string | null>(null);
  const open = openOnPath === currentPath;

  const containerRef = useRef<HTMLLIElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const focusFirstOnOpen = useRef(false);
  const panelId = useId();

  const links = () => Array.from(panelRef.current?.querySelectorAll<HTMLAnchorElement>("a[href]") ?? []);

  useEffect(() => {
    if (!open) return;

    if (focusFirstOnOpen.current) {
      focusFirstOnOpen.current = false;
      panelRef.current?.querySelector<HTMLAnchorElement>("a[href]")?.focus();
    }

    const onPointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setOpenOnPath(null);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenOnPath(null);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const onButtonKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== "ArrowDown") return;
    event.preventDefault();
    if (open) {
      links()[0]?.focus();
    } else {
      focusFirstOnOpen.current = true;
      setOpenOnPath(currentPath);
    }
  };

  const onPanelKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const items = links();
    const index = items.indexOf(document.activeElement as HTMLAnchorElement);
    let next: HTMLAnchorElement | undefined;

    if (event.key === "ArrowDown") next = items[(index + 1) % items.length];
    else if (event.key === "ArrowUp") next = items[(index - 1 + items.length) % items.length];
    else if (event.key === "Home") next = items[0];
    else if (event.key === "End") next = items[items.length - 1];

    if (next) {
      event.preventDefault();
      next.focus();
    }
  };

  return (
    <li
      ref={containerRef}
      onBlur={(event) => {
        // Close when keyboard focus moves to an element outside the menu.
        const nextFocus = event.relatedTarget as Node | null;
        if (nextFocus && !containerRef.current?.contains(nextFocus)) setOpenOnPath(null);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpenOnPath(open ? null : currentPath)}
        onKeyDown={onButtonKeyDown}
        className={cn(
          "relative flex items-center gap-1.5 py-2 text-[15px] transition-colors duration-300",
          "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-gold after:transition-transform after:duration-300 after:ease-refined",
          active || open ? "text-navy after:scale-x-100" : "text-ink/75 after:scale-x-0 hover:text-navy hover:after:scale-x-100",
        )}
      >
        {label}
        <ChevronDown
          size={15}
          aria-hidden="true"
          className={cn("text-gold-deep transition-transform duration-300", open && "rotate-180")}
        />
      </button>

      <div
        ref={panelRef}
        id={panelId}
        hidden={!open}
        onKeyDown={onPanelKeyDown}
        className="absolute inset-x-0 top-full animate-menu-in border-t border-line bg-white shadow-[0_24px_48px_-24px_rgba(20,43,67,0.35)]"
      >
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-gold/0 via-gold/60 to-gold/0" />
        <div className="container-site max-h-[calc(100vh-var(--header-height)-16px)] overflow-y-auto py-10">
          <div className="grid gap-10 lg:grid-cols-[240px_minmax(0,1fr)] xl:grid-cols-[280px_minmax(0,1fr)]">
            <div className="border-r border-line pr-8">
              <p className="text-[12px] font-semibold uppercase tracking-eyebrow text-gold-deep">{label}</p>
              <p className="mt-4 font-heading text-[1.6rem] leading-snug text-navy">Areas of legal practice</p>
              <p className="mt-3 text-[14px] leading-relaxed text-muted">
                Advice and representation across litigation, family, property, business and advisory matters.
              </p>
              <Link
                href={href}
                className="group mt-6 inline-flex items-center gap-2 text-[14px] font-medium text-navy transition-colors hover:text-gold-deep"
              >
                <span className="link-underline">View All Practice Areas</span>
                <ArrowRight size={15} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-x-8 gap-y-8 xl:grid-cols-4">
              {practiceMenu.map((group) => (
                <div key={group.id}>
                  <p
                    id={`${panelId}-${group.id}`}
                    className="border-b border-line pb-3 text-[12px] font-semibold uppercase leading-snug tracking-[0.14em] text-navy"
                  >
                    {group.title}
                  </p>
                  <ul aria-labelledby={`${panelId}-${group.id}`} className="mt-3 space-y-0.5">
                    {group.areas.map((area) => {
                      const areaHref = `/practice-areas/${area.slug}`;
                      const current = pathname === areaHref;
                      return (
                        <li key={area.slug}>
                          <Link
                            href={areaHref}
                            aria-current={current ? "page" : undefined}
                            onClick={() => setOpenOnPath(null)}
                            className={cn(
                              "group flex items-center justify-between gap-3 py-2 font-heading text-[1.02rem] leading-snug transition-colors",
                              current ? "text-gold-deep" : "text-ink/85 hover:text-navy",
                            )}
                          >
                            {area.title}
                            <ArrowRight
                              size={13}
                              aria-hidden="true"
                              className="shrink-0 -translate-x-1 text-gold-deep opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
                            />
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}
