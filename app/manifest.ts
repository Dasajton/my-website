import type { MetadataRoute } from "next";

/**
 * Name und Symbol für den Startbildschirm. Bewusst keine PWA: Die Website
 * öffnet sich im normalen Browser und speichert nichts offline.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "David Sajitz",
    short_name: "David Sajitz",
    start_url: "/",
    display: "browser",
    background_color: "#b4d6ff",
    theme_color: "#b4d6ff",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      // Kleinere Buchstaben, damit Android beim Zuschneiden nichts abtrennt.
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
