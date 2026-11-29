/*
 * Copyright (c) 2026 Antonio Johnathan
 *
 * Flag única dos diagnósticos de hidratação. Desligada por padrão: em produção
 * o console precisa ficar limpo. Liga com:
 *   - `window.__ADAPTIVE_DEBUG_HYDRATION__ = true` (console do navegador)
 *   - `ADAPTIVE_PUBLIC_DEBUG_HYDRATION=true` no build
 *   - o painel de dev ativo (`__ADAPTIVE_DEVTOOLS__`)
 */

export function isHydrationDebugEnabled(): boolean {
    if (typeof window !== "undefined") {
        const w = window as any;
        if (w.__ADAPTIVE_DEBUG_HYDRATION__ === true || w.__ADAPTIVE_DEVTOOLS__ === true) return true;
    }
    return (globalThis as any)?.process?.env?.ADAPTIVE_PUBLIC_DEBUG_HYDRATION === "true";
}
