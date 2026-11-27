import process from 'node:process';globalThis._importMeta_=globalThis._importMeta_||{url:"file:///_entry.js",env:process.env};import { existsSync, createReadStream } from 'node:fs';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { s as setResponseHeader } from './nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'fast-glob';
import 'node:crypto';

const MARKER = path.join("server", "server-modules.json");
const PRIVATE_FILES = /* @__PURE__ */ new Set(["index.html", "build-meta.json"]);
function resolveRuntimeRoot() {
  const candidates = [
    process.env.ADAPTIVE_RUNTIME_ROOT,
    path.resolve(process.cwd(), "adaptive-runtime"),
    path.resolve(process.cwd(), "server", "adaptive-runtime")
  ];
  try {
    let dir = path.dirname(fileURLToPath(globalThis._importMeta_.url));
    for (let i = 0; i < 5; i++) {
      candidates.push(path.join(dir, "adaptive-runtime"));
      dir = path.dirname(dir);
    }
  } catch {
  }
  for (const c of candidates) {
    if (c && existsSync(path.join(c, MARKER)))
      return c;
  }
  throw new Error(`[adaptive] adaptive-runtime n\xE3o encontrado. Procurado em:
${candidates.filter(Boolean).join("\n")}`);
}
const joinPath = (...parts) => path.join(...parts);
async function readTextIfExists(file) {
  try {
    return await readFile(file, "utf8");
  } catch {
    return null;
  }
}
const CONTENT_TYPES = {
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8"
};
async function tryServeStatic(event, pathname, search, clientDir, assetBase) {
  var _a;
  const base = assetBase.replace(/\/+$/, "") + "/";
  let rel;
  if (pathname.startsWith(base))
    rel = pathname.slice(base.length);
  else if (pathname !== "/")
    rel = pathname.slice(1);
  else
    return null;
  try {
    rel = decodeURIComponent(rel);
  } catch {
    return null;
  }
  if (!rel || PRIVATE_FILES.has(rel))
    return null;
  const root = path.resolve(clientDir);
  const filePath = path.resolve(root, rel);
  if (!filePath.startsWith(root + path.sep))
    return null;
  const info = await stat(filePath).catch(() => null);
  if (!(info == null ? void 0 : info.isFile()))
    return null;
  setResponseHeader(event, "content-type", (_a = CONTENT_TYPES[path.extname(filePath).toLowerCase()]) != null ? _a : "application/octet-stream");
  setResponseHeader(event, "cache-control", pathname.startsWith(base) && /(^|&)v=/.test(search.slice(1)) ? "public, max-age=31536000, immutable" : "no-cache");
  return createReadStream(filePath);
}

export { joinPath, readTextIfExists, resolveRuntimeRoot, tryServeStatic };
//# sourceMappingURL=fs-assets.mjs.map
