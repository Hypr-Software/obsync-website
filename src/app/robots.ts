import type { MetadataRoute } from "next";

import { hasValue, site } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(hasValue(site.url) ? { sitemap: `${site.url}/sitemap.xml` } : {}),
  };
}
