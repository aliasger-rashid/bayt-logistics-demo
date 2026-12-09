import type { NextConfig } from "next";

// Fully static build: `next build` writes plain HTML/CSS/JS to /out,
// which Vercel (or any static host / nginx) can serve as-is.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
