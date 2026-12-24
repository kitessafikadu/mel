import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Mel Medicated Confectionery PLC",
    short_name: "Mel",
    description: "Sugar-free vitamin C gummies for children, in development.",
    start_url: "/",
    display: "browser",
    background_color: "#ffffff",
    theme_color: "#041c47",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
