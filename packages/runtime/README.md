# @adaptive-js/runtime

Server runtime helpers for AdaptiveJS: file-based route matching and server action request handling.

## Install

```bash
npm install @adaptive-js/runtime
```

## Usage

```ts
import {
  createRouter,
  handle_actions_request,
  parseActionCallRequest,
} from "@adaptive-js/runtime";

const response = await createRouter(request.url, routes, {
  isProduction: process.env.NODE_ENV === "production",
});
```

`createRouter` resolves the current URL against the generated route table. `handle_actions_request` and `parseActionCallRequest` implement the server action transport used by `@adaptive-js/ci`.

## License

MIT
