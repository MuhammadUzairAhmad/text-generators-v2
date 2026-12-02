import type { MetadataRoute } from "next";
import { SITE_NAME } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: "TextGenerators",
    description:
      "Free browser-first Unicode text styles, glitch effects, and handwritten signature tools across 7 languages.",
    start_url: "/",
    display: "standalone",
    background_color: "#fdfcf9",
    theme_color: "#304718",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
