import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Central do Assinante | VOY Internet",
    short_name: "Central VOY",
    description: "Central do Assinante da VOY Internet.",
    start_url: "/dashboard",
    display: "standalone",
    background_color: "#f1f6ff",
    theme_color: "#2244c7",
    icons: [
      {
        src: "/voy-internet.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
