import path from "node:path";
import type { AdaptivePreset, BuildPaths } from "./types.js";

export const getAdaptiveRoot = (appDir: string) => path.join(appDir, ".adaptivejs");
export const getAdaptiveOutputDir = (appDir: string, presetName: string) =>
  path.join(getAdaptiveRoot(appDir), "output", presetName);
export const getAdaptiveAdapterDir = (appDir: string) => path.join(getAdaptiveRoot(appDir), "adapter");
export const getAdaptiveNitroCacheDir = (appDir: string) => path.join(getAdaptiveRoot(appDir), "cache");

export function resolvePaths(appDir: string, preset: AdaptivePreset, outputOverride?: string): BuildPaths {
  const adapterDir = getAdaptiveAdapterDir(appDir);
  const distDir = path.join(appDir, "dist");
  return {
    appDir,
    distDir,
    clientDir: path.join(distDir, "client"),
    serverDir: path.join(distDir, "server"),
    publicDir: path.join(appDir, "public"),
    adapterDir,
    cacheDir: getAdaptiveNitroCacheDir(appDir),
    runtimeServerDir: path.join(adapterDir, "runtime", "server"),
    runtimeClientDir: path.join(adapterDir, "runtime", "client"),
    outputDir: outputOverride
      ? path.resolve(appDir, outputOverride)
      : preset.outputDir?.(appDir) ?? getAdaptiveOutputDir(appDir, preset.name),
  };
}

export const toPosix = (p: string) => p.replace(/\\/g, "/");
