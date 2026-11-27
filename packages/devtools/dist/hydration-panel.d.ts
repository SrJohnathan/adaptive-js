export type DevtoolsBuildError = {
    message: string;
    sourcePath?: string;
    details?: string[];
    at?: number;
};
export declare function createDevHydrationPanelScript(initialError?: DevtoolsBuildError | null, requestedLanguage?: string): string;
