/*
 * Copyright (c) 2026 Antonio Johnathan
 * Licensed under the MIT License.
 */
import path from "node:path";
import net from "node:net";
import { existsSync } from "node:fs";
import { spawn } from "node:child_process";
import { buildAdaptive } from "./build.js";
import { createLogger } from "./logger.js";
import { getAdaptiveOutputDir } from "./paths.js";
import type { BuildOptions } from "./types.js";

export interface PreviewOptions extends Omit<BuildOptions, "preset" | "outputDir"> {
  port?: number;
  host?: string;
  /** Força rebuild do output Node usado no preview. */
  rebuild?: boolean;
}

export interface PreviewHandle {
  url: string;
  port: number;
  host: string;
  close(): Promise<void>;
}

/**
 * Preview sempre roda o output `node-server` em um processo filho, qualquer que seja
 * o preset de deploy (Vercel/Cloudflare/etc. não executam localmente).
 */
export async function previewAdaptive(options: PreviewOptions = {}): Promise<PreviewHandle> {
  const logger = options.logger ?? createLogger();
  const appDir = path.resolve(options.appDir ?? process.cwd());
  const host = options.host ?? "127.0.0.1";
  const port = await findAvailablePort(host, options.port ?? Number(process.env.PORT || 3000));

  const outputDir = getAdaptiveOutputDir(appDir, "node-server");
  const entry = path.join(outputDir, "server", "index.mjs");

  if (options.rebuild || !existsSync(entry)) {
    logger.info("Gerando output node-server para o preview...");
    await buildAdaptive({ ...options, appDir, preset: "node-server" });
  }

  const child = spawn(process.execPath, [entry], {
    cwd: outputDir,
    stdio: "inherit",
    env: {
      ...process.env,
      PORT: String(port), NITRO_PORT: String(port),
      HOST: host, NITRO_HOST: host,
    },
  });

  const exited = new Promise<void>((resolve) => child.once("exit", () => resolve()));
  child.once("error", (e) => logger.error(String(e)));

  try {
    await waitForPort(host, port, 15_000, () => child.exitCode !== null);
  } catch (e) {
    child.kill();
    throw e;
  }

  const url = `http://${host}:${port}`;
  logger.info(`Preview em ${url}`);

  return {
    url, port, host,
    async close() {
      if (child.exitCode === null) child.kill();
      await exited;
    },
  };
}

function canListen(host: string, port: number): Promise<boolean> {
  return new Promise((resolve) => {
    const probe = net.createServer();
    probe.once("error", () => resolve(false));
    probe.once("listening", () => probe.close(() => resolve(true)));
    probe.listen(port, host);
  });
}

async function findAvailablePort(host: string, start: number): Promise<number> {
  for (let port = start; port < start + 100; port++) {
    if (await canListen(host, port)) return port;
  }
  throw new Error(`[adaptive] Nenhuma porta livre entre ${start} e ${start + 99}`);
}

async function waitForPort(host: string, port: number, timeoutMs: number, hasExited: () => boolean) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    if (hasExited()) throw new Error("[adaptive] O servidor de preview encerrou antes de iniciar.");
    const open = await new Promise<boolean>((resolve) => {
      const s = net.connect(port, host);
      s.once("connect", () => { s.destroy(); resolve(true); });
      s.once("error", () => resolve(false));
    });
    if (open) return;
    await new Promise((r) => setTimeout(r, 150));
  }
  throw new Error(`[adaptive] Timeout esperando ${host}:${port}`);
}
