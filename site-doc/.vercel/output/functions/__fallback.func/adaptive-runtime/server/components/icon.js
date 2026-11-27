import * as serverModule from "./icon.__client_ssr.js";
import { createHydrateComponent } from "@adaptive-js/web";
export default createHydrateComponent("components/icon", "default", typeof serverModule.default === "function" ? serverModule.default : undefined);
export const Icon = createHydrateComponent("components/icon", "Icon", typeof serverModule["Icon"] === "function" ? serverModule["Icon"] : undefined);
export const Logo = createHydrateComponent("components/icon", "Logo", typeof serverModule["Logo"] === "function" ? serverModule["Logo"] : undefined);
