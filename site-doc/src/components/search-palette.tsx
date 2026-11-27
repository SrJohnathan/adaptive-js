"hydrate";

import { init, ref, signal, useRouter } from "@adaptive-js/web";
import type { SearchEntry } from "../content/navigation";
import { Icon } from "./icon";

function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

export function SearchPalette({
  entries,
  labels,
}: {
  entries: SearchEntry[];
  labels: {
    search: string;
    placeholder: string;
    term: string;
    close: string;
    noResults: string;
    noResultsHint: string;
    footer: string;
    esc: string;
  };
}) {
  const [open, setOpen] = signal(false);
  const [query, setQuery] = signal("");
  const input = ref<HTMLInputElement>();
  const router = useRouter();

  const results = () => {
    const term = normalize(query().trim());
    if (!term) return entries.slice(0, 7);
    return entries
      .filter((entry) => normalize(`${entry.title} ${entry.description} ${entry.section}`).includes(term))
      .slice(0, 8);
  };

  init(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(true);
        window.requestAnimationFrame(() => input.current?.focus());
      }
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  function showSearch() {
    setOpen(true);
    window.requestAnimationFrame(() => input.current?.focus());
  }

  function go(path: string, event: any) {
    event.preventDefault();
    setOpen(false);
    setQuery("");
    router.push(path);
  }

  return (
    <>
      <button
        type="button"
        onClick={showSearch}
        className="group flex h-9 w-full items-center gap-2 rounded-xl border border-outline bg-surface px-3 text-left text-xs text-on-surface-variant shadow-elevation-1 transition duration-200 ease-standard hover:border-outline-strong hover:text-on-surface hover:shadow-elevation-2 sm:w-56"
        aria-label={labels.search}
      >
        <Icon name="search" size={15} className="shrink-0 text-on-surface-variant group-hover:text-lime" />
        <span className="flex-1 truncate">{labels.search}</span>
        <kbd className="hidden rounded border border-outline bg-surface-low px-1.5 py-0.5 font-mono text-[0.6rem] text-on-surface-variant sm:block">Ctrl K</kbd>
      </button>

      {() => open() ? (
        <div className="fixed inset-0 z-[80] flex items-start justify-center bg-black/70 px-4 pt-[12vh] backdrop-blur-sm" onClick={(event: any) => { if (event.target === event.currentTarget) setOpen(false); }}>
          <div className="w-full max-w-xl overflow-hidden rounded-2xl border border-outline bg-surface shadow-elevation-4" role="dialog" aria-modal="true" aria-label={labels.search}>
            <div className="flex items-center gap-3 border-b border-outline px-5 py-4">
              <Icon name="search" size={19} className="text-leaf" />
              <input
                ref={input}
                type="search"
                value=""
                placeholder={labels.placeholder}
                onInput={(event) => setQuery(event.currentTarget.value)}
                className="min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-muted"
                aria-label={labels.term}
              />
              <button type="button" onClick={() => setOpen(false)} className="rounded-md p-1 text-muted hover:bg-mist hover:text-ink" aria-label={labels.close}>
                <Icon name="x" size={17} />
              </button>
            </div>
            <div className="max-h-[55vh] overflow-y-auto p-2">
              {() => results().length ? results().map((entry) => (
                <a
                  key={entry.path}
                  href={entry.path}
                  onClick={(event) => go(entry.path, event)}
                  className="group flex items-center gap-3 rounded-xl px-3 py-3 transition-colors duration-200 ease-standard hover:bg-surface-container"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-surface-container text-lime">
                    <Icon name="book" size={15} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-ink">{entry.title}</span>
                    <span className="block truncate text-xs text-muted">{entry.description}</span>
                  </span>
                  <span className="text-[0.62rem] font-semibold uppercase tracking-wider text-muted">{entry.section}</span>
                </a>
              )) : (
                <div className="px-4 py-10 text-center">
                  <p className="text-sm font-semibold text-ink">{labels.noResults}</p>
                  <p className="mt-1 text-xs text-muted">{labels.noResultsHint}</p>
                </div>
              )}
            </div>
            <div className="flex items-center justify-between border-t border-outline bg-surface-low px-5 py-2.5 text-[0.65rem] text-on-surface-variant">
              <span>{labels.footer}</span>
              <span><kbd>Esc</kbd> {labels.esc}</span>
            </div>
          </div>
        </div>
      ) : <></>}
    </>
  );
}
