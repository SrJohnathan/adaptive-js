# @adaptive-js/web

Web runtime for [AdaptiveJS](https://github.com/SrJohnathan/adaptive-js): JSX, signals, hydration, client boundaries, and routing.

## Install

```bash
npm install @adaptive-js/web
```

## Usage

```tsx
"hydrate";

import { memo, signal } from "@adaptive-js/web";

export default function Counter() {
  const [count, setCount] = signal(0);
  const double = memo(() => count() * 2);

  return (
    <button onClick={() => setCount((value) => value + 1)}>
      {() => count()} / {() => double()}
    </button>
  );
}
```

Per-module directives:

- `"server"` renders only on the server.
- `"hydrate"` reuses the server HTML and attaches reactivity and events.
- `"client"` is created in the browser.

## TypeScript

```json
{
  "compilerOptions": {
    "jsx": "react-jsx",
    "jsxImportSource": "@adaptive-js/web"
  }
}
```

Scaffold a complete app with [`@adaptive-js/create-adaptive-app`](https://www.npmjs.com/package/@adaptive-js/create-adaptive-app).

## License

MIT
