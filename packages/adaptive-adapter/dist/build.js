/*
 * Copyright (c) 2026 Antonio Johnathan
 * Licensed under the MIT License.
 */
import { build, copyPublicAssets, createNitro, prepare } from "nitropack";
import { defu } from "defu";
import path from "node:path";
import fs from "node:fs/promises";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { createLogger } from "./logger.js";
import { resolvePaths, toPosix } from "./paths.js";
import { collectPlugins, runHook } from "./plugins.js";
import { detectPreset, resolvePreset } from "./presets/index.js";
export const DEFAULT_ASSET_BASE = "/_adaptive";
export const DEFAULT_COMPATIBILITY_DATE = "2026-04-27";
export const ACTION_PATH = "/_action";
const runtimeEntry = (file) => toPosix(fileURLToPath(new URL(`./runtime/${file}`, import.meta.url)));
/** Caminhos relativos viram absolutos; nomes de pacote ficam como estão. */
const resolveModule = (appDir, spec) => spec.startsWith(".") || path.isAbsolute(spec) ? toPosix(path.resolve(appDir, spec)) : spec;
async function readText(file) {
    try {
        return await fs.readFile(file, "utf8");
    }
    catch {
        return null;
    }
}
export async function buildAdaptive(options = {}) {
    const logger = options.logger ?? createLogger();
    const appDir = path.resolve(options.appDir ?? process.cwd());
    const preset = resolvePreset(options.preset ?? detectPreset());
    const assetBase = options.assetBase ?? DEFAULT_ASSET_BASE;
    const paths = resolvePaths(appDir, preset, options.outputDir);
    const plugins = collectPlugins(preset, options.plugins);
    // O build do client (vite/rolldown) lê esta variável; mantida por compatibilidade.
    process.env.ADAPTIVE_ASSET_BASE = assetBase;
    const ctx = { ...paths, preset, assetBase, options, logger };
    try {
        if (!existsSync(paths.serverDir) || !existsSync(paths.clientDir)) {
            throw new Error(`dist/server ou dist/client não existem em ${appDir}. Rode o build do app (client + server) antes do adapter.`);
        }
        logger.info(`Preset "${preset.name}" → ${paths.outputDir}`);
        await runHook(plugins, "build:before", ctx);
        // 1. Snapshot do runtime (o Nitro pode limpar `dist/` dependendo do preset)
        await Promise.all([paths.outputDir, paths.adapterDir, paths.cacheDir].map((d) => fs.rm(d, { recursive: true, force: true })));
        await fs.mkdir(paths.runtimeServerDir, { recursive: true });
        await fs.cp(paths.serverDir, paths.runtimeServerDir, { recursive: true });
        if (preset.capabilities.fs) {
            await fs.mkdir(paths.runtimeClientDir, { recursive: true });
            await fs.cp(paths.clientDir, paths.runtimeClientDir, { recursive: true });
        }
        // 2. Config de runtime embutida no bundle (módulo virtual)
        const buildMeta = await readText(path.join(paths.clientDir, "build-meta.json"));
        const runtimeConfig = {
            assetBase,
            actionPath: ACTION_PATH,
            fs: preset.capabilities.fs,
            template: await readText(path.join(paths.clientDir, "index.html")),
            buildId: parseBuildId(buildMeta),
        };
        const runtimePluginPaths = [
            ...(options.runtimePlugins ?? []),
            ...plugins.flatMap((p) => p.runtimePlugins ?? []),
        ].map((p) => resolveModule(appDir, p));
        const virtual = {
            "#adaptive/config": `export default ${JSON.stringify(runtimeConfig)};`,
            "#adaptive/runtime-plugins": runtimePluginPaths.map((p, i) => `import p${i} from ${JSON.stringify(p)};`).join("\n") +
                `\nexport default [${runtimePluginPaths.map((_, i) => `p${i}`).join(", ")}];`,
            ...Object.assign({}, ...plugins.map((p) => p.virtual ?? {})),
        };
        // 3. Config Nitro: base < preset < plugins (hook) < usuário
        const base = {
            dev: false,
            rootDir: appDir,
            srcDir: appDir,
            buildDir: paths.cacheDir,
            output: { dir: paths.outputDir },
            compatibilityDate: (options.compatibilityDate ?? DEFAULT_COMPATIBILITY_DATE),
            preset: preset.nitroPreset,
            publicAssets: [
                ...(existsSync(paths.publicDir) ? [{ baseURL: "/", dir: paths.publicDir }] : []),
                { baseURL: assetBase, dir: paths.clientDir },
            ],
            handlers: [{ route: "/**", handler: runtimeEntry("nitro-entry.js") }],
            plugins: plugins.flatMap((p) => p.nitroPlugins ?? []).map((p) => resolveModule(appDir, p)),
            virtual,
        };
        const nitroConfig = defu(options.nitro ?? {}, preset.nitro?.(ctx) ?? {}, base);
        await runHook(plugins, "nitro:config", nitroConfig, ctx);
        // 4. Nitro
        const nitro = await createNitro(nitroConfig);
        try {
            await runHook(plugins, "nitro:init", nitro, ctx);
            await prepare(nitro);
            await copyPublicAssets(nitro);
            await build(nitro);
            // 5. Runtime dentro do server output REAL do preset (cada plataforma tem o seu)
            const serverDir = nitro.options.output.serverDir;
            const publicDir = nitro.options.output.publicDir;
            const runtimeRoot = path.join(serverDir, "adaptive-runtime");
            await fs.mkdir(runtimeRoot, { recursive: true });
            await fs.cp(paths.runtimeServerDir, path.join(runtimeRoot, "server"), { recursive: true });
            if (preset.capabilities.fs) {
                await fs.cp(paths.runtimeClientDir, path.join(runtimeRoot, "client"), { recursive: true });
            }
            else {
                logger.warn(`"${preset.name}" não tem filesystem em runtime: o @adaptive-js/runtime precisa carregar os módulos de ` +
                    `servidor por um loader embutido no bundle (ainda não suportado pelo createRouter).`);
            }
            await runHook(plugins, "runtime:copied", { ...ctx, runtimeRoot });
            const result = { preset: preset.name, outputDir: paths.outputDir, serverDir, publicDir, runtimeRoot };
            await runHook(plugins, "build:done", result, ctx);
            logger.info(`Build completo: ${paths.outputDir}`);
            if (preset.deployHint)
                logger.info(preset.deployHint);
            return result;
        }
        finally {
            await nitro.close();
        }
    }
    catch (error) {
        await runHook(plugins, "build:error", error, ctx);
        throw error;
    }
}
function parseBuildId(raw) {
    if (!raw)
        return null;
    try {
        return JSON.parse(raw).buildId ?? null;
    }
    catch {
        return null;
    }
}
