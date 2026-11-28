/*
 * Copyright (c) 2026 Antonio Johnathan
 * Licensed under the MIT License.
 *
 * Os módulos de servidor do app (dist/server/**) são carregados em runtime por `import()`
 * dinâmico (create-route / handle_actions_request). O Nitro só rastreia (nft) o que o bundle
 * importa estaticamente, então os pacotes que essas páginas importam (`@adaptive-js/web`,
 * libs do app, ...) NÃO chegam no `node_modules` da função e o runtime responde 500 com
 * ERR_MODULE_NOT_FOUND. Aqui varremos os imports bare dos módulos e copiamos cada pacote
 * (com as dependências transitivas) para `<serverDir>/node_modules`.
 */
import fs from "node:fs/promises";
import { existsSync, readFileSync } from "node:fs";
import { builtinModules, createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { init, parse } from "es-module-lexer";
import type { Logger } from "./types.js";

const SOURCE_EXT = /\.(?:[cm]?js|jsx)$/;
const VALID_PACKAGE_NAME = /^(?:@[a-z0-9~-][a-z0-9._~-]*\/)?[a-z0-9~-][a-z0-9._~-]*$/;
const BUILTINS = new Set([...builtinModules, ...builtinModules.map((m) => `node:${m}`)]);

/** "@scope/pkg/sub/path" → "@scope/pkg"; "pkg/sub" → "pkg"; relativo/absoluto/builtin → null */
export function packageNameOf(specifier: string): string | null {
  if (!specifier || specifier.startsWith(".") || specifier.startsWith("/") || specifier.startsWith("#")) return null;
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(specifier)) return null; // node:, file:, data:, https:
  if (BUILTINS.has(specifier)) return null;
  const parts = specifier.split("/");
  const name = specifier.startsWith("@") ? parts.slice(0, 2).join("/") : parts[0];
  return name && !BUILTINS.has(name) && VALID_PACKAGE_NAME.test(name) ? name : null;
}

async function* walk(dir: string): AsyncGenerator<string> {
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== "node_modules") yield* walk(full);
    } else if (SOURCE_EXT.test(entry.name)) {
      yield full;
    }
  }
}

export async function collectBarePackages(dir: string, into = new Map<string, string>()): Promise<Map<string, string>> {
  /** nome do pacote → arquivo de onde o import foi visto (base de resolução) */
  await init;
  for await (const file of walk(dir)) {
    const code = await fs.readFile(file, "utf8");
    let imports: readonly { n?: string }[] = [];
    try {
      // Lexer de verdade: ignora imports que aparecem só dentro de strings/comentários
      // (a documentação tem muito código de exemplo em template string).
      imports = parse(code)[0];
    } catch {
      continue;
    }
    for (const entry of imports) {
      const name = entry.n ? packageNameOf(entry.n) : null;
      if (name && !into.has(name)) into.set(name, file);
    }
  }
  return into;
}

/** Acha a raiz do pacote a partir de `fromFile`, mesmo com `exports` sem "./package.json". */
export function findPackageRoot(name: string, fromFile: string): string | null {
  const req = createRequire(fromFile);
  try {
    return path.dirname(req.resolve(`${name}/package.json`));
  } catch {}

  try {
    // ESM-only / `exports` fechado: resolve o entry e sobe até o package.json com esse nome.
    let dir = path.dirname(req.resolve(name));
    for (let i = 0; i < 12; i++) {
      const pkg = path.join(dir, "package.json");
      if (existsSync(pkg)) {
        try {
          if (JSON.parse(requireText(pkg)).name === name) return dir;
        } catch {}
      }
      const parent = path.dirname(dir);
      if (parent === dir) break;
      dir = parent;
    }
  } catch {}

  // Último recurso: andar pelos node_modules ancestrais.
  let dir = path.dirname(fromFile);
  for (let i = 0; i < 20; i++) {
    const candidate = path.join(dir, "node_modules", name);
    if (existsSync(path.join(candidate, "package.json"))) return candidate;
    const parent = path.dirname(dir);
    if (parent === dir) break;
    dir = parent;
  }
  return null;
}

const requireText = (file: string) => readFileSync(file, "utf8");

async function realDir(dir: string) {
  return fs.realpath(dir).catch(() => dir);
}

export interface CopyDepsOptions {
  /** Pastas com JS a varrer: módulos de servidor do app (dist/server) e o bundle do Nitro. */
  scanDirs: string[];
  /** Pasta onde o handler roda (ex.: .vercel/output/functions/__fallback.func). */
  serverDir: string;
  /** Raiz do app: fallback de resolução quando o pacote não é visível a partir do arquivo. */
  appDir?: string;
  logger?: Logger;
}

export async function copyRuntimeDependencies({ scanDirs, serverDir, appDir, logger }: CopyDepsOptions): Promise<string[]> {
  const nodeModules = path.join(serverDir, "node_modules");
  const copied: string[] = [];
  const seen = new Set<string>();
  const missing: string[] = [];

  const found = new Map<string, string>();
  for (const dir of scanDirs) {
    if (existsSync(dir)) await collectBarePackages(dir, found);
  }
  const queue: Array<{ name: string; from: string; optional?: boolean }> = [...found.entries()].map(([name, from]) => ({
    name,
    from,
  }));
  const appManifest = appDir ? path.join(appDir, "package.json") : undefined;
  // Último recurso: resolve a partir do próprio adapter. Cobre o scaffold em modo
  // `--local` (deps `file:`), onde o app não tem node_modules/@adaptive-js/runtime
  // porque as dependências do pacote linkado ficam no monorepo.
  const selfEntry = fileURLToPath(import.meta.url);

  while (queue.length) {
    const { name, from, optional } = queue.shift()!;
    if (seen.has(name)) continue;
    seen.add(name);

    const target = path.join(nodeModules, name);
    const root =
      findPackageRoot(name, from) ??
      (appManifest ? findPackageRoot(name, appManifest) : null) ??
      findPackageRoot(name, selfEntry);

    // Já rastreado pelo Nitro: não sobrescreve, mas ainda precisa seguir as deps dele.
    const alreadyThere = existsSync(path.join(target, "package.json"));
    if (!root) {
      if (!alreadyThere && !optional) missing.push(name);
      continue;
    }

    const source = await realDir(root);
    if (!alreadyThere) {
      await fs.mkdir(path.dirname(target), { recursive: true });
      await fs.cp(source, target, {
        recursive: true,
        dereference: true,
        // `node_modules` aninhado vem como dependência transitiva (abaixo), não por cópia cega.
        filter: (src) => path.basename(src) !== "node_modules" && path.basename(src) !== ".git",
      });
      copied.push(name);
    }

    let pkg: any = {};
    try {
      pkg = JSON.parse(await fs.readFile(path.join(source, "package.json"), "utf8"));
    } catch {}
    const nextFrom = path.join(source, "package.json");
    for (const dep of Object.keys(pkg.dependencies ?? {})) queue.push({ name: dep, from: nextFrom });
    for (const dep of Object.keys(pkg.optionalDependencies ?? {})) queue.push({ name: dep, from: nextFrom, optional: true });
  }

  if (missing.length) {
    logger?.warn(
      `Não foi possível resolver ${missing.join(", ")} a partir dos módulos de servidor; ` +
        `instale-os no app (npm install) antes do build, senão a função responde 500.`,
    );
  }
  if (copied.length) logger?.info(`Dependências de runtime copiadas para a função: ${copied.join(", ")}`);
  return copied;
}

/**
 * O preset `vercel` do Nitro cria `functions/[...].func -> __fallback.func` como symlink.
 * Symlinks não sobrevivem ao `vercel deploy --prebuilt` feito no Windows (nem a zips/CI que não os
 * preservam): a Vercel responde `ENOENT: stat .../functions/[...].func`. Troca cada symlink de
 * `functions/` por uma cópia real do alvo.
 */
export async function dereferenceFunctionSymlinks(functionsDir: string, logger?: Logger): Promise<string[]> {
  if (!existsSync(functionsDir)) return [];
  const replaced: string[] = [];
  for (const entry of await fs.readdir(functionsDir)) {
    const link = path.join(functionsDir, entry);
    const info = await fs.lstat(link);
    if (!info.isSymbolicLink()) continue;

    const target = await fs.realpath(link);
    await fs.rm(link, { recursive: true, force: true });
    await fs.cp(target, link, { recursive: true, dereference: true });
    replaced.push(entry);
  }
  if (replaced.length) logger?.info(`Symlinks de functions/ trocados por cópias reais: ${replaced.join(", ")}`);
  return replaced;
}
