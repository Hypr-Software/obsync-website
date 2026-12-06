import { SiteLogo } from "@/components/layout/site-logo";
import { OptionalLink } from "@/components/ui/optional-link";
import { Reveal } from "@/lib/motion";
import { site } from "@/lib/site";

const cols = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "/#features" },
      { label: "How it works", href: "/#how-it-works" },
      { label: "Compare", href: "/#compare" },
      { label: "Download", href: "/#download" },
    ],
  },
  {
    title: "Learn",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
      { label: "FAQ", href: "/#faq" },
      { label: "Source code", href: site.githubUrl },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms of service", href: "/terms" },
      { label: "Privacy policy", href: "/privacy" },
    ],
  },
] as const;

export function SiteFooter() {
  return (
    <footer className="relative w-full overflow-hidden bg-white pt-12 select-none sm:pt-16 dark:bg-neutral-950">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="relative mx-auto w-full max-w-350">
          <div className="grid grid-cols-1 lg:grid-cols-footer gap-10 lg:gap-12">
            <Reveal y={12} className="flex flex-col gap-6">
              <SiteLogo />
              <p className="text-sm sm:text-base text-neutral-950 dark:text-white leading-relaxed max-w-xs">
                {site.name}: Obsidian sync for Android, powered by real Git. Your notes, your repo,
                your rules.
              </p>
            </Reveal>

            {cols.map((col, ci) => (
              <Reveal
                key={col.title}
                y={12}
                delay={0.06 + ci * 0.06}
                className="flex flex-col gap-2"
              >
                <h4 className="text-base sm:text-lg font-medium tracking-tight text-neutral-950 dark:text-white">
                  {col.title}
                </h4>
                <ul className="flex flex-col gap-1">
                  {col.links.map(link => (
                    <li key={link.label}>
                      <OptionalLink href={link.href} variant="footerLink">
                        {link.label}
                      </OptionalLink>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>

          <div className="wordmark-plate relative mt-20 w-full" aria-hidden="true">
            <div className="wordmark-tracking wordmark-shadow-light absolute inset-0 flex justify-center font-bold uppercase leading-none whitespace-nowrap text-white dark:hidden">
              Obsync
            </div>
            <div className="wordmark-tracking wordmark-shadow-dark absolute inset-0 hidden justify-center font-bold uppercase leading-none whitespace-nowrap text-neutral-950 dark:flex">
              Obsync
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-neutral-200 px-4 pb-12 pt-6 sm:px-6 sm:pb-16 lg:px-8 dark:border-neutral-800">
        <div className="mx-auto flex w-full max-w-350 flex-col items-start justify-between gap-4 text-sm text-neutral-500 sm:flex-row sm:items-center dark:text-neutral-400">
          <p>© 2026 {site.name}. Not affiliated with Obsidian.</p>
        </div>
      </div>
    </footer>
  );
}
