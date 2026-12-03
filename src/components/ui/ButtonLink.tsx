import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "@/components/ui/Icons";

type Variant = "primary" | "outline" | "light" | "gold";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  arrow?: boolean;
  external?: boolean;
  ariaLabel?: string;
}

const variants: Record<Variant, string> = {
  primary: "btn btn-primary",
  outline: "btn btn-outline",
  light: "btn btn-light",
  gold: "btn btn-gold",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
  arrow = true,
  external = false,
  ariaLabel,
}: ButtonLinkProps) {
  const classes = `${variants[variant]} ${className}`;
  const content = (
    <>
      <span>{children}</span>
      {arrow && <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />}
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        className={`group ${classes}`}
        target="_blank"
        rel="noreferrer noopener"
        aria-label={ariaLabel}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={`group ${classes}`} aria-label={ariaLabel}>
      {content}
    </Link>
  );
}

interface TextLinkProps {
  href: string;
  children: ReactNode;
  tone?: "dark" | "light";
  className?: string;
}

export function TextLink({
  href,
  children,
  tone = "dark",
  className = "",
}: TextLinkProps) {
  return (
    <Link
      href={href}
      className={`group ${tone === "light" ? "link-arrow-light" : "link-arrow"} ${className}`}
    >
      <span>{children}</span>
      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1.5" />
    </Link>
  );
}
