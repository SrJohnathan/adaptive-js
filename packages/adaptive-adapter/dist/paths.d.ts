import type { AdaptivePreset, BuildPaths } from "./types.js";
export declare const getAdaptiveRoot: (appDir: string) => string;
export declare const getAdaptiveOutputDir: (appDir: string, presetName: string) => string;
export declare const getAdaptiveAdapterDir: (appDir: string) => string;
export declare const getAdaptiveNitroCacheDir: (appDir: string) => string;
export declare function resolvePaths(appDir: string, preset: AdaptivePreset, outputOverride?: string): BuildPaths;
export declare const toPosix: (p: string) => string;
