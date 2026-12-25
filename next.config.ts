import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The deployer serves the static files in out/.
  output: "export",
  images: { unoptimized: true },
  reactCompiler: true,
  // Repo root has an unrelated package-lock.json — pin workspace root here.
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
