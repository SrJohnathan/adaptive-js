import path from "node:path";
import { fileURLToPath } from "node:url";
import { toPosix } from "./paths.js";
import type { BuildOptions } from "./types.js";

/** Config Vinxi usada pelo dev server / build do client. */
export async function createVinxiApp(options: Pick<BuildOptions, "appDir" | "assetBase"> = {}) {
  // import dinâmico: vinxi é peer opcional
  const { createApp } = await import("vinxi");
  const appDir = path.resolve(options.appDir ?? process.cwd());

  return createApp({
    root: appDir,
    routers: [
      { name: "public", type: "static", dir: "./public" },
      { name: "client", type: "static", dir: "./dist/client", base: options.assetBase ?? "/_adaptive" },
      {
        name: "ssr",
        type: "http",
        handler: toPosix(fileURLToPath(new URL("./runtime/vinxi-entry.js", import.meta.url))),
        target: "server",
      },
    ],
  });
}
