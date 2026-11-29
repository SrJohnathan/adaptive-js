


# AdaptiveJS

<img src="avatar.png" width="500" />

AdaptiveJS is an experimental TypeScript and TSX framework focused on:

- server rendering
- DOM-first hydration
- fine-grained reactivity
- file-based routing
- a small, explicit web runtime

The public npm scope is:

- `@adaptive-js/*`

## Status

AdaptiveJS is still experimental.

The web stack is already usable for real projects, but the framework is still evolving quickly. Some APIs are stable enough to build on, while other areas are still being refined as the project grows.

## What AdaptiveJS is

AdaptiveJS is a framework for building server-rendered web applications with a direct authoring model. The central idea is not to replay a classic global VDOM story. It is to keep **server, client, and hydration** explicit, predictable, and honest about the DOM.

In practical terms:

- the HTML produced on the server is not treated as a disposable draft that the client must immediately rewrite
- the runtime tries to preserve more of what was already generated
- the code makes clear what is static, what is reactive, and what actually needs to hydrate

The name **Adaptive** is about choosing the right execution context per slice of UI: sometimes the server should resolve everything; sometimes a hydrated island is enough; sometimes a tree should be born entirely on the client. One rigid model for the whole app is not assumed.

Authoring stays close to the filesystem:

- pages live in `src/pages`
- global dependencies can live in `dependency.ts`
- global CSS lives in `public/styles.css`
- interactive UI is built with TSX
- reactivity is explicit through getters and setters

## The three directives

These three modes are the backbone of the architecture—not marketing labels.

### `"server"`

Prioritizes work that must stay on the server.

Typical use:

- server actions and backend-only modules
- database access, secrets, request helpers
- logic that must never ship to the browser

Mark a module with `"server"` at the top, or place it under an `actions/` folder (see [Server Actions](#server-actions)).

### `"hydrate"`

The characteristic Adaptive path for progressive UI.

Behavior:

- the server already delivers real HTML
- the client attaches events, refs, and reactive bindings onto that DOM
- the subtree is not needlessly recreated

Use `"hydrate"` when first paint from the server matters and interactivity should light up after load.

#### Composing a hydration boundary

`"hydrate"` marks a module as the root of a hydration boundary. Everything it renders belongs to that boundary:

- children **without a directive** render inline during SSR and are hydrated as part of the parent — their events, refs, and reactive bindings are serialized into the parent manifest, so you do **not** need `"hydrate"` on every child;
- a child marked `"client"` breaks out of the boundary and is constructed **100% in the browser** (the server HTML for that subtree is replaced);
- do **not** nest `"hydrate"` inside `"hydrate"`. On the server the child renders as a boundary marker and is skipped by the parent's collection; on the client it executes as a real function and its bindings leak into the parent's counters, producing a manifest mismatch (e.g. `manifest:event:extra`, `manifest:reactive:extra`) that forces a hydration fallback. Keep boundaries on leaves (or a single root boundary) and compose the static tree with a plain (server) component.

### `"client"`

Client-first components.

Behavior:

- the component mounts directly in the browser
- it does not rely on existing SSR HTML for that subtree

Useful for browser-heavy widgets or UI that is naturally client-only.

```tsx
"hydrate";
// or: "client";
// or, in a backend module: "server";

import { signal } from "@adaptive-js/web";

export default function Counter() {
  const [count, setCount] = signal(0);
  return (
    <button onClick={() => setCount(count() + 1)}>
      {() => count()}
    </button>
  );
}
```

## Example

```tsx
import { signal } from "@adaptive-js/web";

export default function Page() {
  const [count, setCount] = signal(0);

  return (
    <main>
      <strong>{() => `Count: ${count()}`}</strong>
      <button onClick={() => setCount((value) => value + 1)}>
        Increment
      </button>
    </main>
  );
}
```

Reactive text and expressions in JSX must be **thunks** (`() => ...`) so the runtime can subscribe when signals are read. See [`@thunk`](#thunk-opt-in-jsx-transform) for optional sugar.

## Project structure

Typical app structure:

```txt
my-app/
  public/
    styles.css
  src/
    actions/
      feed.ts
    pages/
      index.tsx
  dependency.ts
  index.html
  package.json
```

### `src/actions`

Files under `src/actions` (or any nested folder named `actions`) are server action modules by convention. They run only on the server and become RPC proxies on the client—no directive required.

### `src/pages`

Routes are discovered from `src/pages`.

Examples:

- `src/pages/index.tsx` → `/`
- `src/pages/about.tsx` → `/about`
- `src/pages/404.tsx` → custom HTTP 404 page (not a normal route)

### `dependency.ts`

Global client dependency entry for the app.

Good use cases:

- global UI libraries
- global side effects
- theme bootstrapping
- app-wide styling dependencies

It does not need `"client"` or `export {}`.

### `public/styles.css`

Official global stylesheet for the app (plain CSS or Tailwind when the app chooses that path).

### Page metadata — `generateMetadata`

Each page in `src/pages` can export a **`generateMetadata`** function (or a static `metadata` object) that the server calls at render time. The return value is turned into `<head>` tags: `<title>`, `<meta name="description">`, Open Graph (`og:*`), Twitter Card, `canonical`, etc.

```tsx
// src/pages/index.tsx
import type { AdaptiveMetadata, AdaptiveMetadataContext } from "@adaptive-js/shared";

export function generateMetadata({
  url,
  pathname,
  params,
  query,
}: AdaptiveMetadataContext): AdaptiveMetadata {
  // query.lang / query.locale lets you localize titles & descriptions
  const lang = String(query.lang ?? query.locale ?? "").toLowerCase();
  const copy = lang.startsWith("en") ? EN : PT_BR;

  const origin = process.env.SITE_URL ?? new URL(url).origin;
  const image = `${origin}/og-image.png`;

  return {
    title: copy.title,
    description: copy.description,
    image,
    canonical: `${origin}${pathname}`,
    siteName: "My App",
    locale: lang.startsWith("en") ? "en_US" : "pt_BR",
    type: "website",
    openGraph: {
      title: copy.title,
      description: copy.description,
      image,
      url: `${origin}${pathname}`,
      siteName: "My App",
      locale: lang.startsWith("en") ? "en_US" : "pt_BR",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: copy.title,
      description: copy.description,
      image,
    },
  };
}
```

The `AdaptiveMetadataContext` provides:

| Field | Type | Description |
|-------|------|-------------|
| `url` | `string` | Full request URL (e.g. `https://example.com/page?lang=en`) |
| `pathname` | `string` | Route path (e.g. `/page`) |
| `params` | `Record<string, string>` | Dynamic route params (e.g. `{ slug: "post-1" }`) |
| `query` | `Record<string, string>` | Query string (e.g. `{ lang: "en" }`) |

The return type `AdaptiveMetadata` (from `@adaptive-js/shared`) includes:

```ts
interface AdaptiveMetadata {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
  canonical?: string;
  siteName?: string;
  locale?: string;
  type?: string;
  themeColor?: string;
  robots?: string;
  keywords?: string | string[];
  openGraph?: {
    title?: string;
    description?: string;
    image?: string;
    url?: string;
    type?: string;
    siteName?: string;
    locale?: string;
  };
  twitter?: {
    card?: string;           // "summary" | "summary_large_image" | ...
    title?: string;
    description?: string;
    image?: string;
    site?: string;
    creator?: string;
  };
}
```

In development, `@adaptive-js/ci` injects these tags into the served HTML via the `<!--adaptive-head-->` placeholder in `index.html`. In production, the adapter hook `ssr:head` (e.g. Nitro for Vercel/Netlify) does the same. The `index.html` only needs:

```html
<head>
  <!--adaptive-head-->
  <link rel="stylesheet" href="/styles.css" />
</head>
```

No static `<title>` or `<meta>` is required—everything comes from `generateMetadata`.

If a page does **not** export metadata, keep a static `<title>` and `<meta name="description">` in `index.html` as the fallback. Do not do both for the same page: `renderMetadataTags` emits its own `<title>` and description, so a static pair plus a metadata pair produces duplicate tags. The `site-doc` home page is the example of this split—the static pair stays in `index.html` and `generateMetadata` returns only `image`, `canonical`, `openGraph`, and `twitter`.

## Reactivity

AdaptiveJS uses fine-grained reactivity through getters and setters. Components do **not** re-render as a whole when a signal changes; only reactive boundaries (thunks, `events`, keyed branches) re-run.

### State

| API | Role |
|-----|------|
| `signal(initial)` | Local reactive state for the current component scope |
| `rootSignal(initial)` | Module-level signal (not tied to a component instance) |
| `ref(initial?)` | Mutable box (`.current`) without reactivity |
| `memo(compute)` | Derived value; tracks signals read inside `compute` |
| `store(object)` | Object of signals from an initial plain object |
| `rootStore(object)` | Module-level store |
| `batch(fn)` | Group updates and flush effects once |

```tsx
import { signal, memo, store } from "@adaptive-js/web";

const [count, setCount] = signal(0);
const double = memo(() => count() * 2);
const form = store({ name: "", age: 0 });
```

### Effects and lifecycle

| API | Role |
|-----|------|
| `events(fn, deps?)` | Reactive effect; re-runs when tracked signals (or deps) change |
| `layoutEvents(fn, deps?)` | Same as `events`, layout phase |
| `init(fn)` | Runs when the component instance appears; cleanup on unmount / hide |

```tsx
import { signal, events, init } from "@adaptive-js/web";

export function Widget() {
  const [n, setN] = signal(0);

  init(() => {
    console.log("mounted");
    return () => console.log("unmounted");
  });

  events(() => {
    document.title = `Count ${n()}`;
  });

  return <button onClick={() => setN(n() + 1)}>{() => n()}</button>;
}
```

### JSX reads must be reactive boundaries

```tsx
// Correct — thunk re-subscribes when count() changes
<p>{() => count()}</p>

// Incorrect — evaluated once when the component function runs
<p>{count()}</p>
```

Conditionals and lists follow the same rule unless you use `@thunk` or `Reveal`.

## `@thunk` (opt-in JSX transform)

Mark a component with `// @thunk` (or JSDoc `@thunk`) so the build can wrap JSX expressions that need reactivity:

```tsx
// @thunk
export function Counter() {
  const [count, setCount] = signal(0);

  return (
    <div>
      {/* becomes () => count() */}
      <p>{count()}</p>

      {/* becomes () => (count() > 0 ? ... : ...) */}
      {count() > 0 ? <Panel /> : <p>Empty</p>}

      {/* becomes () => items().map(...) */}
      <ul>{items().map((item) => <li key={item.id}>{item.title}</li>)}</ul>
    </div>
  );
}
```

What `@thunk` can wrap inside the annotated component:

- bare calls: `value()`
- ternaries and `&&` / `||`
- arrays and `.map` / similar chains
- prop values that are calls (not `on*` / `ref`)

What it does **not** wrap:

- expressions that are already `() => ...`
- event handlers and refs
- static literals

Without `@thunk`, write thunks explicitly: `{() => count()}`.

The transform runs in `@adaptive-js/ci` on both server transpile and client (Rolldown) builds.

## Conditional UI: `Reveal`

For on/off branches that must not remount on every signal tick (for example `count` going `1 → 2 → 3` while the branch stays “on”):

```tsx
"hydrate";

import { Reveal } from "@adaptive-js/components";
import { signal, init } from "@adaptive-js/web";

function Panel() {
  init(() => {
    console.log("Panel mounted");
    return () => console.log("Panel unmounted");
  });
  return <div>Panel</div>;
}

export function Example() {
  const [count, setCount] = signal(0);

  return (
    <>
      <Reveal when={() => count() > 0}>
        <Reveal.If>
          <Panel />
        </Reveal.If>
        <Reveal.Else>
          <p>TEX</p>
        </Reveal.Else>
      </Reveal>
      <button onClick={() => setCount(count() + 1)}>+</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </>
  );
}
```

Behavior:

- `when` false → true: mount on-branch (`init` runs)
- `when` stays true while inputs change: **no** remount
- `when` true → false: real unmount (`init` cleanup), no keep-alive cache

`Reveal` is exported by `@adaptive-js/components`. The Portuguese guide is available in `site-doc` at `/extensoes#reveal`.

Manual equivalent with keys:

```tsx
{() =>
  count() > 0
    ? <Panel key="on" />
    : <p key="off">TEX</p>
}
```

## Callbacks between components

For decoupled communication between interactive components, AdaptiveJS provides scoped handlers through `createHandler` and `useHandler`.

`createHandler` registers a named callback on the current interactive component.  
`useHandler` returns a function that broadcasts a payload to every mounted registration with that name. Use both APIs inside `"hydrate"` or `"client"` components so a handler scope is active.

```tsx
"hydrate";

import { createHandler, useHandler, signal } from "@adaptive-js/web";

export function NotificationPanel() {
  const [message, setMessage] = signal("Waiting for an event");

  createHandler<string>("notification", (nextMessage) => {
    setMessage(nextMessage ?? "New notification");
  });

  return <p>{() => message()}</p>;
}

export function SaveButton() {
  const notify = useHandler<string>("notification");

  return (
    <button onClick={() => notify("Document saved")}>Save</button>
  );
}

export default function Page() {
  return (
    <main>
      <SaveButton />
      <NotificationPanel />
    </main>
  );
}
```

Handlers are a **broadcast** mechanism: every mounted component registered with the same name receives the payload. Use a unique, feature-level name to avoid unintended listeners. Handler scopes are cleaned when a boundary remounts and when the runtime sweeps a disconnected boundary during hydration — that covers SPA navigation, where the router replaces the root content and the old nodes never go through the remount path.

If you empty or remove a container by hand, call `disposeBoundary(container)` first. The runtime cannot detect that a node left the DOM outside the unmount cycle, so without it the old handlers keep receiving broadcasts until the next hydration:

```ts
import { disposeBoundary } from "@adaptive-js/web";

const root = document.querySelector("#modal");
disposeBoundary(root);
root.innerHTML = "";
```

## Server Actions

Server actions let interactive UI call backend logic without hand-written API routes.

### Two ways to define them

#### 1. `actions/` folder (convention)

Any file under `src/actions/` or any nested directory named `actions` (for example `src/modules/cart/actions/checkout.ts`) is a server action module. **No directive is required.**

```ts
// src/actions/feed.ts
export async function getFeedItems(limit = 10) {
  return [
    { id: 1, title: "Getting started with AdaptiveJS" },
    { id: 2, title: "Server Actions made simple" },
  ].slice(0, limit);
}

export async function createPost(title: string) {
  return { success: true, id: Date.now(), title };
}
```

#### 2. `"server"` at the top of any file

Any module **outside** an `actions/` folder can be a server action module by placing **`"server"`** at the top of the file.

```ts
// src/shared/feed-ops.ts
"server";

export async function likePost(postId: number) {
  return { postId, likes: 42 };
}
```

Prefer **`"server"`** in application code and documentation. The legacy alias `"use server"` is still recognized for compatibility, but **`"server"`** is the Adaptive convention.

| Location | Directive |
|----------|-----------|
| `**/actions/**/*.ts` | Optional (folder convention is enough) |
| Any other module | `"server"` at the top |

### Calling from components

Import and call server actions as normal async functions from `"hydrate"` or `"client"` UI:

```tsx
import { signal } from "@adaptive-js/web";
import { getFeedItems, createPost } from "../actions/feed";

export default function FeedPage() {
  const [posts, setPosts] = signal<Array<{ id: number; title: string }>>([]);
  const [loading, setLoading] = signal(false);

  async function handleLoad() {
    setLoading(true);
    try {
      setPosts(await getFeedItems(5));
    } finally {
      setLoading(false);
    }
  }

  async function handleAdd() {
    const res = await createPost("New item from client");
    if (res.success) await handleLoad();
  }

  return (
    <main>
      <h1>Feed</h1>
      <button onClick={handleLoad} disabled={() => loading()}>
        {() => (loading() ? "Loading..." : "Load Posts")}
      </button>
      <button onClick={handleAdd}>Add Post</button>
      <ul>
        {() => posts().map((post) => <li key={post.id}>{post.title}</li>)}
      </ul>
    </main>
  );
}
```

### How it works

- **Client bundle safety**: server implementations are replaced with RPC proxies (`callServerAction`). Node-only code and secrets never ship to the browser.
- **RPC**: requests go to `/_action` with JSON, binary types, and `FormData` support.
- **Dev**: server action modules reload with the adaptive development pipeline.

## Hydration model

AdaptiveJS uses a DOM-first hydration strategy:

- the server sends real HTML
- the client does not recreate the DOM unnecessarily
- hydration binds events, refs, dynamic props, and reactive ranges onto existing nodes

Keyed reactive blocks and `Reveal` keep branch identity stable across signal updates on both `"client"` and `"hydrate"` paths.

### Debugging hydration

Hydration diagnostics are **off by default**, including in production. Enable them only when needed:

| How | Scope |
| --- | --- |
| `ADAPTIVE_PUBLIC_DEBUG_HYDRATION=true` | build-time; inlined into the client bundle |
| `window.__ADAPTIVE_DEBUG_HYDRATION__ = true` | that browser tab, at runtime |
| dev server panel | sets `window.__ADAPTIVE_DEVTOOLS__ = true` automatically |

With the flag on, mismatches print the `[Adaptive Hydration]` trace (boundaries, collected bindings, server manifest) and are kept in `window.__ADAPTIVE_HYDRATION_TRACE__`. Without it, the runtime recovers silently and only real hydration errors still go to `console.error`.

## Tooling (`@adaptive-js/ci`)

- **Rolldown** for client bundles
- **oxc-transform** for server TSX
- **`@thunk`** transform (server + client)
- Dev live reload via `build-meta` and SSE (`/_adaptive/livereload`)
- Optional `adaptive.config.ts` / `.mjs` for app options (for example `client.external`)

```js
// adaptive.config.mjs
export default {
  client: {
    external: ["monaco-editor", /^monaco-editor\//],
  },
};
```

## Packages in this monorepo

### Core packages

- `@adaptive-js/core` — core primitives and the `h`/`createElement` factory
- `@adaptive-js/shared` — shared runtime contracts and helpers
- `@adaptive-js/jsx` — JSX runtime and TSX typing surface
- `@adaptive-js/ssr` — server-side rendering (`renderToString`)
- `@adaptive-js/runtime` — route matching and server action transport
- `@adaptive-js/web` — web runtime, hydration, and reactivity
- `@adaptive-js/adapter` — deploy adapters and presets (Node, Vercel, Netlify, Cloudflare, Bun, Deno, AWS)
- `@adaptive-js/ci` — build and dev tooling (`adaptive` CLI)
- `@adaptive-js/devtools` — hydration diagnostics and the dev panel

### Extensions

- `@adaptive-js/components`
- `@adaptive-js/extension-auth`
- `@adaptive-js/extension-security`
- `@adaptive-js/extension-i18n` — traduções reativas, fallback, interpolação e loader server-side
- `@adaptive-js/extension-lucide-animation-icons` — ícones animados, com galeria em `site-doc` na rota `/icones`

### Scaffold

- `@adaptive-js/create-adaptive-app` — scaffolds a new AdaptiveJS project

## Creating a new app

```bash
npx @adaptive-js/create-adaptive-app my-app
cd my-app
npm install
npm run dev
```

The scaffold uses Tailwind 4 and includes an SSR page with a hydrated counter.

During creation the CLI asks which optional extensions to install. Pass `--ext <list>` or `--no-ext` to skip the prompt, and `--local` to wire the app to this checkout. The package versions come from the registry (`latest` dist-tag), with the versions bundled in the CLI as the offline fallback — use `--no-latest` to force them.

To use the packages from this checkout instead, build the monorepo and run the scaffold with `--local`:

```bash
npm install
npm run build
node create-adaptive-app/index.mjs examples/my-app --local
npm install
npm run dev --workspace my-app
```

The `--local` flag points `@adaptive-js/adapter`, `@adaptive-js/web`, `@adaptive-js/ci` and `@adaptive-js/shared` to this checkout with `file:` dependencies.

## Monorepo scripts

```bash
npm run build          # build every workspace in dependency order
npm run clean          # remove generated dist/ and build output
npm run test           # compile and run the test suite
npm run lint
npm run check:packages # validate publish metadata and entry points
```

## Publishing

```bash
npm run release:dry    # build, validate, and run npm publish --dry-run
npm run release        # publish every package in dependency order
```

Useful flags:

```bash
npm run release -- --tag next
npm run release -- --only core,web,extension-auth
npm run release -- --skip-existing
```

Publishing requires `npm login` and membership in the `@adaptive-js` scope. Versions live in each `package.json`; bump them before publishing a new release.

Only the 15 packages above are published. `site-doc` and the examples (`hello`, `moda`) are `private` and are skipped by the release script: the docs site is built with `adaptive build . --preset vercel` and deployed separately.

## Positioning

AdaptiveJS is not trying to be a clone of React, Solid, or Next.

The closest mental model today is:

- fine-grained reactivity with explicit reads (`signal`, getters)
- SSR and file-based routing for application structure
- DOM-first hydration instead of heavy client re-render assumptions
- three clear directives—`"server"`, `"hydrate"`, `"client"`—chosen per slice of the app
- opt-in authoring sugar (`@thunk`, `Reveal`) without hiding the runtime model

The project began as a place to explore architecture and runtime ideas. Over time it has been turning into a real open-source codebase: same technical direction, with more weight on clarity, maintenance, and collaboration.

<img src="avatar.png" width="120" /> 

## License

MIT

