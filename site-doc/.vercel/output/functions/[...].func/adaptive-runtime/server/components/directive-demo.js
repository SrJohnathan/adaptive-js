import * as serverModule from "./directive-demo.__client_ssr.js";
import { createHydrateComponent } from "@adaptive-js/web";
export default createHydrateComponent("components/directive-demo", "default", typeof serverModule.default === "function" ? serverModule.default : undefined);
export const DirectiveDemo = createHydrateComponent("components/directive-demo", "DirectiveDemo", typeof serverModule["DirectiveDemo"] === "function" ? serverModule["DirectiveDemo"] : undefined);
