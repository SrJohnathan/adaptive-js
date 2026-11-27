# @adaptive-js/devtools

Browser-side diagnostics for AdaptiveJS hydration and client boundaries.

Connect before calling `hydrateClientComponents` so boundary-ready events are captured:

```ts
import { openAdaptiveDevtools } from "@adaptive-js/devtools";

const devtools = openAdaptiveDevtools({ maxEvents: 300 });
// Optional teardown, for example during HMR:
// devtools.disconnect();
```

The panel reports `hydrate` and `client` boundaries, hydration mismatches, and hydration errors. `connectAdaptiveDevtools()` provides the same bounded event history without creating UI; subscribe to it to build a custom inspector.

The runtime emits boundary events only while at least one devtools connection is active. Hydration mismatch and error events are also available through the runtime's existing browser events.

## Hydration panel language

The dev hydration panel ships with Portuguese (`ptbr`) and English (`en`) copy and defaults to Portuguese. Set `DEV_TOOLS_LANGUAGE=en` in the dev server environment to switch it to English.
