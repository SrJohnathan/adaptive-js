import type { AdaptiveHooks, AdaptivePlugin, AdaptivePreset } from "./types.js";
/** Helper de tipagem para criar plugins de build. */
export declare function defineAdaptivePlugin(plugin: AdaptivePlugin): AdaptivePlugin;
/** Une plugins do preset + do usuário, remove duplicados por nome e ordena por `enforce`. */
export declare function collectPlugins(preset: AdaptivePreset, user?: AdaptivePlugin[]): AdaptivePlugin[];
export declare function runHook<K extends keyof AdaptiveHooks>(plugins: AdaptivePlugin[], name: K, ...args: Parameters<NonNullable<AdaptiveHooks[K]>>): Promise<void>;
