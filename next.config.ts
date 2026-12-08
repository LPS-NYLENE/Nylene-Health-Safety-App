import type { NextConfig } from "next";
import path from "path";
import { fileURLToPath } from "url";
<<<<<<< HEAD
const projectRoot = path.dirname(fileURLToPath(import.meta.url));
=======

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

>>>>>>> 54d0cb6528cc5cc10d60f0ca8c64d528f9f649fb
const nextConfig: NextConfig = {
  // Keep this app's root even if a parent folder has another package-lock.json
  // (e.g. a stray lockfile on the Desktop).
  outputFileTracingRoot: projectRoot,
};
export default nextConfig;