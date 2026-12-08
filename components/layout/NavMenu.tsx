"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Mail, Menu, Phone, X } from "lucide-react";
import Button from "@/components/ui/Button";
import { isPlaceholder, site } from "@/data/site";
import { cn } from "@/lib/cn";

interface NavMenuProps {
  /** Current pathname, or null when it is not yet known (static fallback). */
  pathname: string | null;
}

function isActive(pathname: string | null, href: string): boolean {
  if (!pathname) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Desktop navigation links plus the mobile menu toggle and panel. */
export default function NavMenu({ pathname }: NavMenuProps) {
  // The menu is open only for the path it was opened on, so it closes
  // automatically after navigation without an effect.
  const [openOnPath, setOpenOnPath] = useState<string | null>(null);
  const currentPath = pathname ?? "";
  const open = openOnPath === currentPath;

  const close = () => setOpenOnPath(null);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenOnPath(null);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const { phone, phoneHref, email } = site.contact;

  return (
    <>
      <nav aria-label="Main" className="hidden items-center gap-10 lg:flex">
        <ul className="flex items-center gap-9">
          {site.navigation.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative py-2 text-[15px] transition-colors duration-300",
                    "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-gold after:transition-transform after:duration-300 after:ease-refined",
                    active
                      ? "text-navy after:scale-x-100"
                      : "text-ink/75 after:scale-x-0 hover:text-navy hover:after:scale-x-100",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
        <Button href="/contact" size="md">
          Arrange a Consultation
        </Button>
      </nav>

      <button
        type="button"
        onClick={() => (open ? close() : setOpenOnPath(currentPath))}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        className="-mr-2 flex h-11 w-11 items-center justify-center text-navy lg:hidden"
      >
        {open ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
      </button>

      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-[var(--header-height)] z-40 overflow-y-auto border-t border-line bg-white lg:hidden"
      >
        <nav aria-label="Mobile" className="container-site flex min-h-full flex-col py-8">
          <ul className="divide-y divide-line border-b border-line">
            {site.navigation.map((item, index) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={close}
                    aria-current={active ? "page" : undefined}
                    className="group flex items-center justify-between py-5"
                  >
                    <span className="flex items-baseline gap-5">
                      <span className="font-heading text-sm text-gold-deep">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={cn(
                          "font-heading text-[1.75rem] leading-none",
                          active ? "text-gold-deep" : "text-navy",
                        )}
                      >
                        {item.label}
                      </span>
                    </span>
                    <ArrowRight size={18} aria-hidden="true" className="text-muted transition-transform group-hover:translate-x-1" />
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-auto space-y-4 pt-10 text-[15px] text-muted">
            {phoneHref ? (
              <a href={`tel:${phoneHref}`} className="flex items-center gap-3 hover:text-navy">
                <Phone size={16} aria-hidden="true" className="text-gold-deep" /> {phone}
              </a>
            ) : null}
            {!isPlaceholder(email) ? (
              <a href={`mailto:${email}`} className="flex items-center gap-3 hover:text-navy">
                <Mail size={16} aria-hidden="true" className="text-gold-deep" /> {email}
              </a>
            ) : null}
            <Button href="/contact" size="lg" className="w-full" onClick={close}>
              Arrange a Consultation
            </Button>
          </div>
        </nav>
      </div>
    </>
  );
}
