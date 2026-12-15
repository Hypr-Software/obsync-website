import { OptionalLink } from "@/components/ui/optional-link";
import { activePlayStoreUrl, hasValue } from "@/lib/site";

function PlayMark() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-6 w-6">
      <path d="M5.1 2.7c-.36.25-.6.72-.6 1.35v15.9c0 .63.24 1.1.6 1.35L13.8 12 5.1 2.7Z" />
      <path d="m15.05 10.66 2.39-2.55L7.34 2.7l7.71 7.96Z" />
      <path d="m15.05 13.34-7.71 7.96 10.1-5.41-2.39-2.55Z" />
      <path d="m16.19 12 2.79 2.98 1.01-.54c.68-.37 1.01-.9 1.01-1.44s-.33-1.07-1.01-1.44l-1.01-.54L16.19 12Z" />
    </svg>
  );
}

/**
 * Google Play download button. Renders nothing (or a "coming soon" hint) until
 * a Play Store URL is configured (beta testing track or production listing), so
 * it can be dropped into the header and download section without leaking a
 * broken link.
 */
export function PlayStoreButton({
  className,
  onClick,
  fallback = "none",
}: {
  className?: string;
  onClick?: () => void;
  fallback?: "none" | "coming-soon";
}) {
  if (!hasValue(activePlayStoreUrl)) {
    if (fallback === "coming-soon") {
      return (
        <span
          aria-disabled="true"
          className="inline-flex items-center gap-2 rounded-2xl border border-dashed border-neutral-300 px-5 py-3 text-sm font-medium text-neutral-500 dark:border-neutral-700 dark:text-neutral-400"
        >
          Coming soon on Google Play
        </span>
      );
    }
    return null;
  }

  return (
    <OptionalLink
      href={activePlayStoreUrl}
      variant="storeBadge"
      className={className}
      onClick={onClick}
    >
      <PlayMark />
      <span className="flex flex-col items-start">
        <span className="text-xs leading-none opacity-75">Get it on</span>
        <span className="mt-1 text-sm font-medium leading-none">Google Play</span>
      </span>
    </OptionalLink>
  );
}
