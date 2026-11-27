declare module "#adaptive/config" {
  const config: import("../types.js").RuntimeConfig;
  export default config;
}
declare module "#adaptive/runtime-plugins" {
  const plugins: import("../types.js").RuntimePlugin[];
  export default plugins;
}
