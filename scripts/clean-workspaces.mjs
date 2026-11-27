import fs from "node:fs";
import path from "node:path";
import { loadWorkspaces, rootDir } from "./lib/workspaces.mjs";

const generated = ["dist", "dist-test", ".adaptivejs", ".adaptive-temp", ".vercel"];

fs.rmSync(path.join(rootDir, "dist-test"), { recursive: true, force: true });

for (const workspace of loadWorkspaces()) {
  for (const entry of generated) {
    const target = path.join(workspace.absDir, entry);
    if (!fs.existsSync(target)) continue;
    fs.rmSync(target, { recursive: true, force: true });
    console.log(`[clean] removed ${path.relative(process.cwd(), target)}`);
  }
}
