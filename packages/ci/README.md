# @adaptive-js/ci

Build and development tooling for [AdaptiveJS](https://github.com/SrJohnathan/adaptive-js) applications. It ships the `adaptive` CLI, the dev server with live reload and the hydration panel, and the production build.

## Install

```bash
npm install -D @adaptive-js/ci
```

## CLI

```bash
adaptive dev .
adaptive build .
adaptive preview .
adaptive start .
```

`build` accepts `--preset <name>`. Deployment presets are implemented by `@adaptive-js/adapter` (`vercel`, `netlify`, `cloudflare-pages`, `node-server`, `bun`, `deno-server`, and more).

## Configuration

Create `adaptive.config.ts` (or `.mts`, `.js`, `.mjs`, `.cjs`) in the application root. The build loads `.env` files automatically.

## Package scripts

```json
{
  "scripts": {
    "dev": "adaptive dev .",
    "build": "adaptive build ."
  }
}
```

## License

MIT
