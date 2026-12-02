import type { MetadataRoute } from "next";
import { absoluteUrl, isPublicSite } from "@/lib/metadata";

export default function robots(): MetadataRoute.Robots {
  return isPublicSite
    ? {
        rules: {
          userAgent: "*",
          allow: "/",
        },
        sitemap: absoluteUrl("/sitemap.xml"),
      }
    : {
        rules: {
          userAgent: "*",
          disallow: "/",
        },
      };
}
