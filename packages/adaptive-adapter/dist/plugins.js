/** Helper de tipagem para criar plugins de build. */
export function defineAdaptivePlugin(plugin) {
    return plugin;
}
/** Une plugins do preset + do usuário, remove duplicados por nome e ordena por `enforce`. */
export function collectPlugins(preset, user = []) {
    const byName = new Map();
    for (const p of [...(preset.plugins ?? []), ...user])
        if (p)
            byName.set(p.name, p);
    const all = [...byName.values()];
    return [
        ...all.filter((p) => p.enforce === "pre"),
        ...all.filter((p) => !p.enforce),
        ...all.filter((p) => p.enforce === "post"),
    ];
}
export async function runHook(plugins, name, ...args) {
    for (const plugin of plugins) {
        const fn = plugin[name];
        if (fn)
            await fn.apply(plugin, args);
    }
}
