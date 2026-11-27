import * as serverModule from "./language-switcher.__client_ssr.js";
import { createHydrateComponent } from "@adaptive-js/web";
export default createHydrateComponent("components/language-switcher", "default", typeof serverModule.default === "function" ? serverModule.default : undefined);
export const LanguageSwitcher = createHydrateComponent("components/language-switcher", "LanguageSwitcher", typeof serverModule["LanguageSwitcher"] === "function" ? serverModule["LanguageSwitcher"] : undefined);
