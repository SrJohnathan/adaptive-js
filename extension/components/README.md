# @adaptive-js/components

High-performance UI primitives for AdaptiveJS.

## Install

```bash
npm install @adaptive-js/components
```

## Usage

```tsx
import {
  Else,
  If,
  RecyclerView,
  Reveal,
  SkeletonLoader,
} from "@adaptive-js/components";

<RecyclerView
  items={rows}
  itemHeight={48}
  getItemKey={(row) => row.id}
  item={(row) => <div>{row.title}</div>}
/>;

<Reveal when={() => ready()}>
  <If><Content /></If>
  <Else><SkeletonLoader variant="card" /></Else>
</Reveal>;
```

## Exports

- `RecyclerView` — virtualized list with recycling and edge callbacks.
- `SkeletonLoader` — text, circular, rectangular, rounded, and card placeholders.
- `Reveal`, `If`, `Else` — conditional rendering without remounting branches.
- `ImageLoadingChunkProgress` — progressive image loading with chunk progress.

## License

MIT
