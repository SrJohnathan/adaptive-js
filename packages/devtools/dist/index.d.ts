/**
 * Browser-side event collector for AdaptiveJS development diagnostics.
 * The runtime remains uninstrumented until this package is started.
 */
export type AdaptiveDevtoolsEvent = {
    type: string;
    timestamp?: number;
    [key: string]: unknown;
};
export type AdaptiveDevtoolsOptions = {
    maxEvents?: number;
    onEvent?: (event: AdaptiveDevtoolsEvent) => void;
};
export type AdaptiveDevtoolsConnection = ReturnType<typeof connectAdaptiveDevtools>;
export declare function connectAdaptiveDevtools(options?: AdaptiveDevtoolsOptions): {
    getEvents: () => never[];
    subscribe: () => () => void;
    disconnect: () => void;
} | {
    getEvents: () => AdaptiveDevtoolsEvent[];
    subscribe(listener: (event: AdaptiveDevtoolsEvent) => void): () => boolean;
    disconnect(): void;
};
/** Opens a small in-page inspector for hydration and client boundary events. */
export declare function openAdaptiveDevtools(options?: AdaptiveDevtoolsOptions): {
    getEvents: (() => never[]) | (() => AdaptiveDevtoolsEvent[]);
    disconnect(): void;
} | {
    disconnect(): void;
};
