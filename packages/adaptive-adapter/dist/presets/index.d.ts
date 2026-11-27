import type { AdaptivePreset } from "../types.js";
export declare function definePreset(preset: AdaptivePreset): AdaptivePreset;
export declare const nodeServer: AdaptivePreset;
export declare const nodeCluster: AdaptivePreset;
export declare const bunServer: AdaptivePreset;
export declare const denoServer: AdaptivePreset;
export declare const vercel: AdaptivePreset;
export declare const vercelEdge: AdaptivePreset;
export declare const netlify: AdaptivePreset;
export declare const netlifyEdge: AdaptivePreset;
export declare const cloudflarePages: AdaptivePreset;
export declare const cloudflareModule: AdaptivePreset;
export declare const awsLambda: AdaptivePreset;
export declare const azureFunctions: AdaptivePreset;
export declare function registerPreset(preset: AdaptivePreset): void;
export declare function listPresets(): AdaptivePreset[];
export declare function resolvePreset(preset: string | AdaptivePreset): AdaptivePreset;
/** Detecta a plataforma de hosting/CI pelas variáveis de ambiente. */
export declare function detectPreset(env?: NodeJS.ProcessEnv): string;
