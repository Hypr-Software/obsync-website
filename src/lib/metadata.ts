import type { Metadata } from "next";

import { hasValue, site } from "./site";

export const metadataBase: URL | undefined = hasValue(site.url) ? new URL(site.url) : undefined;

export function buildMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: site.name, type: "website" },
    twitter: { card: "summary_large_image", title, description },
  };
}
