import type { BuildOptions } from "./types.js";
/** Config Vinxi usada pelo dev server / build do client. */
export declare function createVinxiApp(options?: Pick<BuildOptions, "appDir" | "assetBase">): Promise<unknown>;
