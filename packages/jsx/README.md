# @adaptive-js/jsx

JSX runtime and TSX typing surface for AdaptiveJS.

## Install

```bash
npm install @adaptive-js/jsx
```

`@adaptive-js/web` re-exports this runtime and is the recommended entry point for applications.

## TypeScript

```json
{
  "compilerOptions": {
    "jsx": "react-jsx",
    "jsxImportSource": "@adaptive-js/jsx"
  }
}
```

The AdaptiveJS app scaffold uses `"jsxImportSource": "@adaptive-js/web"` instead, so the runtime and hydration APIs come from a single package.

## License

MIT
