import path from "node:path";
import type { AdaptivePreset, PresetCapabilities } from "../types.js";

export function definePreset(preset: AdaptivePreset): AdaptivePreset {
  return preset;
}

const node: PresetCapabilities = { fs: true, runtime: "node" };
const bun: PresetCapabilities = { fs: true, runtime: "bun" };
const deno: PresetCapabilities = { fs: true, runtime: "deno" };
const edge: PresetCapabilities = { fs: false, runtime: "edge" };
const workerd: PresetCapabilities = { fs: false, runtime: "workerd" };

const inApp = (...segments: string[]) => (appDir: string) => path.join(appDir, ...segments);

export const nodeServer = definePreset({
  name: "node-server",
  nitroPreset: "node-server",
  description: "Servidor Node.js standalone",
  capabilities: node,
  deployHint: "Rode: node .adaptivejs/output/node-server/server/index.mjs",
});

export const nodeCluster = definePreset({
  name: "node-cluster",
  nitroPreset: "node-cluster",
  description: "Node.js com cluster (um worker por CPU)",
  capabilities: node,
});

export const bunServer = definePreset({
  name: "bun",
  nitroPreset: "bun",
  description: "Bun.serve",
  capabilities: bun,
  deployHint: "Rode: bun run .adaptivejs/output/bun/server/index.mjs",
});

export const denoServer = definePreset({
  name: "deno-server",
  nitroPreset: "deno-server",
  description: "Deno (deno run -A)",
  capabilities: deno,
});

export const vercel = definePreset({
  name: "vercel",
  nitroPreset: "vercel",
  description: "Vercel Serverless (Build Output API)",
  capabilities: node,
  // A Vercel exige exatamente .vercel/output
  outputDir: inApp(".vercel", "output"),
  deployHint: "Faça deploy com `vercel deploy --prebuilt`.",
});

export const vercelEdge = definePreset({
  name: "vercel-edge",
  nitroPreset: "vercel-edge",
  description: "Vercel Edge Functions",
  capabilities: edge,
  outputDir: inApp(".vercel", "output"),
  deployHint: "Faça deploy com `vercel deploy --prebuilt`.",
});

export const netlify = definePreset({
  name: "netlify",
  nitroPreset: "netlify",
  description: "Netlify Functions",
  capabilities: node,
  deployHint:
    'No netlify.toml use publish = ".adaptivejs/output/netlify". As functions ficam em .netlify/functions-internal.',
});

export const netlifyEdge = definePreset({
  name: "netlify-edge",
  nitroPreset: "netlify-edge",
  description: "Netlify Edge Functions (Deno)",
  capabilities: edge,
});

export const cloudflarePages = definePreset({
  name: "cloudflare-pages",
  nitroPreset: "cloudflare-pages",
  description: "Cloudflare Pages + Functions",
  capabilities: workerd,
  // `nodeCompat` existe no nitropack >= 2.8; cast porque o tipo varia por versão.
  nitro: () => ({ cloudflare: { nodeCompat: true } }) as any,
  deployHint: "Faça deploy com `wrangler pages deploy .adaptivejs/output/cloudflare-pages`.",
});

export const cloudflareModule = definePreset({
  name: "cloudflare-module",
  nitroPreset: "cloudflare-module",
  description: "Cloudflare Workers (ES modules)",
  capabilities: workerd,
  nitro: () => ({ cloudflare: { nodeCompat: true } }) as any,
  deployHint: "Faça deploy com `wrangler deploy` apontando para o output.",
});

export const awsLambda = definePreset({
  name: "aws-lambda",
  nitroPreset: "aws-lambda",
  description: "AWS Lambda (API Gateway / Function URL)",
  capabilities: node,
});

export const azureFunctions = definePreset({
  name: "azure-functions",
  nitroPreset: "azure-functions",
  description: "Azure Functions",
  capabilities: node,
});

/* ───────────────────────────── Registro ───────────────────────────── */

const registry = new Map<string, AdaptivePreset>();

export function registerPreset(preset: AdaptivePreset): void {
  registry.set(preset.name, preset);
}

export function listPresets(): AdaptivePreset[] {
  return [...registry.values()];
}

for (const p of [
  nodeServer, nodeCluster, bunServer, denoServer,
  vercel, vercelEdge, netlify, netlifyEdge,
  cloudflarePages, cloudflareModule, awsLambda, azureFunctions,
]) registerPreset(p);

export function resolvePreset(preset: string | AdaptivePreset): AdaptivePreset {
  if (typeof preset !== "string") return preset;
  const found = registry.get(preset);
  if (!found) {
    throw new Error(
      `[adaptive] Preset desconhecido: "${preset}". Disponíveis: ${[...registry.keys()].join(", ")}`,
    );
  }
  return found;
}

/** Detecta a plataforma de hosting/CI pelas variáveis de ambiente. */
export function detectPreset(env: NodeJS.ProcessEnv = process.env): string {
  if (env.ADAPTIVE_PRESET) return env.ADAPTIVE_PRESET;
  if (env.VERCEL) return "vercel";
  if (env.NETLIFY) return "netlify";
  if (env.CF_PAGES) return "cloudflare-pages";
  if (env.AWS_LAMBDA_FUNCTION_NAME) return "aws-lambda";
  return "node-server";
}
