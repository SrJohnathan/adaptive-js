import * as serverModule from "./search-palette.__client_ssr.js";
import { createHydrateComponent } from "@adaptive-js/web";
export default createHydrateComponent("components/search-palette", "default", typeof serverModule.default === "function" ? serverModule.default : undefined);
export const SearchPalette = createHydrateComponent("components/search-palette", "SearchPalette", typeof serverModule["SearchPalette"] === "function" ? serverModule["SearchPalette"] : undefined);
