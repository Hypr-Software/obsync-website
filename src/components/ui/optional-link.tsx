import { cva, type VariantProps } from "class-variance-authority";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/utils";
import { hasValue } from "@/lib/site";

const optionalLinkVariants = cva("", {
  variants: {
    variant: {
      headerPill:
        "inline-flex h-10 items-center gap-2 rounded-full border border-white/15 px-4 text-sm font-medium text-white transition-colors duration-200 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950",
      footerLink:
        "rounded-sm text-sm text-neutral-400 transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 focus-visible:ring-offset-white sm:text-base dark:focus-visible:ring-white dark:focus-visible:ring-offset-neutral-950",
      card: "group flex h-full flex-col rounded-3xl border border-white/10 bg-neutral-900 p-6 transition-colors hover:border-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white",
      storeBadge:
        "inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-white px-5 py-3 text-neutral-950 transition-button duration-200 hover:bg-neutral-200 active:scale-98 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950 sm:w-auto",
    },
  },
  defaultVariants: {
    variant: "footerLink",
  },
});

export type OptionalLinkVariant = VariantProps<typeof optionalLinkVariants>["variant"];

type OptionalLinkProps = Omit<ComponentProps<"a">, "href"> & {
  href: string;
  children: ReactNode;
  variant?: OptionalLinkVariant;
};

/** Renders a link only when `href` is configured; otherwise an inert, non-navigating element. */
export function OptionalLink({ href, children, className, variant, ...props }: OptionalLinkProps) {
  const classes = cn(optionalLinkVariants({ variant }), className);

  if (!hasValue(href)) {
    return (
      <span aria-disabled="true" title="Coming soon" className={classes}>
        {children}
      </span>
    );
  }
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={classes} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
    </a>
  );
}
