/*
 * Copyright (c) 2026 Antonio Johnathan
 *
 * Licensed under the MIT License.
 * See LICENSE file in the project root for full license information.
 */
// handler-scope.ts


export type HandlerCallback<TPayload = any> = (payload?: TPayload) => void;
let isDispatchingHandler = false;

// Um aviso por handler id, para não inundar o console. O teto evita que uma
// aplicação que gera ids dinâmicos faça o Set crescer indefinidamente.
const missingScopeWarnings = new Set<string>();
const MAX_MISSING_SCOPE_WARNINGS = 50;

export type HandlerScope = {
    id: number;
    label?: string;

    // handlers registrados por este componente/scope
    handlers: Map<string, HandlerCallback>;
};

// Registro do handler dentro do scope que o criou. Guardar o scope aqui é o que
// permite limpar os dois lados (registry global e scope.handlers) sem manter um
// índice paralelo de id -> scope.
type HandlerRegistration = {
    scope: HandlerScope;
    callback: HandlerCallback;
};

let currentHandlerScope: HandlerScope | null = null;
let nextHandlerScopeId = 1;

// registry global:
// id do handler -> scope -> registro
const handlers = new Map<string, Map<number, HandlerRegistration>>();

export function createHandlerScope(label?: string): HandlerScope {
    return {
        id: nextHandlerScopeId++,
        label,
        handlers: new Map()
    };
}

export function runWithHandlerScope<T>(scope: HandlerScope, fn: () => T): T {
    const previous = currentHandlerScope;
    currentHandlerScope = scope;

    try {
        return fn();
    } finally {
        currentHandlerScope = previous;
    }
}

export function cleanupHandlerScope(scope: HandlerScope) {
    for (const id of scope.handlers.keys()) {
        const group = handlers.get(id);

        if (!group) continue;

        group.delete(scope.id);

        if (group.size === 0) {
            handlers.delete(id);
        }
    }

    scope.handlers.clear();
}


export function createHandler<TPayload = any>(
    id: string,
    callback: HandlerCallback<TPayload>
): void {

    if (isDispatchingHandler) {
        throw new Error(
            `[Adaptive Handler] createHandler("${id}") não pode ser chamado dentro de outro handler.`

        );
    }

    if (!currentHandlerScope) {
        if (
            typeof window !== "undefined" &&
            !missingScopeWarnings.has(id) &&
            missingScopeWarnings.size < MAX_MISSING_SCOPE_WARNINGS
        ) {
            missingScopeWarnings.add(id);
            console.warn(
                `[Adaptive Handler] createHandler("${id}") foi ignorado porque não existe um HandlerScope ativo. ` +
                "Use-o durante a montagem ou hidratação de um componente interativo."
            );
        }

        return;
    }

    const scope = currentHandlerScope;
    const cb = callback as HandlerCallback;

    // se já existe handler com esse id nesse componente,
    // substitui pelo último
    scope.handlers.set(id, cb);

    let group = handlers.get(id);

    if (!group) {
        group = new Map();
        handlers.set(id, group);
    }

    group.set(scope.id, { scope, callback: cb });
}

export function useHandler<TPayload = any>(id: string) {
    return (payload?: TPayload) => {
        const group = handlers.get(id);
        if (!group || group.size === 0) return;

        isDispatchingHandler = true;
        try {
            // snapshot: um handler pode remover ou registrar durante o dispatch
            const snapshot = Array.from(group.values());
            for (const registration of snapshot) {
                registration.callback(payload);
            }
        } finally {
            isDispatchingHandler = false;
        }
    };
}

export function hasHandler(id: string): boolean {
    return Boolean(handlers.get(id)?.size);
}

export function clearHandlers(id?: string) {
    if (id) {
        clearHandlerGroup(id);
        return;
    }

    // snapshot: clearHandlerGroup remove entradas do registry
    for (const handlerId of Array.from(handlers.keys())) {
        clearHandlerGroup(handlerId);
    }
}

// Limpa os dois lados: o registry global e o scope que registrou o handler.
// Só apagar do registry deixaria scope.handlers apontando para um handler que
// não existe mais.
function clearHandlerGroup(id: string) {
    const group = handlers.get(id);
    if (!group) return;

    for (const registration of group.values()) {
        registration.scope.handlers.delete(id);
    }

    handlers.delete(id);
}
