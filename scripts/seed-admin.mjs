// Seed an admin user from ADMIN_EMAIL / ADMIN_PASSWORD env vars.
// Usage: npm run seed:admin
import { promises as fs } from "node:fs";
import path from "node:path";
import bcrypt from "bcryptjs";

const root = process.cwd();
const dataDir = path.join(root, "data");
const target = path.join(dataDir, "admin.json");

// Load .env.local for local dev convenience.
try {
  const envPath = path.join(root, ".env.local");
  const raw = await fs.readFile(envPath, "utf-8");
  for (const line of raw.split("\n")) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !(m[1] in process.env)) {
      process.env[m[1]] = m[2].replace(/^"(.*)"$/, "$1");
    }
  }
} catch {
  /* no .env.local — that’s fine */
}

const email = process.env.ADMIN_EMAIL || "admin@kashlan.art";
const password = process.env.ADMIN_PASSWORD;
if (!password) {
  console.error("ADMIN_PASSWORD env var is required.");
  process.exit(1);
}

await fs.mkdir(dataDir, { recursive: true });
const hash = await bcrypt.hash(password, 12);
const user = {
  email,
  passwordHash: hash,
  createdAt: new Date().toISOString()
};
await fs.writeFile(target, JSON.stringify(user, null, 2), "utf-8");
console.log(`Admin seeded: ${email}`);
