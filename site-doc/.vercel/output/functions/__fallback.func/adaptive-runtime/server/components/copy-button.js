import * as serverModule from "./copy-button.__client_ssr.js";
import { createHydrateComponent } from "@adaptive-js/web";
export default createHydrateComponent("components/copy-button", "default", typeof serverModule.default === "function" ? serverModule.default : undefined);
export const CopyButton = createHydrateComponent("components/copy-button", "CopyButton", typeof serverModule["CopyButton"] === "function" ? serverModule["CopyButton"] : undefined);
