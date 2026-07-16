import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "ITShop Equipment Leasing",
    short_name: "ITShop",
    description: "ITShop rental operations and admin notifications.",
    start_url: "/admin/dashboard",
    display: "standalone",
    background_color: "#f2f5f3",
    theme_color: "#087443",
    icons: [
      {
        src: "/favicon_of_itshop.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any"
      }
    ]
  };
}
