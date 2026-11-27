/*
 * Copyright (c) 2026 Antonio Johnathan
 * Licensed under the MIT License.
 */
import type { Nitro, NitroConfig } from "nitropack";
import type { H3Event } from "h3";
import type { Hookable } from "hookable";

/* ───────────────────────────── Logger ───────────────────────────── */

export interface Logger {
  info(message: string): void;
  warn(message: string): void;
  error(message: string): void;
}

/* ───────────────────────────── Presets ───────────────────────────── */

export type RuntimeKind = "node" | "bun" | "deno" | "edge" | "workerd";

export interface PresetCapabilities {
  /** O servidor tem filesystem em runtime? (false em edge/workers) */
  fs: boolean;
  runtime: RuntimeKind;
}

export interface AdaptivePreset {
  /** Nome público do preset (ex.: "vercel"). */
  name: string;
  /** Nome do preset correspondente no Nitro. */
  nitroPreset: string;
  description?: string;
  capabilities: PresetCapabilities;
  /** Diretório de saída padrão. Pode ser sobrescrito por `outputDir`. */
  outputDir?: (appDir: string) => string;
  /** Config Nitro extra do preset (mesclada com `defu`; o usuário ganha). */
  nitro?: (ctx: BuildContext) => Partial<NitroConfig>;
  /** Plugins embutidos no preset. */
  plugins?: AdaptivePlugin[];
  /** Mensagem exibida ao final do build. */
  deployHint?: string;
}

/* ───────────────────────────── Build ───────────────────────────── */

export interface BuildOptions {
  appDir?: string;
  /** Sobrescreve o diretório de saída do preset. */
  outputDir?: string;
  /** Nome de um preset registrado ou um objeto preset. Padrão: detecção automática. */
  preset?: string | AdaptivePreset;
  plugins?: AdaptivePlugin[];
  /** Prefixo dos assets do client. Padrão: "/_adaptive". */
  assetBase?: string;
  /** Módulos de plugins de runtime (caminho ou pacote). Veja `defineRuntimePlugin`. */
  runtimePlugins?: string[];
  compatibilityDate?: string;
  /** Escape hatch: config Nitro final (tem prioridade sobre preset e defaults). */
  nitro?: Partial<NitroConfig>;
  logger?: Logger;
}

export interface BuildPaths {
  appDir: string;
  distDir: string;
  clientDir: string;
  serverDir: string;
  publicDir: string;
  adapterDir: string;
  cacheDir: string;
  runtimeServerDir: string;
  runtimeClientDir: string;
  outputDir: string;
}

export interface BuildContext extends BuildPaths {
  preset: AdaptivePreset;
  assetBase: string;
  options: BuildOptions;
  logger: Logger;
}

export interface BuildResult {
  preset: string;
  outputDir: string;
  serverDir: string;
  publicDir: string;
  runtimeRoot: string;
}

/* ───────────────────────────── Plugins de build ───────────────────────────── */

export interface AdaptiveHooks {
  /** Antes de qualquer coisa tocar o disco. */
  "build:before"?(ctx: BuildContext): void | Promise<void>;
  /** Mute a config Nitro antes do `createNitro`. */
  "nitro:config"?(config: NitroConfig, ctx: BuildContext): void | Promise<void>;
  /** Nitro criado, antes de prepare/build. */
  "nitro:init"?(nitro: Nitro, ctx: BuildContext): void | Promise<void>;
  /** Runtime do Adaptive copiado para dentro do server output. */
  "runtime:copied"?(ctx: BuildContext & { runtimeRoot: string }): void | Promise<void>;
  "build:done"?(result: BuildResult, ctx: BuildContext): void | Promise<void>;
  "build:error"?(error: unknown, ctx: BuildContext): void | Promise<void>;
}

export interface AdaptivePlugin extends AdaptiveHooks {
  name: string;
  enforce?: "pre" | "post";
  /** Módulos virtuais Nitro (`id -> código`). */
  virtual?: Record<string, string>;
  /** Plugins Nitro (módulos `defineNitroPlugin`) injetados no runtime. */
  nitroPlugins?: string[];
  /** Plugins de runtime do Adaptive (módulos com `export default defineRuntimePlugin(...)`). */
  runtimePlugins?: string[];
}

/* ───────────────────────────── Plugins de runtime ───────────────────────────── */

export type RuntimeHooks = {
  /** Toda requisição, antes de static/action/SSR. */
  request: (ctx: { event: H3Event; pathname: string }) => void | Promise<void>;
  /** Permite adicionar/alterar tags do <head> (strings HTML). */
  "ssr:head": (ctx: { event: H3Event; metadata: unknown; tags: string[] }) => void | Promise<void>;
  /** HTML final do SSR; altere `ctx.html`. */
  "ssr:html": (ctx: { event: H3Event; url: string; html: string }) => void | Promise<void>;
  "action:before": (ctx: { event: H3Event; body: any }) => void | Promise<void>;
  "action:after": (ctx: { event: H3Event; result: any }) => void | Promise<void>;
};

export type RuntimePlugin = (hooks: Hookable<RuntimeHooks>) => void | Promise<void>;

export interface RuntimeConfig {
  assetBase: string;
  actionPath: string;
  /** false em edge/workers: sem fs nem static handler próprio. */
  fs: boolean;
  /** HTML do `client/index.html` embutido no build (null = ler do disco). */
  template: string | null;
  buildId: string | null;
}
