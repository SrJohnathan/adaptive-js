import type { Logger } from "./types.js";

export function createLogger(prefix = "[adaptive]"): Logger {
  return {
    info: (m) => console.log(`${prefix} ${m}`),
    warn: (m) => console.warn(`${prefix} ⚠ ${m}`),
    error: (m) => console.error(`${prefix} ✖ ${m}`),
  };
}
