import fs from "fs";
import path from "path";

function parseEnvFile(contents: string) {
  const values: Record<string, string> = {};
  for (const rawLine of contents.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eq = line.indexOf("=");
    if (eq <= 0) continue;
    const key = line.slice(0, eq).trim();
    let value = line.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    values[key] = value;
  }
  return values;
}

function isAppPackage(dir: string) {
  const pkgPath = path.join(dir, "package.json");
  if (!fs.existsSync(pkgPath)) return false;
  try {
    const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8")) as {
      name?: string;
    };
    return pkg.name === "nylene-health-safety";
  } catch {
    return false;
  }
}

function findAppRoot() {
  const start = process.cwd();
  const queue = [start];
  const seen = new Set<string>();

  while (queue.length) {
    const dir = queue.shift()!;
    if (seen.has(dir)) continue;
    seen.add(dir);

    if (isAppPackage(dir)) return dir;

    // Walk up toward drive root.
    const parent = path.dirname(dir);
    if (parent !== dir) queue.push(parent);

    // If cwd is Desktop (or similar), also check immediate children.
    try {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        if (!entry.isDirectory()) continue;
        if (entry.name === "node_modules" || entry.name.startsWith(".")) continue;
        queue.push(path.join(dir, entry.name));
      }
    } catch {
      // ignore unreadable directories
    }

    // Bound search so we don't scan the whole disk.
    if (seen.size > 40) break;
  }

  return start;
}

/**
 * Ensures FIREBASE_* values from the app's .env.local are available even when
 * Next.js incorrectly treats a parent folder (e.g. Desktop) as the workspace root.
 */
export function ensureFirebaseEnvFromLocalFile() {
  if (process.env.FIREBASE_API_KEY?.trim()) {
    return {
      loaded: true,
      alreadyPresent: true,
      root: process.cwd(),
      envPath: null as string | null,
    };
  }

  const root = findAppRoot();
  const envPath = path.join(root, ".env.local");
  if (!fs.existsSync(envPath)) {
    return {
      loaded: false,
      alreadyPresent: false,
      root,
      envPath,
    };
  }

  const parsed = parseEnvFile(fs.readFileSync(envPath, "utf8"));
  for (const [key, value] of Object.entries(parsed)) {
    if (!(key in process.env) || !process.env[key]) {
      process.env[key] = value;
    }
  }

  return {
    loaded: Boolean(process.env.FIREBASE_API_KEY?.trim()),
    alreadyPresent: false,
    root,
    envPath,
  };
}
