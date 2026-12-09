"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import MobileMenu from "@/components/layout/MobileMenu";
import PracticeDropdown from "@/components/layout/PracticeDropdown";
import Button from "@/components/ui/Button";
import type { PracticeMenuGroup } from "@/data/practice-areas";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";

interface NavMenuProps {
  /** Current pathname, or null when it is not yet known (static fallback). */
  pathname: string | null;
  practiceMenu: PracticeMenuGroup[];
}

/** Desktop navigation (with the Practice Areas dropdown) and the mobile menu. */
export default function NavMenu({ pathname, practiceMenu }: NavMenuProps) {
  // The mobile menu is open only for the path it was opened on, so it closes
  // automatically after navigation without an effect.
  const [openOnPath, setOpenOnPath] = useState<string | null>(null);
  const currentPath = pathname ?? "";
  const open = openOnPath === currentPath;
  const toggleRef = useRef<HTMLButtonElement>(null);
  const mobileMenuId = useId();

  const isActive = (href: string) => {
    if (!pathname) return false;
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const close = () => setOpenOnPath(null);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenOnPath(null);
        toggleRef.current?.focus();
      }
    };
    // Lock page scroll and make content behind the panel inert.
    const background = [document.getElementById("main-content"), document.getElementById("site-footer")];
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    background.forEach((element) => element?.setAttribute("inert", ""));
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      background.forEach((element) => element?.removeAttribute("inert"));
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      <nav aria-label="Main" className="hidden items-center gap-10 lg:flex">
        <ul className="flex items-center gap-7 xl:gap-9">
          {site.navigation.map((item) =>
            item.menu === "practice-areas" ? (
              <PracticeDropdown
                key={item.href}
                label={item.label}
                href={item.href}
                practiceMenu={practiceMenu}
                pathname={pathname}
                active={isActive(item.href)}
              />
            ) : (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={cn(
                    "relative py-2 text-[15px] transition-colors duration-300",
                    "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-gold after:transition-transform after:duration-300 after:ease-refined",
                    isActive(item.href)
                      ? "text-navy after:scale-x-100"
                      : "text-ink/75 after:scale-x-0 hover:text-navy hover:after:scale-x-100",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ),
          )}
        </ul>
        <Button href="/contact" size="md" className="hidden xl:inline-flex">
          Arrange a Consultation
        </Button>
      </nav>

      <button
        ref={toggleRef}
        type="button"
        onClick={() => (open ? close() : setOpenOnPath(currentPath))}
        aria-expanded={open}
        aria-controls={mobileMenuId}
        aria-label={open ? "Close menu" : "Open menu"}
        className="-mr-2 flex h-11 w-11 items-center justify-center text-navy lg:hidden"
      >
        {open ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
      </button>

      <MobileMenu
        id={mobileMenuId}
        open={open}
        pathname={pathname}
        practiceMenu={practiceMenu}
        isActive={isActive}
        onNavigate={close}
      />
    </>
  );
}
