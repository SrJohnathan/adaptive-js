import type { DocsLocale } from "./locale";

export const snippets = {
  localPackage: `{
  "name": "meu-app",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "node \\"../../packages/ci/dist/index.js\\" dev .",
    "build": "node \\"../../packages/ci/dist/index.js\\" build .",
    "typecheck": "tsc -p tsconfig.json --noEmit"
  },
  "dependencies": {
    "@adaptive-js/ci": "file:../../packages/ci",
    "@adaptive-js/web": "file:../../packages/web"
  },
  "devDependencies": {
    "@tailwindcss/postcss": "^4.1.7",
    "postcss": "^8.5.6",
    "tailwindcss": "^4.1.7",
    "typescript": "^6.0.3"
  }
}`,
  installCommands: `# na raiz do monorepo
npm install
npm run build

# no seu aplicativo
npm run dev`,
  tailwindCss: `@import "tailwindcss";

body {
  margin: 0;
  background: #05070b;
  color: #e7edf7;
  font-family: Inter, "Segoe UI", system-ui, sans-serif;
}`,
  tsconfig: `{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "jsx": "react-jsx",
    "jsxImportSource": "@adaptive-js/web",
    "strict": true,
    "skipLibCheck": true,
    "noEmit": true
  },
  "include": ["src"]
}`,
  indexHtml: `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="stylesheet" href="/styles.css" />
    <!--hydration-script-->
    <title>Meu app Adaptive</title>
  </head>
  <body>
    <div id="root"><!--app-html--></div>
  </body>
</html>`,
  firstPage: `export default function Page() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-16">
      <h1 className="text-4xl font-bold tracking-tight text-emerald-200">
        Olá, AdaptiveJS
      </h1>
      <p className="mt-4 leading-7 text-slate-300">
        Esta página já chega renderizada pelo servidor.
      </p>
    </main>
  );
}`,
  counter: `"hydrate";

import { memo, signal } from "@adaptive-js/web";

export default function Counter() {
  const [count, setCount] = signal(0);
  const double = memo(() => count() * 2);

  return (
    <button onClick={() => setCount((value) => value + 1)}>
      Contador: {() => count()} · dobro: {() => double()}
    </button>
  );
}`,
  serverModule: `"server";

const SERVER_ONLY_VALUE = "não vai para o navegador";

export async function getResumo() {
  return {
    framework: "AdaptiveJS",
    contexto: "servidor",
    detalhe: SERVER_ONLY_VALUE,
  };
}`,
  clientCall: `"hydrate";

import { signal } from "@adaptive-js/web";
import { getResumo } ${"from"} "../actions/resumo";

export default function Resumo() {
  const [texto, setTexto] = signal("Carregar resumo");

  async function carregar() {
    const resultado = await getResumo();
    setTexto(\`\${resultado.framework} · \${resultado.contexto}\`);
  }

  return <button onClick={carregar}>{() => texto()}</button>;
}`,
  signalSnippet: `const [count, setCount] = signal(0);

setCount(1);
setCount((atual) => atual + 1);

<span>{() => count()}</span>`,
  memoSnippet: `const [preco, setPreco] = signal(100);
const [quantidade, setQuantidade] = signal(2);
const total = memo(() => preco() * quantidade());

<p>{() => total()}</p>`,
  storeSnippet: `const form = store({ nome: "", email: "" });
const [nome, setNome] = form.nome;
const [email, setEmail] = form.email;

<input value={nome()} onInput={(e) => setNome(e.currentTarget.value)} />`,
  eventsSnippet: `events(() => {
  document.title = \`Contador: \${count()}\`;
});

init(() => {
  console.log("componente apareceu");
  return () => console.log("componente saiu");
});`,
  thunkSnippet: `<p>{() => count()}</p>

{() => count() > 0
  ? <Painel key="visivel" />
  : <p key="vazio">Nada por aqui</p>
}

<ul>
  {() => itens().map((item) => (
    <li key={item.id}>{item.titulo}</li>
  ))}
</ul>`,
  thunkTransformSnippet: `"hydrate";

import { signal } from "@adaptive-js/web";

// @thunk
export function Counter() {
  const [count, setCount] = signal(0);

  return (
    <div>
      <p>Valor: {count()}</p>
      <p data-count={count()}>
        {count() > 0 ? "Positivo" : "Zero"}
      </p>
      <button onClick={() => setCount((value) => value + 1)}>
        Incrementar
      </button>
    </div>
  );
}

export default function Page() {
  return <Counter />;
}`,
  revealSnippet: `"hydrate";

import { Reveal } from "@adaptive-js/components";
import { init, signal } from "@adaptive-js/web";

function Panel() {
  init(() => {
    console.log("Panel montado");
    return () => console.log("Panel removido");
  });

  return <section className="rounded-xl bg-surface p-4">Panel</section>;
}

export default function Example() {
  const [count, setCount] = signal(0);

  return (
    <>
      <Reveal when={() => count() > 0}>
        <Reveal.If>
          <Panel />
        </Reveal.If>
        <Reveal.Else>
          <p>Nenhum item selecionado.</p>
        </Reveal.Else>
      </Reveal>
      <button onClick={() => setCount((value) => value + 1)}>+</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </>
  );
}`,
  fileRoutes: `src/pages/
├── index.tsx          → /
├── sobre.tsx          → /sobre
├── blog.tsx           → /blog
├── blog/
│   └── [slug].tsx     → /blog/:slug
└── 404.tsx            → página não encontrada`,
  dynamicRoute: `export default function Post({ params }: { params: { slug: string } }) {
  return <article><h1>{params.slug}</h1></article>;
}`,
  routerSnippet: `"hydrate";

import { useRouter } from "@adaptive-js/web";

export default function Navigation() {
  const router = useRouter();

  return (
    <nav>
      <a href="/sobre">Sobre</a>
      <button onClick={() => router.push("/blog/primeiro-post")}>
        Abrir post
      </button>
      <span>{() => router.pathname()}</span>
    </nav>
  );
}`,
  actionConvention: `// src/actions/feed.ts
export async function getFeed(limit = 10) {
  return [
    { id: 1, titulo: "Primeiro post" },
    { id: 2, titulo: "Segundo post" },
  ].slice(0, limit);
}`,
  handlerSignalsSnippet: `"hydrate";

import { createHandler, signal, useHandler } from "@adaptive-js/web";

export default function Page() {
  const [message, setMessage] = signal("Aguardando um evento");
  const [updates, setUpdates] = signal(0);

  createHandler<string>("docs-atualizacao", (nextMessage) => {
    setMessage(nextMessage ?? "Nova atualização");
    setUpdates((value) => value + 1);
  });

  const notify = useHandler<string>("docs-atualizacao");

  return (
    <div>
      <button onClick={() => notify("Interface atualizada")}>
        Atualizar
      </button>
      <p>{() => message()}</p>
      <span>Atualizações: {() => updates()}</span>
    </div>
  );
}`,
  handlerSnippet: `"hydrate";

import { createHandler, signal, useHandler } from "@adaptive-js/web";

export function NotificationPanel() {
  const [message, setMessage] = signal("Aguardando um evento");

  createHandler<string>("notificacao", (nextMessage) => {
    setMessage(nextMessage ?? "Nova notificação");
  });

  return <p>{() => message()}</p>;
}

export function SaveButton() {
  const notify = useHandler<string>("notificacao");

  return (
    <button type="button" onClick={() => notify("Documento salvo")}>
      Salvar
    </button>
  );
}

export default function Page() {
  return (
    <main>
      <h1>Notificações</h1>
      <SaveButton />
      <NotificationPanel />
    </main>
  );
}`,
  adaptiveConfig: `export default {
  client: {
    external: ["monaco-editor", /^monaco-editor\\//],
  },
};`,
  inputSnippet: `"hydrate";

import { signal } from "@adaptive-js/web";

export function SearchBox() {
  const [query, setQuery] = signal("");

  return (
    <div>
      <input
        value={() => query()}
        onInput={(event) => setQuery(event.currentTarget.value)}
      />
      <p>Searching for: {() => query()}</p>
    </div>
  );
}`,
  dynamicPropsSnippet: `const [isDark, setIsDark] = signal(false);
const [ready, setReady] = signal(false);

<button
  aria-label={() => isDark() ? "Enable light theme" : "Enable dark theme"}
  className={() => isDark() ? "theme dark" : "theme light"}
  disabled={() => !ready()}
  onClick={() => setIsDark((value) => !value)}
>
  {() => isDark() ? "Dark" : "Light"}
</button>`,
  inactiveTrackingSnippet: `export function ChatShell() {
  const [selectedId, setSelectedId] = signal("");

  return (
    <ChatSidebar
      chats={chats}
      selectedId={selectedId()}
      onSelect={setSelectedId}
    />
  );
}

function ChatSidebar(props: {
  chats: ChatPreview[];
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <ListVirtual
      items={props.chats}
      item={(chat) => (
        <SidebarRow
          chat={chat}
          selected={chat.id === props.selectedId}
          onSelect={() => props.onSelect(chat.id)}
        />
      )}
    />
  );
}`,
  activeTrackingSnippet: `export function ChatShell() {
  const [selectedId, setSelectedId] = signal("");

  return (
    <ChatSidebar
      chats={chats}
      selectedId={selectedId}
      onSelect={setSelectedId}
    />
  );
}

function ChatSidebar(props: {
  chats: ChatPreview[];
  selectedId: () => string;
  onSelect: (id: string) => void;
}) {
  return (
    <ListVirtual
      items={props.chats}
      item={(chat) => (
        <SidebarRow
          chat={chat}
          selected={chat.id === props.selectedId()}
          onSelect={() => props.onSelect(chat.id)}
        />
      )}
    />
  );
}`,
  componentPropSnippet: `function IconButton(props: {
  ariaLabel: () => string;
  children?: any;
}) {
  return (
    <button aria-label={props.ariaLabel}>
      {props.children}
    </button>
  );
}

const [isDark, setIsDark] = signal(false);

<IconButton ariaLabel={() => isDark() ? "Enable light mode" : "Enable dark mode"}>
  {() => isDark() ? <SunIcon /> : <MoonIcon />}
</IconButton>`,
  badComponentPropSnippet: `function IconButton(props: { ariaLabel: () => string }) {
  const label = props.ariaLabel();

  return <button aria-label={label}>...</button>;
}`,
  effectLoopBadSnippet: `layoutEvents(() => {
  const viewport = viewportRef.current;
  if (!viewport) return;

  const nextHeight = viewport.clientHeight;
  if (state.viewportHeight[0]() !== nextHeight) {
    state.viewportHeight[1](nextHeight);
  }
});`,
  effectLoopGoodSnippet: `layoutEvents(() => {
  const viewport = viewportRef.current;
  if (!viewport) return;

  state.viewportHeight[1](viewport.clientHeight);
  state.scrollTop[1](viewport.scrollTop);
});`,
};

const localizedSnippets: Record<DocsLocale, Partial<typeof snippets>> = {
  "pt-br": {
    installCommands: `# na raiz do monorepo
npm install
npm run build

# no seu aplicativo
npm run dev`,
    firstPage: `export default function Page() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-16">
      <h1 className="text-4xl font-bold tracking-tight text-sky-300">
        Olá, AdaptiveJS
      </h1>
      <p className="mt-4 leading-7 text-slate-300">
        Esta página já chega renderizada pelo servidor.
      </p>
    </main>
  );
}`,
    counter: `"hydrate";

import { memo, signal } from "@adaptive-js/web";

export default function Counter() {
  const [count, setCount] = signal(0);
  const double = memo(() => count() * 2);

  return (
    <button onClick={() => setCount((value) => value + 1)}>
      Contador: {() => count()} · dobro: {() => double()}
    </button>
  );
}`,
    serverModule: `"server";

const SERVER_ONLY_VALUE = "não vai para o navegador";

export async function getResumo() {
  return {
    framework: "AdaptiveJS",
    contexto: "servidor",
    detalhe: SERVER_ONLY_VALUE,
  };
}`,
    clientCall: `"hydrate";

import { signal } from "@adaptive-js/web";
import { getResumo } ${"from"} "../actions/resumo";

export default function Resumo() {
  const [texto, setTexto] = signal("Carregar resumo");

  async function carregar() {
    const resultado = await getResumo();
    setTexto(\`\${resultado.framework} · \${resultado.contexto}\`);
  }

  return <button onClick={carregar}>{() => texto()}</button>;
}`,
    inputSnippet: `"hydrate";

import { signal } from "@adaptive-js/web";

export function Busca() {
  const [query, setQuery] = signal("");

  return (
    <div>
      <input
        value={() => query()}
        onInput={(event) => setQuery(event.currentTarget.value)}
      />
      <p>Buscando por: {() => query()}</p>
    </div>
  );
}`,
    dynamicPropsSnippet: `const [isDark, setIsDark] = signal(false);
const [ready, setReady] = signal(false);

<button
  aria-label={() => isDark() ? "Ativar tema claro" : "Ativar tema escuro"}
  className={() => isDark() ? "theme dark" : "theme light"}
  disabled={() => !ready()}
  onClick={() => setIsDark((value) => !value)}
>
  {() => isDark() ? "Escuro" : "Claro"}
</button>`,
    componentPropSnippet: `function IconButton(props: {
  ariaLabel: () => string;
  children?: any;
}) {
  return (
    <button aria-label={props.ariaLabel}>
      {props.children}
    </button>
  );
}

const [isDark, setIsDark] = signal(false);

<IconButton ariaLabel={() => isDark() ? "Ativar tema claro" : "Ativar tema escuro"}>
  {() => isDark() ? <SunIcon /> : <MoonIcon />}
</IconButton>`,
    eventsSnippet: `events(() => {
  document.title = \`Contador: \${count()}\`;
});

init(() => {
  console.log("componente apareceu");
  return () => console.log("componente saiu");
});`,
    thunkSnippet: `<p>{() => count()}</p>

{() => count() > 0
  ? <Painel key="visivel" />
  : <p key="vazio">Nada por aqui</p>
}

<ul>
  {() => itens().map((item) => (
    <li key={item.id}>{item.titulo}</li>
  ))}
</ul>`,
    thunkTransformSnippet: `"hydrate";

import { signal } from "@adaptive-js/web";

// @thunk
export function Counter() {
  const [count, setCount] = signal(0);

  return (
    <div>
      <p>Valor: {count()}</p>
      <p data-count={count()}>
        {count() > 0 ? "Positivo" : "Zero"}
      </p>
      <button onClick={() => setCount((value) => value + 1)}>
        Incrementar
      </button>
    </div>
  );
}

export default function Page() {
  return <Counter />;
}`,
    revealSnippet: `"hydrate";

import { Reveal } from "@adaptive-js/components";
import { init, signal } from "@adaptive-js/web";

function Panel() {
  init(() => {
    console.log("Panel montado");
    return () => console.log("Panel removido");
  });

  return <section className="rounded-xl bg-surface p-4">Panel</section>;
}

export default function Example() {
  const [count, setCount] = signal(0);

  return (
    <>
      <Reveal when={() => count() > 0}>
        <Reveal.If>
          <Panel />
        </Reveal.If>
        <Reveal.Else>
          <p>Nenhum item selecionado.</p>
        </Reveal.Else>
      </Reveal>
      <button onClick={() => setCount((value) => value + 1)}>+</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </>
  );
}`,
    fileRoutes: `src/pages/
├── index.tsx          → /
├── sobre.tsx          → /sobre
├── blog.tsx           → /blog
├── blog/
│   └── [slug].tsx     → /blog/:slug
└── 404.tsx            → página não encontrada`,
    routerSnippet: `"hydrate";

import { useRouter } from "@adaptive-js/web";

export default function Navigation() {
  const router = useRouter();

  return (
    <nav>
      <a href="/sobre">Sobre</a>
      <button onClick={() => router.push("/blog/primeiro-post")}>
        Abrir post
      </button>
      <span>{() => router.pathname()}</span>
    </nav>
  );
}`,
    actionConvention: `// src/actions/feed.ts
export async function getFeed(limit = 10) {
  return [
    { id: 1, titulo: "Primeiro post" },
    { id: 2, titulo: "Segundo post" },
  ].slice(0, limit);
}`,
    handlerSignalsSnippet: `"hydrate";

import { createHandler, signal, useHandler } from "@adaptive-js/web";

export default function Page() {
  const [message, setMessage] = signal("Aguardando um evento");
  const [updates, setUpdates] = signal(0);

  createHandler<string>("docs-atualizacao", (nextMessage) => {
    setMessage(nextMessage ?? "Nova atualização");
    setUpdates((value) => value + 1);
  });

  const notify = useHandler<string>("docs-atualizacao");

  return (
    <div>
      <button onClick={() => notify("Interface atualizada")}>
        Atualizar
      </button>
      <p>{() => message()}</p>
      <span>Atualizações: {() => updates()}</span>
    </div>
  );
}`,
    handlerSnippet: `"hydrate";

import { createHandler, signal, useHandler } from "@adaptive-js/web";

export function NotificationPanel() {
  const [message, setMessage] = signal("Aguardando um evento");

  createHandler<string>("notificacao", (nextMessage) => {
    setMessage(nextMessage ?? "Nova notificação");
  });

  return <p>{() => message()}</p>;
}

export function SaveButton() {
  const notify = useHandler<string>("notificacao");

  return (
    <button type="button" onClick={() => notify("Documento salvo")}>
      Salvar
    </button>
  );
}

export default function Page() {
  return (
    <main>
      <h1>Notificações</h1>
      <SaveButton />
      <NotificationPanel />
    </main>
  );
}`,
  },
  en: {
    indexHtml: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="stylesheet" href="/styles.css" />
    <!--hydration-script-->
    <title>My Adaptive app</title>
  </head>
  <body>
    <div id="root"><!--app-html--></div>
  </body>
</html>`,
    installCommands: `# at the monorepo root
npm install
npm run build

# in your application
npm run dev`,
    firstPage: `export default function Page() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-16">
      <h1 className="text-4xl font-bold tracking-tight text-sky-300">
        Hello, AdaptiveJS
      </h1>
      <p className="mt-4 leading-7 text-slate-300">
        This page is already rendered by the server.
      </p>
    </main>
  );
}`,
    counter: `"hydrate";

import { memo, signal } from "@adaptive-js/web";

export default function Counter() {
  const [count, setCount] = signal(0);
  const double = memo(() => count() * 2);

  return (
    <button onClick={() => setCount((value) => value + 1)}>
      Counter: {() => count()} · double: {() => double()}
    </button>
  );
}`,
    serverModule: `"server";

const SERVER_ONLY_VALUE = "never reaches the browser";

export async function getSummary() {
  return {
    framework: "AdaptiveJS",
    context: "server",
    detail: SERVER_ONLY_VALUE,
  };
}`,
    clientCall: `"hydrate";

import { signal } from "@adaptive-js/web";
import { getSummary } ${"from"} "../actions/summary";

export default function Summary() {
  const [text, setText] = signal("Load summary");

  async function load() {
    const result = await getSummary();
    setText(\`\${result.framework} · \${result.context}\`);
  }

  return <button onClick={load}>{() => text()}</button>;
}`,
    eventsSnippet: `events(() => {
  document.title = \`Counter: \${count()}\`;
});

init(() => {
  console.log("component mounted");
  return () => console.log("component unmounted");
});`,
    thunkSnippet: `<p>{() => count()}</p>

{() => count() > 0
  ? <Panel key="visible" />
  : <p key="empty">Nothing here yet</p>
}

<ul>
  {() => items().map((item) => (
    <li key={item.id}>{item.title}</li>
  ))}
</ul>`,
    thunkTransformSnippet: `"hydrate";

import { signal } from "@adaptive-js/web";

// @thunk
export function Counter() {
  const [count, setCount] = signal(0);

  return (
    <div>
      <p>Value: {count()}</p>
      <p data-count={count()}>
        {count() > 0 ? "Positive" : "Zero"}
      </p>
      <button onClick={() => setCount((value) => value + 1)}>
        Increment
      </button>
    </div>
  );
}

export default function Page() {
  return <Counter />;
}`,
    revealSnippet: `"hydrate";

import { Reveal } from "@adaptive-js/components";
import { init, signal } from "@adaptive-js/web";

function Panel() {
  init(() => {
    console.log("Panel mounted");
    return () => console.log("Panel removed");
  });

  return <section className="rounded-xl bg-surface p-4">Panel</section>;
}

export default function Example() {
  const [count, setCount] = signal(0);

  return (
    <>
      <Reveal when={() => count() > 0}>
        <Reveal.If>
          <Panel />
        </Reveal.If>
        <Reveal.Else>
          <p>No item selected.</p>
        </Reveal.Else>
      </Reveal>
      <button onClick={() => setCount((value) => value + 1)}>+</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </>
  );
}`,
    fileRoutes: `src/pages/
├── index.tsx          → /
├── about.tsx          → /about
├── blog.tsx           → /blog
├── blog/
│   └── [slug].tsx     → /blog/:slug
└── 404.tsx            → not found page`,
    routerSnippet: `"hydrate";

import { useRouter } from "@adaptive-js/web";

export default function Navigation() {
  const router = useRouter();

  return (
    <nav>
      <a href="/about">About</a>
      <button onClick={() => router.push("/blog/first-post")}>
        Open post
      </button>
      <span>{() => router.pathname()}</span>
    </nav>
  );
}`,
    actionConvention: `// src/actions/feed.ts
export async function getFeed(limit = 10) {
  return [
    { id: 1, title: "First post" },
    { id: 2, title: "Second post" },
  ].slice(0, limit);
}`,
    handlerSignalsSnippet: `"hydrate";

import { createHandler, signal, useHandler } from "@adaptive-js/web";

export default function Page() {
  const [message, setMessage] = signal("Waiting for an event");
  const [updates, setUpdates] = signal(0);

  createHandler<string>("docs-update", (nextMessage) => {
    setMessage(nextMessage ?? "New update");
    setUpdates((value) => value + 1);
  });

  const notify = useHandler<string>("docs-update");

  return (
    <div>
      <button onClick={() => notify("Interface updated")}>
        Update
      </button>
      <p>{() => message()}</p>
      <span>Updates: {() => updates()}</span>
    </div>
  );
}`,
    handlerSnippet: `"hydrate";

import { createHandler, signal, useHandler } from "@adaptive-js/web";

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
    <button type="button" onClick={() => notify("Document saved")}>
      Save
    </button>
  );
}

export default function Page() {
  return (
    <main>
      <h1>Notifications</h1>
      <SaveButton />
      <NotificationPanel />
    </main>
  );
}`,
  },
};

export function getSnippets(locale: DocsLocale) {
  return { ...snippets, ...localizedSnippets[locale] };
}
