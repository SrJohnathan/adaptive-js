import type { BuildOptions } from "./types.js";
export interface PreviewOptions extends Omit<BuildOptions, "preset" | "outputDir"> {
    port?: number;
    host?: string;
    /** Força rebuild do output Node usado no preview. */
    rebuild?: boolean;
}
export interface PreviewHandle {
    url: string;
    port: number;
    host: string;
    close(): Promise<void>;
}
/**
 * Preview sempre roda o output `node-server` em um processo filho, qualquer que seja
 * o preset de deploy (Vercel/Cloudflare/etc. não executam localmente).
 */
export declare function previewAdaptive(options?: PreviewOptions): Promise<PreviewHandle>;
