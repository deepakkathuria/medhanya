import { cpSync, mkdirSync, rmSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const maintenance = join(root, "maintenance");

const on =
  String(process.env.MAINTENANCE_MODE || "").toLowerCase() === "true";

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });

if (on) {
  cpSync(join(maintenance, "index.html"), join(dist, "index.html"));
  console.log("Maintenance mode ON — deployed maintenance page only.");
  process.exit(0);
}

const result = spawnSync("npx", ["vite", "build"], {
  cwd: root,
  stdio: "inherit",
  shell: true,
});

process.exit(result.status ?? 1);
