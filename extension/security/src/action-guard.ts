import { SecurityError } from "./errors.js";
import { applyRateLimitHeaders, evaluateRateLimit } from "./rate-limit.js";
import { extractClientIp, getRequestHeader, normalizeSecurityRequest, resolveResponseTarget } from "./request.js";
import type {
  ProtectActionContext,
  RateLimitStorage,
  ResolvedSecurityConfig,
  SecurityEventLike,
  SecurityRequestLike,
} from "./types.js";

/**
 * Guards the `/_action` endpoint with rate limiting.
 *
 * The core framework already validates `Origin` and `Content-Type` as
 * baseline protections (see `server-actions-security.md`). This guard
 * adds the layers that are genuinely optional by nature:
 *   - Rate limiting by IP (global pool)
 *   - Rate limiting by IP + action name (action-specific pool)
 *
 * Throws `SecurityError` with status 429 when a limit is exceeded.
 */
export async function protectAction(
  request: SecurityRequestLike | SecurityEventLike,
  config: ResolvedSecurityConfig,
  storage: RateLimitStorage,
  context: ProtectActionContext = {},
): Promise<void> {
  const normalized = normalizeSecurityRequest(request as SecurityEventLike);
  const ip = extractClientIp(request as SecurityEventLike, config.trustProxyHeaders);

  const origin = getRequestHeader(normalized.headers, "origin");
  const secFetchSite = getRequestHeader(normalized.headers, "sec-fetch-site")?.toLowerCase();
  if (secFetchSite === "cross-site") {
    throw new SecurityError("ACTION_GUARD_REJECTED", "Cross-site actions are prohibited.", 403);
  }

  if (origin && config.allowedOrigins?.length && secFetchSite !== "same-origin") {
    let normalizedOrigin: string | null = null;
    try {
      normalizedOrigin = new URL(origin).origin;
    } catch {
      // Invalid Origin values are rejected below.
    }
    const host = getRequestHeader(normalized.headers, "x-forwarded-host") ??
      getRequestHeader(normalized.headers, "host");
    const hostOriginAllowed = Boolean(
      normalizedOrigin &&
      host &&
      (normalizedOrigin === "http://" + host.split(",")[0].trim() ||
        normalizedOrigin === "https://" + host.split(",")[0].trim()),
    );
    if (
      !normalizedOrigin ||
      (!hostOriginAllowed && !config.allowedOrigins.includes(normalizedOrigin))
    ) {
      throw new SecurityError(
        "ACTION_GUARD_REJECTED",
        config.isProduction
          ? "The request origin is not allowed."
          : "The request origin " + origin + " is not allowed.",
        403,
      );
    }
  }

  if (!config.rateLimit) return;

  // Resolve response target for rate-limit headers (best-effort).
  const setter = resolveResponseTarget(request as SecurityEventLike);
  const applyHeaders = setter
    ? (result: Parameters<typeof applyRateLimitHeaders>[1]) =>
        applyRateLimitHeaders(setter.setHeader, result)
    : () => {};

  // ── Global rate limit ────────────────────────────────────────────────────
  const globalRule = config.rateLimit.actions;
  if (globalRule !== false) {
    const globalKey = `action:global:${ip}`;
    const globalResult = await evaluateRateLimit(globalKey, globalRule, storage);
    applyHeaders(globalResult);

    if (!globalResult.allowed) {
      throw new SecurityError(
        "RATE_LIMIT_EXCEEDED",
        config.isProduction
          ? "Too many requests."
          : `Rate limit exceeded for global action pool (IP: ${ip}).`,
        429,
      );
    }
  }

  // ── Per-action rate limit ────────────────────────────────────────────────
  const actionName = context.actionName;
  const moduleId = context.moduleId;
  const perActionRule = config.actions.rateLimit ?? config.rateLimit.actions;
  if (actionName && perActionRule !== false) {
    const actionKey = `action:${moduleId ?? "default"}:${actionName}:${ip}`;
    const actionResult = await evaluateRateLimit(actionKey, perActionRule, storage);
    applyHeaders(actionResult);

    if (!actionResult.allowed) {
      throw new SecurityError(
        "RATE_LIMIT_EXCEEDED",
        config.isProduction
          ? "Too many requests."
          : `Rate limit exceeded for action "${actionName}" (IP: ${ip}).`,
        429,
      );
    }
  }

  // ── URL in normalized form for unused-import hygiene ────────────────────
  void normalized.url;
}
