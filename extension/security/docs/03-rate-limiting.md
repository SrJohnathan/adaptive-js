# 03 — Rate limiting

---

## Defaults

| Ambiente | Global (por IP) | Actions `/_action` (por IP) |
|----------|-----------------|-----------------------------|
| Production | 300 / min | 60 / min |
| Development | 1000 / min | 200 / min |

Janela: fixed window (`windowMs`). O limite global é aplicado a todas as rotas e assets.

### Excluir rotas do limite global

Use `excludePaths` para endpoints de saúde ou assets servidos pela aplicação. Um caminho terminado em `/` exclui toda a subárvore; sem `/`, a exclusão é exata.

```ts
createSecurity({
  rateLimit: {
    excludePaths: ["/_adaptive/", "/health"],
  },
});
```

Não coloque endpoints mutáveis ou de autenticação nessa lista.

---

## API

```ts
// Global
await security.rateLimit(event);
// ou chave custom (ex.: usuário autenticado)
await security.rateLimit(event, { key: `user:${session.userId}` });

// Guard de actions (global pool de actions + pool por action name)
await security.protectAction(event, {
  actionName: "updateProfile",
  moduleId: "user",
});
```

Em excesso → `SecurityError` com `code: "RATE_LIMIT_EXCEEDED"`, status **429**, headers:

- `X-RateLimit-Limit`
- `X-RateLimit-Remaining`
- `X-RateLimit-Reset`
- `Retry-After`

---

## Storage

Default: **in-memory** (adequado para desenvolvimento ou um único processo). Em produção o pacote avisa quando esse storage está ativo: contadores são locais ao processo e reiniciam com ele. Para múltiplas instâncias, configure storage compartilhado.

Produção multi-instância:

```ts
import { createClient } from "redis";

const redis = createClient({ url: process.env.REDIS_URL });
await redis.connect();

export const security = createSecurity({
  rateLimit: {
    global: { max: 500, windowMs: 60_000 },
    actions: { max: 100, windowMs: 60_000 },
    excludePaths: ["/_adaptive/", "/health"],
    storage: {
      async increment(key, windowMs) {
        const pipeline = redis.multi();
        pipeline.incr(key);
        pipeline.pExpire(key, windowMs);
        const results = await pipeline.exec();
        const count = Number(results?.[0]?.[1] ?? 1);
        const ttl = await redis.pTTL(key);
        return { count, resetAt: Date.now() + Math.max(ttl, 0) };
      },
    },
  },
});
```

Qualquer objeto com `increment(key, windowMs) => { count, resetAt }` serve.

---

## IP do cliente e proxy

Por padrão, `extractClientIp` usa o endereço da conexão (`remoteAddress`) ou o endereço confiável fornecido pelo adapter em `event.context.clientAddress`. Headers encaminhados pelo cliente são ignorados.

Se a aplicação estiver atrás de um proxy confiável, configure `trustProxyHeaders: true`. Com essa opção, o pacote usa o primeiro IP de `X-Forwarded-For`, com fallback para `CF-Connecting-IP` e `X-Real-IP`. O proxy precisa remover headers encaminhados enviados pelo cliente e escrever os próprios valores; caso contrário, o IP pode ser falsificado. A opção também habilita `X-Forwarded-Proto` para detectar HTTPS e aplicar HSTS.

```ts
createSecurity({ trustProxyHeaders: true });
```

---

## Relação com rate limit do auth

| Camada | Onde | Chave típica | Objetivo |
|--------|------|--------------|----------|
| Security | todas as rotas / `/_action` | IP | Abuso de superfície |
| Auth | `createSession` | IP + userId | Credential stuffing no login |

Use **os dois**.

---

## Desligar

```ts
createSecurity({ rateLimit: false });
// ou
rateLimit: { global: false, actions: false }
```

Só faça isso se outro sistema (API gateway, Cloudflare) já cobre de forma equivalente.
