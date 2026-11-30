
import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "DealDone - Local Marketplace",
    short_name: "DealDone",
    description: "Buy and sell locally with DealDone.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0a3d2e",
    orientation: "portrait",
    icons: [
      {
        src: "/icons/dealdone-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icons/dealdone-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
