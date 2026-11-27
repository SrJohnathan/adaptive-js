import * as serverModule from "./handler-demo-interactive.__client_ssr.js";
import { createHydrateComponent } from "@adaptive-js/web";
export default createHydrateComponent("components/handler-demo-interactive", "default", typeof serverModule.default === "function" ? serverModule.default : undefined);
export const HandlerDemoSender = createHydrateComponent("components/handler-demo-interactive", "HandlerDemoSender", typeof serverModule["HandlerDemoSender"] === "function" ? serverModule["HandlerDemoSender"] : undefined);
export const HandlerDemoPanel = createHydrateComponent("components/handler-demo-interactive", "HandlerDemoPanel", typeof serverModule["HandlerDemoPanel"] === "function" ? serverModule["HandlerDemoPanel"] : undefined);
