/**
 * Tudo que depende de filesystem fica aqui, carregado por `import()` dinâmico
 * apenas quando `RuntimeConfig.fs === true` (Node/Bun/Deno).
 */
import { createReadStream, existsSync } from "node:fs";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { setResponseHeader } from "h3";
const MARKER = path.join("server", "server-modules.json");
const PRIVATE_FILES = new Set(["index.html", "build-meta.json"]);
export function resolveRuntimeRoot() {
    const candidates = [
        process.env.ADAPTIVE_RUNTIME_ROOT,
        path.resolve(process.cwd(), "adaptive-runtime"),
        path.resolve(process.cwd(), "server", "adaptive-runtime"),
    ];
    try {
        // O handler fica bundlado em subpastas (chunks/...): sobe alguns níveis procurando.
        let dir = path.dirname(fileURLToPath(import.meta.url));
        for (let i = 0; i < 5; i++) {
            candidates.push(path.join(dir, "adaptive-runtime"));
            dir = path.dirname(dir);
        }
    }
    catch { }
    for (const c of candidates) {
        if (c && existsSync(path.join(c, MARKER)))
            return c;
    }
    throw new Error(`[adaptive] adaptive-runtime não encontrado. Procurado em:\n${candidates.filter(Boolean).join("\n")}`);
}
export const joinPath = (...parts) => path.join(...parts);
export async function readTextIfExists(file) {
    try {
        return await readFile(file, "utf8");
    }
    catch {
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
    ".txt": "text/plain; charset=utf-8",
};
export async function tryServeStatic(event, pathname, search, clientDir, assetBase) {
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
    }
    catch {
        return null;
    }
    if (!rel || PRIVATE_FILES.has(rel))
        return null;
    const root = path.resolve(clientDir);
    const filePath = path.resolve(root, rel);
    if (!filePath.startsWith(root + path.sep))
        return null; // path traversal
    const info = await stat(filePath).catch(() => null);
    if (!info?.isFile())
        return null;
    setResponseHeader(event, "content-type", CONTENT_TYPES[path.extname(filePath).toLowerCase()] ?? "application/octet-stream");
    setResponseHeader(event, "cache-control", pathname.startsWith(base) && /(^|&)v=/.test(search.slice(1))
        ? "public, max-age=31536000, immutable" // URL versionada (?v=buildId)
        : "no-cache");
    return createReadStream(filePath);
}
