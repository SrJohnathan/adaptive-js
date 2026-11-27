// Bundlado pelo Nitro: os módulos virtuais são gerados em build.ts.
import config from "#adaptive/config";
import plugins from "#adaptive/runtime-plugins";
import { createAdaptiveHandler } from "./handler.js";

export default createAdaptiveHandler({ config, plugins });
