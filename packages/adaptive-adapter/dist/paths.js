import path from "node:path";
export const getAdaptiveRoot = (appDir) => path.join(appDir, ".adaptivejs");
export const getAdaptiveOutputDir = (appDir, presetName) => path.join(getAdaptiveRoot(appDir), "output", presetName);
export const getAdaptiveAdapterDir = (appDir) => path.join(getAdaptiveRoot(appDir), "adapter");
export const getAdaptiveNitroCacheDir = (appDir) => path.join(getAdaptiveRoot(appDir), "cache");
export function resolvePaths(appDir, preset, outputOverride) {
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
export const toPosix = (p) => p.replace(/\\/g, "/");
