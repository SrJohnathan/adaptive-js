# @adaptive-js/ssr

Server-side rendering primitives for AdaptiveJS.

## Install

```bash
npm install @adaptive-js/ssr
```

## Usage

```ts
import { renderToString, renderToStringWithMetadata } from "@adaptive-js/ssr";

const html = renderToString(<App />);

const { html: page, clientModuleIds } = renderToStringWithMetadata(<App />);
```

`renderToStringWithMetadata` also returns the client module ids discovered while rendering, which the build uses to emit the hydration bundle.

## License

MIT
