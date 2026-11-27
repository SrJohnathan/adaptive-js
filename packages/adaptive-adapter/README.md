# @adaptive-js/adapter

Adapters de deploy do AdaptiveJS: transforma `dist/client` + `dist/server` em um output pronto para
Node, Bun, Deno, Vercel, Netlify, Cloudflare, AWS Lambda e Azure — com **presets** e **plugins**.

## Uso

```ts
import { buildAdaptive, previewAdaptive, vercel } from "@adaptive-js/adapter";

await buildAdaptive({ preset: "netlify" });          // por nome
await buildAdaptive({ preset: vercel });             // ou objeto
await buildAdaptive();                               // detecta VERCEL / NETLIFY / CF_PAGES / AWS_LAMBDA…
                                                     // (ou ADAPTIVE_PRESET=bun)
const server = await previewAdaptive({ port: 3000 }); // sobe o output node-server num processo filho
await server.close();
```

## Presets

| nome | fs em runtime | saída padrão |
|---|---|---|
| `node-server`, `node-cluster`, `bun`, `deno-server` | sim | `.adaptivejs/output/<nome>` |
| `vercel`, `vercel-edge` | sim / não | `.vercel/output` (obrigatório) |
| `netlify`, `netlify-edge` | sim / não | `.adaptivejs/output/<nome>` |
| `cloudflare-pages`, `cloudflare-module` | não | `.adaptivejs/output/<nome>` |
| `aws-lambda`, `azure-functions` | sim | `.adaptivejs/output/<nome>` |

Preset próprio:

```ts
import { definePreset, registerPreset } from "@adaptive-js/adapter";

registerPreset(definePreset({
  name: "render",
  nitroPreset: "render-com",
  capabilities: { fs: true, runtime: "node" },
  deployHint: "Aponte o Start Command para node .output/server/index.mjs",
}));
```

## Plugins de build

Hooks: `build:before`, `nitro:config`, `nitro:init`, `runtime:copied`, `build:done`, `build:error`.

```ts
import { defineAdaptivePlugin } from "@adaptive-js/adapter";

export const sizeReport = defineAdaptivePlugin({
  name: "size-report",
  enforce: "post",
  "nitro:config"(config) {
    config.minify = true;
  },
  async "build:done"(result, ctx) {
    ctx.logger.info(`server em ${result.serverDir}`);
  },
});

await buildAdaptive({ preset: "vercel", plugins: [sizeReport] });
```

Um plugin também pode trazer `virtual` (módulos virtuais Nitro), `nitroPlugins` e `runtimePlugins`.

## Plugins de runtime (rodam a cada requisição)

Hooks: `request`, `ssr:head`, `ssr:html`, `action:before`, `action:after`.

```ts
// plugins/security.ts
import { defineRuntimePlugin } from "@adaptive-js/adapter";
import { setResponseHeader } from "h3";

export default defineRuntimePlugin((hooks) => {
  hooks.hook("request", ({ event }) => {
    setResponseHeader(event, "x-frame-options", "DENY");
  });
  hooks.hook("ssr:head", ({ tags }) => {
    tags.push(`<meta name="generator" content="AdaptiveJS" />`);
  });
});
```

```ts
await buildAdaptive({ runtimePlugins: ["./plugins/security.ts"] });
```

## Arquitetura

```
src/
  build.ts            pipeline: snapshot do runtime → config Nitro → build → copia runtime no serverDir real
  preview.ts          roda o output node-server em processo filho
  vinxi.ts            createVinxiApp (vinxi é peer opcional)
  plugins.ts          hooks + ordenação (pre/normal/post)
  presets/index.ts    presets + registro + detecção
  runtime/
    handler.ts        createAdaptiveHandler(): agnóstico de plataforma, com hooks
    nitro-entry.ts    liga o handler aos módulos virtuais (#adaptive/config, #adaptive/runtime-plugins)
    vinxi-entry.ts    idem para o Vinxi, sem virtuais
    fs-assets.ts      tudo que usa fs (só carregado quando o preset tem filesystem)
    html.ts           template, metadata, escape
```

## Correções em relação à versão anterior

- **XSS**: `window.__QUERYS__`/`__PARAMS__` usavam `JSON.stringify` cru dentro de `<script>`; uma query com `</script>` injetava HTML. Agora usa `serializeForScript`.
- `String.replace` com string: padrões como `$&` ou `$'` no HTML renderizado eram interpretados. Agora usa função.
- **Path traversal** no preview (`decodeURIComponent` + `path.join` sem checar contenção) e no handler estático.
- `event.res.status = ...` não define o status no h3 v1; trocado por `setResponseStatus`.
- Assets com `?v=buildId` agora têm `immutable`; antes tudo era `no-store`.
- `index.html` e `build-meta.json` não são mais servidos publicamente.
- O runtime era copiado para `outputDir/server`, que só coincide com o server real no preset Node; agora usa `nitro.options.output.serverDir`.
- `nitro.close()` agora é chamado; `export { StaticOptions }` (tipo) virou `export type`.
- Template e `buildId` são embutidos no bundle em vez de lidos do disco a cada request.
