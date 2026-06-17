import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  // Repo root has an unrelated package-lock.json — pin workspace root here.
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
