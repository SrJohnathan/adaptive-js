import { CodeBlock } from "../components/code-block";
import { Icon } from "../components/icon";
import { SiteShell } from "../components/site-shell";
import { Callout, PageHeader, Pill, Section } from "../components/ui";
import { useDocsContent, useDocsSnippets, withDocsI18n } from "../i18n";

const projectTree = `meu-app/
├── .env
├── .gitignore
├── dependency.ts
├── index.html
├── package.json
├── tsconfig.json
├── public/
│   └── styles.css
└── src/
    ├── components/
    │   └── counter.tsx
    └── pages/
        └── index.tsx`;

function InstallationPage() {
  const snippets = useDocsSnippets();
  const c = useDocsContent().installation;

  return (
    <SiteShell currentPath="/instalacao" toc={c.toc}>
      <PageHeader eyebrow={c.eyebrow} title={c.title} description={c.description} />

      <Section id="projeto" number="01" title={c.project.title} description={c.project.description}>
        <CodeBlock language="bash" title="terminal" code={c.project.commands} />
        <p>{c.project.text}</p>
        <Callout tone="info" title={c.project.extensions.title}>{c.project.extensions.text}</Callout>
        <CodeBlock language="bash" title="terminal" code={c.project.extensions.commands} />
      </Section>

      <Section id="arquivos" number="02" title={c.files.title} description={c.files.description}>
        <CodeBlock language="bash" title="meu-app/" code={projectTree} />
        <p>{c.files.structureText}</p>
        <p>{c.files.dependencyText}</p>
        <p>{c.files.envText}</p>
        <CodeBlock language="html" title="meu-app/index.html" code={snippets.indexHtml} />
        <p>{c.files.shellText}</p>
        <p>{c.files.counterText}</p>
        <CodeBlock title="meu-app/src/components/counter.tsx" code={snippets.counter} />
      </Section>

      <Section id="tailwind" number="03" title={c.tailwind.title} description={c.tailwind.description}>
        <div className="mb-5 flex flex-wrap gap-2"><Pill>Tailwind 4</Pill><Pill tone="gray">@tailwindcss/postcss</Pill><Pill tone="gray">{c.tailwind.automatic}</Pill></div>
        <CodeBlock language="css" title="meu-app/public/styles.css" code={snippets.tailwindCss} />
        <p>{c.tailwind.text}</p>
      </Section>

      <Section id="executar" number="04" title={c.run.title} description={c.run.description}>
        <CodeBlock language="bash" title="meu-app/" code={c.run.commands} />
        <p>{c.run.text}</p>
      </Section>

      <div className="not-prose flex flex-wrap gap-3">
        <a href="/fundamentos" className="inline-flex items-center gap-2 rounded-xl bg-forest px-4 py-3 text-xs font-bold text-lime">{c.run.next} <Icon name="arrow-right" size={14} /></a>
        <a href="/server-actions" className="inline-flex items-center gap-2 rounded-xl border border-outline bg-surface px-4 py-3 text-xs font-bold text-ink">{c.run.action} <Icon name="server" size={14} className="text-leaf" /></a>
      </div>
    </SiteShell>
  );
}

export default withDocsI18n(InstallationPage, {
  page: "installation",
  examples: { filesTree: projectTree },
});
