import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Export estático: `next build` genera la carpeta `out/`,
  // que Cloudflare Pages sirve directamente (sin servidor).
  output: "export",
  images: {
    // La optimización de imágenes requiere servidor; no está disponible en export estático.
    unoptimized: true,
  },
  // cacheComponents y partialPrefetching no son compatibles con `output: "export"`.
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
