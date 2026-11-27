/*
 * Copyright (c) 2026 Antonio Johnathan
 * Licensed under the MIT License.
 *
 * Handler agnóstico de plataforma. Não importa módulos virtuais:
 * quem injeta a config é `nitro-entry.ts` (deploy) ou `vinxi-entry.ts` (dev).
 */
import { eventHandler, readBody, sendRedirect, setResponseHeader, setResponseStatus, type H3Event } from "h3";
import { createHooks } from "hookable";
import { createRouter, handle_actions_request } from "@adaptive-js/runtime";
import type { RuntimeConfig, RuntimeHooks, RuntimePlugin } from "../types.js";
import {
  FALLBACK_TEMPLATE,
  applyAssetVersion,
  injectIntoTemplate,
  parseUrl,
  renderMetadataTags,
  serializeForScript,
} from "./html.js";

export interface AdaptiveHandlerOptions {
  config: RuntimeConfig;
  plugins?: RuntimePlugin[];
}

interface RuntimeState {
  appRoot: string;
  serverBuildDir: string;
  clientBuildDir: string;
  template: string;
  buildId: string | null;
  serveStatic?: (event: H3Event, pathname: string, search: string) => Promise<unknown>;
}

export function createAdaptiveHandler({ config, plugins = [] }: AdaptiveHandlerOptions) {
  const hooks = createHooks<RuntimeHooks>();
  let state: Promise<RuntimeState> | undefined;

  const init = () =>
    (state ??= (async () => {
      for (const plugin of plugins) await plugin(hooks);

      if (!config.fs) {
        // Edge/workers: sem disco. Assets estáticos ficam por conta da plataforma.
        return {
          appRoot: "", serverBuildDir: "", clientBuildDir: "",
          template: config.template ?? FALLBACK_TEMPLATE, buildId: config.buildId,
        };
      }

      const fsa = await import("./fs-assets.js");
      const root = fsa.resolveRuntimeRoot();
      const clientBuildDir = fsa.joinPath(root, "client");
      return {
        appRoot: process.env.ADAPTIVE_APP_ROOT || root,
        serverBuildDir: fsa.joinPath(root, "server"),
        clientBuildDir,
        template:
          config.template ??
          (await fsa.readTextIfExists(fsa.joinPath(clientBuildDir, "index.html"))) ??
          FALLBACK_TEMPLATE,
        buildId: config.buildId ?? readBuildId(await fsa.readTextIfExists(fsa.joinPath(clientBuildDir, "build-meta.json"))),
        serveStatic: (event, pathname, search) =>
          fsa.tryServeStatic(event, pathname, search, clientBuildDir, config.assetBase),
      };
    })());

  return eventHandler(async (event) => {
    const rt = await init();
    const url = event.path || "/";
    const { pathname } = parseUrl(url);

    await hooks.callHook("request", { event, pathname });

    if (rt.serveStatic) {
      const file = await rt.serveStatic(event, pathname, new URL(url, "http://x").search);
      if (file) return file;
    }

    if (event.method === "POST" && pathname === config.actionPath) {
      return handleAction(event, rt);
    }
    return handleSsr(event, url, rt);
  });

  async function handleAction(event: H3Event, rt: RuntimeState) {
    const body: any = await readBody(event);
    await hooks.callHook("action:before", { event, body });

    const result = await handle_actions_request({
      moduleId: body?.module ?? "actions/index",
      actionName: String(body?.action ?? ""),
      args: Array.isArray(body?.args) ? body.args : body?.input !== undefined ? [body.input] : [],
      isProduction: true,
      sourceDir: rt.appRoot,
      serverBuildDir: rt.serverBuildDir,
      allowedOrigins: (process.env.ADAPTIVE_ACTION_ALLOWED_ORIGINS ?? "")
        .split(",")
        .map((origin) => origin.trim())
        .filter(Boolean),
      request: {
        method: event.method,
        headers: event.headers,
        url: event.path,
      },
      context: { event, appDir: rt.appRoot, serverBuildDir: rt.serverBuildDir, clientBuildDir: rt.clientBuildDir },
    });

    await hooks.callHook("action:after", { event, result });
    setResponseStatus(event, result.status);
    return result.body;
  }

  async function handleSsr(event: H3Event, url: string, rt: RuntimeState) {
    const host = event.headers.get("host") ?? "localhost";
    const protocol = event.headers.get("x-forwarded-proto")?.split(",")[0] ?? "http";
    const result = await createRouter(url, [], {
      isProduction: true,
      sourceDir: rt.appRoot,
      serverBuildDir: rt.serverBuildDir,
      clientBuildDir: rt.clientBuildDir,
      request: {
        headers: event.headers,
        url: `${protocol}://${host}${url}`,
      },
    });

    if (result instanceof Response) return result;

    if (result?.__type === "redirect") {
      return sendRedirect(event, result.location, result.status ?? 302);
    }

    const uri = parseUrl(url);
    const head = { event, metadata: result.metadata ?? null, tags: [renderMetadataTags(result.metadata ?? null)] };
    await hooks.callHook("ssr:head", head);

    const hydrationScript =
      `<script>` +
      `window.__ROUTE__=${serializeForScript(uri.pathname)};` +
      `window.__PARAMS__=${serializeForScript(result.params ?? {})};` +
      `window.__QUERYS__=${serializeForScript(result.query ?? uri.query)};` +
      `</script>`;

    const ctx = {
      event,
      url,
      html: applyAssetVersion(
        injectIntoTemplate({
          template: rt.template,
          html: result.html,
          hydrationScript,
          clientEntries: result.clientEntries ?? [],
          clientStyles: result.clientStyles ?? [],
          headHtml: head.tags.join(""),
        }),
        rt.buildId,
      ),
    };
    await hooks.callHook("ssr:html", ctx);

    setResponseHeader(event, "content-type", "text/html; charset=utf-8");
    setResponseHeader(event, "cache-control", "no-store, no-cache, must-revalidate, max-age=0");
    return ctx.html;
  }
}

function readBuildId(raw: string | null): string | null {
  if (!raw) return null;
  try {
    return JSON.parse(raw).buildId ?? null;
  } catch {
    return null;
  }
}
