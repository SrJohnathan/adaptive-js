import * as serverModule from "./counter-demo.__client_ssr.js";
import { createHydrateComponent } from "@adaptive-js/web";
export default createHydrateComponent("components/counter-demo", "default", typeof serverModule.default === "function" ? serverModule.default : undefined);
export const CounterDemo = createHydrateComponent("components/counter-demo", "CounterDemo", typeof serverModule["CounterDemo"] === "function" ? serverModule["CounterDemo"] : undefined);
