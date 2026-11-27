import * as serverModule from "./reactivity-showcase.__client_ssr.js";
import { createHydrateComponent } from "@adaptive-js/web";
export default createHydrateComponent("components/reactivity-showcase", "default", typeof serverModule.default === "function" ? serverModule.default : undefined);
export const ReactivityShowcase = createHydrateComponent("components/reactivity-showcase", "ReactivityShowcase", typeof serverModule["ReactivityShowcase"] === "function" ? serverModule["ReactivityShowcase"] : undefined);
