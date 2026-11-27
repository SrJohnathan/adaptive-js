import type { RuntimeConfig, RuntimePlugin } from "../types.js";
export interface AdaptiveHandlerOptions {
    config: RuntimeConfig;
    plugins?: RuntimePlugin[];
}
export declare function createAdaptiveHandler({ config, plugins }: AdaptiveHandlerOptions): import("h3").EventHandler<import("h3").EventHandlerRequest, Promise<void | {}>>;
