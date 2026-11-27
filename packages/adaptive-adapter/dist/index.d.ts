export { buildAdaptive, DEFAULT_ASSET_BASE } from "./build.js";
export { previewAdaptive } from "./preview.js";
export type { PreviewOptions, PreviewHandle } from "./preview.js";
export { createVinxiApp } from "./vinxi.js";
export { definePreset, registerPreset, resolvePreset, listPresets, detectPreset, nodeServer, nodeCluster, bunServer, denoServer, vercel, vercelEdge, netlify, netlifyEdge, cloudflarePages, cloudflareModule, awsLambda, azureFunctions, } from "./presets/index.js";
export { defineAdaptivePlugin } from "./plugins.js";
export type { RuntimePlugin } from "./types.js";
import type { RuntimePlugin } from "./types.js";
/** Helper de tipagem para plugins de runtime (módulo com `export default defineRuntimePlugin(...)`). */
export declare const defineRuntimePlugin: (plugin: RuntimePlugin) => RuntimePlugin;
export { getAdaptiveRoot, getAdaptiveOutputDir, getAdaptiveAdapterDir, getAdaptiveNitroCacheDir } from "./paths.js";
export type { AdaptivePreset, AdaptivePlugin, AdaptiveHooks, BuildOptions, BuildContext, BuildPaths, BuildResult, PresetCapabilities, RuntimeKind, RuntimeHooks, RuntimeConfig, Logger, } from "./types.js";
/** @deprecated use `BuildOptions` */
export type StaticOptions = import("./types.js").BuildOptions;
