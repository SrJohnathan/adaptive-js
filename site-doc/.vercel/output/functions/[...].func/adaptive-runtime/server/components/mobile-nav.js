import * as serverModule from "./mobile-nav.__client_ssr.js";
import { createHydrateComponent } from "@adaptive-js/web";
export default createHydrateComponent("components/mobile-nav", "default", typeof serverModule.default === "function" ? serverModule.default : undefined);
export const MobileNav = createHydrateComponent("components/mobile-nav", "MobileNav", typeof serverModule["MobileNav"] === "function" ? serverModule["MobileNav"] : undefined);
export const Sidebar = createHydrateComponent("components/mobile-nav", "Sidebar", typeof serverModule["Sidebar"] === "function" ? serverModule["Sidebar"] : undefined);
