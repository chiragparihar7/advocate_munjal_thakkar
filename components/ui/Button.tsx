import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "secondary" | "light" | "outline-light" | "text";
type ButtonSize = "md" | "lg";

const base =
  "group inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-[2px] font-body font-medium tracking-[0.01em] transition-colors duration-300 ease-refined disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-navy text-white hover:bg-navy-light",
  secondary: "border border-navy/80 text-navy hover:bg-navy hover:text-white",
  light: "bg-white text-navy hover:bg-ivory",
  "outline-light":
    "border border-white/40 text-white hover:border-white hover:bg-white hover:text-navy",
  text: "text-navy hover:text-gold-deep",
};

const sizes: Record<ButtonSize, string> = {
  md: "h-11 px-6 text-[15px]",
  lg: "h-[52px] px-8 text-[15px]",
};

interface StyleProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

type AnchorAttributes = Omit<ComponentPropsWithoutRef<"a">, "className" | "children" | "href">;
type ButtonAttributes = Omit<ComponentPropsWithoutRef<"button">, "className" | "children">;

export type ButtonProps = StyleProps &
  ((AnchorAttributes & { href: string }) | (ButtonAttributes & { href?: undefined }));

function isExternal(href: string): boolean {
  return /^(https?:|mailto:|tel:)/.test(href);
}

/**
 * Renders a Next.js <Link> for internal routes, an <a> for external,
 * mailto: and tel: links, or a <button> when no href is given.
 */
export default function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...attributes
}: ButtonProps) {
  const classes = cn(base, variants[variant], variant !== "text" && sizes[size], className);

  if (typeof attributes.href === "string") {
    const { href, ...anchorProps } = attributes as AnchorAttributes & { href: string };

    if (isExternal(href)) {
      return (
        <a href={href} className={classes} {...anchorProps}>
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} {...anchorProps}>
        {children}
      </Link>
    );
  }

  const { type = "button", ...buttonProps } = attributes as ButtonAttributes;

  return (
    <button type={type} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
