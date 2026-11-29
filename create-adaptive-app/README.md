# @adaptive-js/create-adaptive-app

Create an [AdaptiveJS](https://github.com/SrJohnathan/adaptive-js) application with TypeScript, SSR, DOM-first hydration, and Tailwind 4.

## Usage

```bash
npm install -g @adaptive-js/create-adaptive-app
create-adaptive-app my-app
cd my-app
npm install
npm run dev
```

## Optional extensions

During creation the CLI lists the available extensions and asks which ones to install. Press Enter to install none of them.

```bash
create-adaptive-app my-app --ext i18n,icons   # skip the prompt, pick extensions
create-adaptive-app my-app --no-ext           # skip the prompt, no extensions
```

Keys: `components`, `auth`, `security`, `i18n`, `icons` (the full package name or the `extension/` folder name also work). Non-interactive runs (CI, piped stdin) skip the prompt automatically, so the command never blocks in a pipeline.

## Package versions

Before writing `package.json`, the CLI asks the npm registry for the `latest` dist-tag of `@adaptive-js/adapter`, `@adaptive-js/ci`, `@adaptive-js/shared`, `@adaptive-js/web` and every selected extension, so a new project starts on the newest published release instead of whatever version shipped with this CLI.

If the registry is unreachable (offline, proxy, timeout after 2.5s) the CLI falls back to the versions bundled with it and says so. Force that path with `--no-latest`, or point at a mirror with `ADAPTIVE_REGISTRY_URL`:

```bash
create-adaptive-app my-app --no-latest
ADAPTIVE_REGISTRY_URL=https://npm.pkg.github.com create-adaptive-app my-app
```

## Framework development

When running the scaffold from an AdaptiveJS checkout, `--local` points `@adaptive-js/adapter`, `@adaptive-js/web`, `@adaptive-js/ci` and `@adaptive-js/shared` at the local packages. This option is for framework development; application users should omit it.

## What you get

- `src/pages` file-based routes
- an SSR-rendered page
- a `"hydrate"` island using signals and `memo`
- `dependency.ts`, the global client entry (theme bootstrapping, global UI libraries)
- Tailwind 4 through `public/styles.css`
- `generateMetadata` for `<title>`, description, canonical and Open Graph/Twitter tags (injected into the `<!--adaptive-head-->` marker of `index.html`)
- `@adaptive-js/adapter` available for deploy presets (`--preset vercel`, `netlify`, …) and build plugins
- `adaptive.config.ts` support from `@adaptive-js/ci`

## Page metadata

`src/pages/index.tsx` exports `generateMetadata({ url })`. The `url` is absolute, so
`canonical` and `og:url` work in production without extra setup. Set `SITE_URL` in
`.env` to force a fixed public origin, and add `public/og-image.png` to enable
`og:image`/`twitter:image`.

```tsx
export function generateMetadata({ url }: { url: string }) {
  const origin = new URL(url, "http://localhost").origin;
  return { title: "My App", description: "…", canonical: `${origin}/` };
}
```

## License

MIT
