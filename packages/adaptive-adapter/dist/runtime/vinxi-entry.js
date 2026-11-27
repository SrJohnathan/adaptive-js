// Usado pelo router "ssr" do Vinxi (dev/build do Vinxi). Sem módulos virtuais.
import { createAdaptiveHandler } from "./handler.js";
export default createAdaptiveHandler({
    config: {
        assetBase: process.env.ADAPTIVE_ASSET_BASE ?? "/_adaptive",
        actionPath: "/_action",
        fs: true,
        template: null,
        buildId: null,
    },
});
