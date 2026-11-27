import type { AdaptiveHooks, AdaptivePlugin, AdaptivePreset } from "./types.js";

/** Helper de tipagem para criar plugins de build. */
export function defineAdaptivePlugin(plugin: AdaptivePlugin): AdaptivePlugin {
  return plugin;
}

/** Une plugins do preset + do usuário, remove duplicados por nome e ordena por `enforce`. */
export function collectPlugins(preset: AdaptivePreset, user: AdaptivePlugin[] = []): AdaptivePlugin[] {
  const byName = new Map<string, AdaptivePlugin>();
  for (const p of [...(preset.plugins ?? []), ...user]) if (p) byName.set(p.name, p);
  const all = [...byName.values()];
  return [
    ...all.filter((p) => p.enforce === "pre"),
    ...all.filter((p) => !p.enforce),
    ...all.filter((p) => p.enforce === "post"),
  ];
}

export async function runHook<K extends keyof AdaptiveHooks>(
  plugins: AdaptivePlugin[],
  name: K,
  ...args: Parameters<NonNullable<AdaptiveHooks[K]>>
): Promise<void> {
  for (const plugin of plugins) {
    const fn = plugin[name] as ((...a: unknown[]) => unknown) | undefined;
    if (fn) await fn.apply(plugin, args);
  }
}
