import * as serverModule from "./i18n-demo.__client_ssr.js";
import { createHydrateComponent } from "@adaptive-js/web";
export default createHydrateComponent("components/i18n-demo", "default", typeof serverModule.default === "function" ? serverModule.default : undefined);
export const I18nDemo = createHydrateComponent("components/i18n-demo", "I18nDemo", typeof serverModule["I18nDemo"] === "function" ? serverModule["I18nDemo"] : undefined);
