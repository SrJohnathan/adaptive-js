# @adaptive-js/extension-lucide-animation-icons

Animated Lucide-style icon components for AdaptiveJS.

## Install

```bash
npm install @adaptive-js/extension-lucide-animation-icons
```

## Usage

```tsx
import {
  ActivityIcon,
  BellIcon,
} from "@adaptive-js/extension-lucide-animation-icons";

<ActivityIcon size={20} />
<BellIcon size={24} color="currentColor" animateOnHover />
```

Every icon accepts `size`, `color`, `strokeWidth`, `duration`, `animateOnHover`, `className`, and `iconRef` for imperative `startAnimation()` / `stopAnimation()` control.

## License

MIT
