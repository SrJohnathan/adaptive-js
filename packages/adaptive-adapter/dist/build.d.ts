import type { BuildOptions, BuildResult } from "./types.js";
export declare const DEFAULT_ASSET_BASE = "/_adaptive";
export declare const DEFAULT_COMPATIBILITY_DATE = "2026-04-27";
export declare const ACTION_PATH = "/_action";
export declare function buildAdaptive(options?: BuildOptions): Promise<BuildResult>;
