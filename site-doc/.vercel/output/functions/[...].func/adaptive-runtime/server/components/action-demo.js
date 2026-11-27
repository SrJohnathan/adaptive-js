import * as serverModule from "./action-demo.__client_ssr.js";
import { createHydrateComponent } from "@adaptive-js/web";
export default createHydrateComponent("components/action-demo", "default", typeof serverModule.default === "function" ? serverModule.default : undefined);
export const ActionDemo = createHydrateComponent("components/action-demo", "ActionDemo", typeof serverModule["ActionDemo"] === "function" ? serverModule["ActionDemo"] : undefined);
