import { CodeBlock } from "../components/code-block";
import { Icon } from "../components/icon";
import { LucideIconsShowcase } from "../components/lucide-icons-showcase";
import { SiteShell } from "../components/site-shell";
import { Callout, PageHeader, Section } from "../components/ui";
import { useDocsContent, useDocsI18n, withDocsI18n } from "../i18n";

const localDependency = `{
  "dependencies": {
    "@adaptive-js/extension-lucide-animation-icons": "file:../../extension/lucide-animation-icons"
  }
}`;

const iconExample = `"hydrate";

import { BellIcon } from "@adaptive-js/extension-lucide-animation-icons";

export default function Notifications() {
  return (
    <button type="button" aria-label="Notifications">
      <BellIcon size={24} animateOnHover duration={900} />
    </button>
  );
}`;

const controlledExample = `"hydrate";

import { ref } from "@adaptive-js/web";
import {
  BellIcon,
  type AnimatedLucideIconHandle
} from "@adaptive-js/extension-lucide-animation-icons";

export default function Notifications() {
  const icon = ref<AnimatedLucideIconHandle>(null);

  return (
    <div>
      <BellIcon iconRef={icon} size={32} animateOnHover={false} />
      <button type="button" onClick={() => icon.current?.startAnimation()}>
        Animate
      </button>
      <button type="button" onClick={() => icon.current?.stopAnimation()}>
        Stop
      </button>
    </div>
  );
}`;

function IconsPage() {
  const { t } = useDocsI18n();
  const content = useDocsContent();
  const c = content.iconsPage;

  return (
    <SiteShell currentPath="/icones" toc={c.toc}>
      <PageHeader eyebrow={c.eyebrow} title={c.title} description={c.description} />

      <Callout title={c.calloutTitle} tone="info">{c.calloutText}</Callout>

      <Section id="galeria" number="01" title={c.gallery.title} description={c.gallery.description}>
        <LucideIconsShowcase labels={content.demos.lucide} />
      </Section>

      <Section id="uso" number="02" title={c.usage.title} description={c.usage.description}>
        <CodeBlock language="json" title={t("localDependency")} code={localDependency} />
        <CodeBlock title="notifications.tsx" code={iconExample} />
        <p>{c.usage.text}</p>
        <CodeBlock title="notifications-controlled.tsx" code={controlledExample} />
        <ul className="space-y-2 text-sm leading-7">
          {c.usage.items.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </Section>

      <div className="not-prose flex flex-wrap gap-3">
        <a href="/extensoes#lucide" className="inline-flex items-center gap-2 rounded-xl border border-outline bg-surface px-4 py-3 text-xs font-bold text-ink">{c.packageDocs} <Icon name="arrow-right" size={14} className="text-leaf" /></a>
        <a href="/api" className="inline-flex items-center gap-2 rounded-xl bg-forest px-4 py-3 text-xs font-bold text-lime">{c.api} <Icon name="code" size={14} /></a>
      </div>
    </SiteShell>
  );
}

export default withDocsI18n(IconsPage, {
  page: "iconsPage",
  examples: {
    iconDependency: localDependency,
    iconExample,
    controlledIconExample: controlledExample,
  },
});
