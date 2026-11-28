/*
 * Copyright (c) 2026 Antonio Johnathan
 * Licensed under the MIT License.
 */
import { build, copyPublicAssets, createNitro, prepare, type NitroConfig } from "nitropack";
import { defu } from "defu";
import path from "node:path";
import fs from "node:fs/promises";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { createLogger } from "./logger.js";
import { resolvePaths, toPosix } from "./paths.js";
import { copyRuntimeDependencies, dereferenceFunctionSymlinks } from "./deps.js";
import { collectPlugins, runHook } from "./plugins.js";
import { detectPreset, resolvePreset } from "./presets/index.js";
import type { BuildContext, BuildOptions, BuildPaths, BuildResult, RuntimeConfig } from "./types.js";

export const DEFAULT_ASSET_BASE = "/_adaptive";
export const DEFAULT_COMPATIBILITY_DATE = "2026-04-27";
export const ACTION_PATH = "/_action";

const runtimeEntry = (file: string) =>
  toPosix(fileURLToPath(new URL(`./runtime/${file}`, import.meta.url)));

/** Caminhos relativos viram absolutos; nomes de pacote ficam como estão. */
const resolveModule = (appDir: string, spec: string) =>
  spec.startsWith(".") || path.isAbsolute(spec) ? toPosix(path.resolve(appDir, spec)) : spec;

async function readText(file: string): Promise<string | null> {
  try {
    return await fs.readFile(file, "utf8");
  } catch {
    return null;
  }
}

export async function buildAdaptive(options: BuildOptions = {}): Promise<BuildResult> {
  const logger = options.logger ?? createLogger();
  const appDir = path.resolve(options.appDir ?? process.cwd());
  const preset = resolvePreset(options.preset ?? detectPreset());
  const assetBase = options.assetBase ?? DEFAULT_ASSET_BASE;
  const paths = resolvePaths(appDir, preset, options.outputDir);
  const plugins = collectPlugins(preset, options.plugins);

  // O build do client (vite/rolldown) lê esta variável; mantida por compatibilidade.
  process.env.ADAPTIVE_ASSET_BASE = assetBase;

  const ctx: BuildContext = { ...paths, preset, assetBase, options, logger };

  try {
    if (!existsSync(paths.serverDir) || !existsSync(paths.clientDir)) {
      throw new Error(
        `dist/server ou dist/client não existem em ${appDir}. Rode o build do app (client + server) antes do adapter.`,
      );
    }

    logger.info(`Preset "${preset.name}" → ${paths.outputDir}`);
    await runHook(plugins, "build:before", ctx);

    // 1. Snapshot do runtime (o Nitro pode limpar `dist/` dependendo do preset)
    await Promise.all(
      [paths.outputDir, paths.adapterDir, paths.cacheDir].map((d) => fs.rm(d, { recursive: true, force: true })),
    );
    await fs.mkdir(paths.runtimeServerDir, { recursive: true });
    await fs.cp(paths.serverDir, paths.runtimeServerDir, { recursive: true });
    if (preset.capabilities.fs) {
      await fs.mkdir(paths.runtimeClientDir, { recursive: true });
      await fs.cp(paths.clientDir, paths.runtimeClientDir, { recursive: true });
    }

    // 1.1 `public/` vai para a raiz do site, mas o Nitro copia os arquivos sem processar:
    // `public/styles.css` com `@import "tailwindcss"` chegaria cru em produção. O ci já
    // emitiu a versão compilada em `dist/client`, então publicamos um espelho de `public/`
    // com cada arquivo substituído pela versão do build (CSS compilado, assets minificados).
    const rootPublicDir = await prepareRootPublicDir(paths);

    // 2. Config de runtime embutida no bundle (módulo virtual)
    const buildMeta = await readText(path.join(paths.clientDir, "build-meta.json"));
    const runtimeConfig: RuntimeConfig = {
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

    const virtual: Record<string, string> = {
      "#adaptive/config": `export default ${JSON.stringify(runtimeConfig)};`,
      "#adaptive/runtime-plugins":
        runtimePluginPaths.map((p, i) => `import p${i} from ${JSON.stringify(p)};`).join("\n") +
        `\nexport default [${runtimePluginPaths.map((_, i) => `p${i}`).join(", ")}];`,
      ...Object.assign({}, ...plugins.map((p) => p.virtual ?? {})),
    };

    // 3. Config Nitro: base < preset < plugins (hook) < usuário
    const base: NitroConfig = {
      dev: false,
      rootDir: appDir,
      srcDir: appDir,
      buildDir: paths.cacheDir,
      output: { dir: paths.outputDir },
      compatibilityDate: (options.compatibilityDate ?? DEFAULT_COMPATIBILITY_DATE) as NitroConfig["compatibilityDate"],
      preset: preset.nitroPreset,
      publicAssets: [
        ...(rootPublicDir ? [{ baseURL: "/", dir: rootPublicDir }] : []),
        { baseURL: assetBase, dir: paths.clientDir },
      ],
      handlers: [{ route: "/**", handler: runtimeEntry("nitro-entry.js") }],
      // Uma única instância de @adaptive-js/*: o SSR (bundle) e as páginas (import() dinâmico)
      // precisam compartilhar o mesmo módulo, senão o estado global (pilha de contexto, registries)
      // fica duplicado e `useContext`/`useI18n` não enxergam o Provider. Em monorepo os pacotes são
      // symlinks de workspace e o Nitro os embutiria no bundle.
      hooks: {
        "rollup:before": (_nitro, rollupConfig) => {
          const previous = rollupConfig.external;
          const isAdaptive = (id: string) => id.startsWith("@adaptive-js/");
          rollupConfig.external = (id: string, importer?: string, isResolved?: boolean) => {
            if (isAdaptive(id)) return true;
            if (typeof previous === "function") return previous(id, importer, isResolved ?? false) ?? false;
            if (Array.isArray(previous)) {
              return previous.some((m) => (m instanceof RegExp ? m.test(id) : m === id));
            }
            return previous === id;
          };
        },
      },
      plugins: plugins.flatMap((p) => p.nitroPlugins ?? []).map((p) => resolveModule(appDir, p)),
      virtual,
    };

    const nitroConfig = defu(options.nitro ?? {}, preset.nitro?.(ctx) ?? {}, base) as NitroConfig;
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
        // As páginas/actions são carregadas por import() dinâmico, invisível ao trace do Nitro:
        // sem isto, @adaptive-js/web & cia ficam fora do node_modules da função (500 em produção).
        await copyRuntimeDependencies({
          // módulos do app (import() dinâmico) + bundle do Nitro (pacotes @adaptive-js externalizados)
          scanDirs: [path.join(runtimeRoot, "server"), serverDir],
          serverDir,
          appDir,
          logger,
        });
      } else {
        logger.warn(
          `"${preset.name}" não tem filesystem em runtime: o @adaptive-js/runtime precisa carregar os módulos de ` +
            `servidor por um loader embutido no bundle (ainda não suportado pelo createRouter).`,
        );
      }
      if (preset.name.startsWith("vercel")) {
        await dereferenceFunctionSymlinks(path.join(paths.outputDir, "functions"), logger);
      }
      await runHook(plugins, "runtime:copied", { ...ctx, runtimeRoot });

      const result: BuildResult = { preset: preset.name, outputDir: paths.outputDir, serverDir, publicDir, runtimeRoot };
      await runHook(plugins, "build:done", result, ctx);

      logger.info(`Build completo: ${paths.outputDir}`);
      if (preset.deployHint) logger.info(preset.deployHint);
      return result;
    } finally {
      await nitro.close();
    }
  } catch (error) {
    await runHook(plugins, "build:error", error, ctx);
    throw error;
  }
}

/**
 * Espelha `public/` para `<adapter>/public` substituindo cada arquivo pela versão
 * processada em `dist/client` (o ci compila o Tailwind e minifica os assets lá).
 * Sem isso o Nitro publicaria o `styles.css` cru, com `@import "tailwindcss"`.
 */
async function prepareRootPublicDir(paths: BuildPaths): Promise<string | null> {
  if (!existsSync(paths.publicDir)) return null;

  const target = path.join(paths.adapterDir, "public");
  await fs.rm(target, { recursive: true, force: true });
  await fs.cp(paths.publicDir, target, { recursive: true });
  await overlayFromBuild(target, paths.clientDir, target);
  return target;
}

async function overlayFromBuild(dir: string, buildDir: string, root: string): Promise<void> {
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      await overlayFromBuild(full, buildDir, root);
      continue;
    }

    const processed = path.join(buildDir, path.relative(root, full));
    if (existsSync(processed)) await fs.copyFile(processed, full);
  }
}

function parseBuildId(raw: string | null): string | null {
  if (!raw) return null;
  try {
    return JSON.parse(raw).buildId ?? null;
  } catch {
    return null;
  }
}
