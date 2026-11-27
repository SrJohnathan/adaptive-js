import * as serverModule from "./reactivity-playground.__client_ssr.js";
import { createHydrateComponent } from "@adaptive-js/web";
export default createHydrateComponent("components/reactivity-playground", "default", typeof serverModule.default === "function" ? serverModule.default : undefined);
export const ReactivityPlayground = createHydrateComponent("components/reactivity-playground", "ReactivityPlayground", typeof serverModule["ReactivityPlayground"] === "function" ? serverModule["ReactivityPlayground"] : undefined);
