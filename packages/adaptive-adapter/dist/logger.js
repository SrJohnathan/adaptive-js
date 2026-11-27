export function createLogger(prefix = "[adaptive]") {
    return {
        info: (m) => console.log(`${prefix} ${m}`),
        warn: (m) => console.warn(`${prefix} ⚠ ${m}`),
        error: (m) => console.error(`${prefix} ✖ ${m}`),
    };
}
