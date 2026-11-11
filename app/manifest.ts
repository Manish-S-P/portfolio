import type { MetadataRoute } from "next";

// Lets Android offer "Add to Home screen" with a proper icon and splash colours.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Manish S P · Software Engineer",
    short_name: "Manish S P",
    description: "Portfolio of Manish S P, a software engineer in Bengaluru.",
    start_url: "/",
    display: "standalone",
    background_color: "#c8232c",
    theme_color: "#c8232c",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
