import type { NextConfig } from "next";
import { productImagesBaseUrl } from "./src/lib/storage";

// Fotos dos produtos: o <Image> só otimiza imagens do bucket "produtos" do Supabase.
const productImages = productImagesBaseUrl();

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: productImages ? [new URL(`${productImages}/**`)] : [],
  },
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
