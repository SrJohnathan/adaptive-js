export declare const FALLBACK_TEMPLATE: string;
/** JSON seguro para dentro de <script>: impede `</script>` e quebras U+2028/2029. */
export declare function serializeForScript(value: unknown): string;
export declare function escapeHtml(value: unknown): string;
export declare function escapeAttribute(value: unknown): string;
export interface InjectOptions {
    template: string;
    html: string;
    hydrationScript: string;
    clientEntries: string[];
    clientStyles: string[];
    headHtml?: string;
}
export declare function injectIntoTemplate(o: InjectOptions): string;
export declare function applyAssetVersion(html: string, version: string | null): string;
export declare function parseUrl(fullUrl: string): {
    pathname: string;
    query: Record<string, string>;
};
export declare function renderMetadataTags(m: any): string;
