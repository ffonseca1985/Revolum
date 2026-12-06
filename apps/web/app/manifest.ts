import type { MetadataRoute } from "next";

export const dynamic = "force-static";

/** Web app manifest: installable PWA (E5). Name is neutral on purpose (RN-65). */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Evolum",
    short_name: "Evolum",
    description: "Uma escola da vida, gratuita, no seu ritmo.",
    lang: "pt-BR",
    start_url: "/today",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#f7f5f0",
    theme_color: "#1f5f3f",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
