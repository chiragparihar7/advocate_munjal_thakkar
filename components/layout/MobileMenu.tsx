"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { ArrowRight, ChevronDown, Mail, Phone } from "lucide-react";
import Button from "@/components/ui/Button";
import type { PracticeMenuGroup } from "@/data/practice-areas";
import { isPlaceholder, site } from "@/data/site";
import { cn } from "@/lib/cn";

interface MobileMenuProps {
  id: string;
  open: boolean;
  pathname: string | null;
  practiceMenu: PracticeMenuGroup[];
  isActive: (href: string) => boolean;
  onNavigate: () => void;
}

/**
 * Full-height mobile navigation panel with an expandable Practice Areas
 * submenu. Hidden panels use the `hidden` attribute so their links are
 * removed from the tab order.
 */
export default function MobileMenu({ id, open, pathname, practiceMenu, isActive, onNavigate }: MobileMenuProps) {
  const [practiceOpen, setPracticeOpen] = useState(false);
  const submenuId = useId();
  const { phone, phoneHref, email } = site.contact;

  return (
    <div
      id={id}
      hidden={!open}
      className="fixed inset-x-0 bottom-0 top-[var(--header-height)] z-40 animate-menu-in overflow-y-auto overscroll-contain border-t border-line bg-white lg:hidden"
    >
      <nav aria-label="Mobile" className="container-site flex min-h-full flex-col py-6">
        <ul className="divide-y divide-line border-b border-line">
          {site.navigation.map((item, index) => {
            const active = isActive(item.href);
            const number = (
              <span className="w-6 font-heading text-sm text-gold-deep">{String(index + 1).padStart(2, "0")}</span>
            );

            if (item.menu === "practice-areas") {
              return (
                <li key={item.href}>
                  <div className="flex items-center justify-between gap-4">
                    <Link
                      href={item.href}
                      onClick={onNavigate}
                      aria-current={pathname === item.href ? "page" : undefined}
                      className="flex min-h-[64px] flex-1 items-baseline gap-5 py-4"
                    >
                      {number}
                      <span className={cn("font-heading text-[1.65rem] leading-none", active ? "text-gold-deep" : "text-navy")}>
                        {item.label}
                      </span>
                    </Link>
                    <button
                      type="button"
                      aria-expanded={practiceOpen}
                      aria-controls={submenuId}
                      aria-label={practiceOpen ? "Hide practice areas" : "Show practice areas"}
                      onClick={() => setPracticeOpen((value) => !value)}
                      className="flex h-12 w-12 items-center justify-center border border-line text-navy"
                    >
                      <ChevronDown
                        size={20}
                        aria-hidden="true"
                        className={cn("transition-transform duration-300", practiceOpen && "rotate-180")}
                      />
                    </button>
                  </div>

                  <div id={submenuId} hidden={!practiceOpen} className="animate-menu-in pb-6 pl-11">
                    {practiceMenu.map((group) => (
                      <div key={group.id} className="mt-4 first:mt-0">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">{group.title}</p>
                        <ul className="mt-1">
                          {group.areas.map((area) => {
                            const href = `/practice-areas/${area.slug}`;
                            return (
                              <li key={area.slug}>
                                <Link
                                  href={href}
                                  onClick={onNavigate}
                                  aria-current={pathname === href ? "page" : undefined}
                                  className={cn(
                                    "flex min-h-[44px] items-center text-[16px]",
                                    pathname === href ? "text-gold-deep" : "text-ink/85",
                                  )}
                                >
                                  {area.title}
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    ))}
                  </div>
                </li>
              );
            }

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  aria-current={active ? "page" : undefined}
                  className="group flex min-h-[64px] items-center justify-between py-4"
                >
                  <span className="flex items-baseline gap-5">
                    {number}
                    <span className={cn("font-heading text-[1.65rem] leading-none", active ? "text-gold-deep" : "text-navy")}>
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
            <a href={`tel:${phoneHref}`} className="flex min-h-[44px] items-center gap-3 hover:text-navy">
              <Phone size={16} aria-hidden="true" className="text-gold-deep" /> {phone}
            </a>
          ) : null}
          {!isPlaceholder(email) ? (
            <a href={`mailto:${email}`} className="flex min-h-[44px] items-center gap-3 hover:text-navy">
              <Mail size={16} aria-hidden="true" className="text-gold-deep" /> {email}
            </a>
          ) : null}
          <Button href="/contact" size="lg" className="w-full" onClick={onNavigate}>
            Arrange a Consultation
          </Button>
        </div>
      </nav>
    </div>
  );
}
