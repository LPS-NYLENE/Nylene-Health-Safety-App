import type { NextConfig } from "next";
import path from "path";
import { fileURLToPath } from "url";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  // Keep this app's root even if a parent folder has another package-lock.json
  // (e.g. a stray lockfile on the Desktoppp).
  outputFileTracingRoot: projectRoot,
};

export default nextConfig;
