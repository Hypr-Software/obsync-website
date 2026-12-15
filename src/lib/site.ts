/**
 * Single place to fill in every external value used by the website.
 * Leave a value as an empty string while it's unknown: links using it render
 * as non-navigating elements and optional blocks (e.g. the QR code) are hidden.
 */
export const site = {
  name: "Obsync",
  tagline: "Obsidian Sync for Android. Fixed.",
  description:
    "Obsync keeps your Obsidian vault in sync with GitHub on Android using real, bundled native Git. Pull on open, push on leave, zero background polling.",
  /** Production origin, used for canonical URLs, sitemap and Open Graph. e.g. "https://obsync.app" */
  url: "https://obsync.mdelarue.dev",
  /** Google Play listing, e.g. "https://play.google.com/store/apps/details?id=…" */
  playStoreUrl: "",
  /** Google Play URL for the beta testing phase. While set, every Play Store button points here and the download section shows a beta banner. Leave empty once the listing is in production. */
  betaTestingUrl: "",
  /** Path in /public to a QR code image pointing at the Play listing, e.g. "/play-store-qr.svg" */
  playStoreQrImage: "",
  /** Product screenshots (WebP) shown in the download section, in phone order: center, left, right. Leave empty to fall back to the placeholder frame. */
  screenshots: {
    center: "/images/screenshot-center.webp",
    left: "/images/screenshot-left.webp",
    right: "/images/screenshot-right.webp",
  },
  /** Public source repository */
  githubUrl: "https://github.com/Hypr-Software/obsync",
  /** Contact email for legal pages */
  contactEmail: "pro.mdelarue@gmail.com",
  /** Legal entity or person operating the website */
  legalOwner: "Matthieu Delarue",
  /** Last update date displayed on legal pages */
  legalUpdatedAt: "December 18, 2026",
} as const;

export function hasValue(value: string): boolean {
  return value.trim().length > 0;
}

/**
 * Play Store URL every download button should use: the beta testing track while
 * `site.betaTestingUrl` is set, the production listing otherwise.
 */
export const activePlayStoreUrl = hasValue(site.betaTestingUrl)
  ? site.betaTestingUrl
  : site.playStoreUrl;

/** Whether the app is currently in its beta testing phase. */
export const isBetaTesting = hasValue(site.betaTestingUrl);
