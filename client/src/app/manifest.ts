import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE.name} | ${SITE.tagline}`,
    short_name: SITE.name,
    description: SITE.description,
    start_url: "/",
    display: "standalone",
    background_color: "#020304",
    theme_color: "#020304",
    lang: "en-LK",
    icons: [{ src: "/icon.png", sizes: "256x256", type: "image/png" }],
  };
}
