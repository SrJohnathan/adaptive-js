# @adaptive-js/create-adaptive-app

Scaffold a new [AdaptiveJS](https://github.com/SrJohnathan/adaptive-js) application with TypeScript, SSR, DOM-first hydration, and Tailwind 4.

## Usage

```bash
npx @adaptive-js/create-adaptive-app my-app
cd my-app
npm install
npm run dev
```

## Options

- `--local` — point `@adaptive-js/web` and `@adaptive-js/ci` at a local AdaptiveJS checkout. Use this only while developing the framework itself.

## What you get

- `src/pages` file-based routes
- an SSR-rendered page
- a `"hydrate"` island using signals and `memo`
- Tailwind 4 through `public/styles.css`
- `adaptive.config.ts` support from `@adaptive-js/ci`

## License

MIT
