"hydrate";

import { init, signal, useRouter } from "@adaptive-js/web";
import type { NavGroup } from "../content/navigation";
import { Icon, Logo } from "./icon";

function isNavigationItemActive(
  currentPath: string,
  path: string,
  hash: string,
  ready: boolean,
) {
  const [destination, section] = path.split("#");
  return currentPath === destination && (!section || (ready && hash === `#${section}`));
}

export function MobileNav({
  currentPath,
  navigation,
  labels,
}: {
  currentPath: string;
  navigation: NavGroup[];
  labels: {
    open: string;
    close: string;
    navigation: string;
    footer: string;
  };
}) {
  const [open, setOpen] = signal(false);
  const [ready, setReady] = signal(false);
  const router = useRouter();

  init(() => setReady(true));

  function go(path: string, event: any) {
    event.preventDefault();
    setOpen(false);
    const destination = path.split("#")[0];
    if (destination === currentPath) {
      if (path.includes("#")) {
        router.push(path, { scroll: false });
        document.querySelector(path.slice(path.indexOf("#")))?.scrollIntoView();
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }
    router.push(path);
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(!open())}
        className="flex h-9 w-9 items-center justify-center rounded-xl border border-outline bg-surface text-on-surface shadow-elevation-1 lg:hidden"
        aria-label={() => open() ? labels.close : labels.open}
        aria-expanded={() => open()}
      >
        {() => open() ? <Icon name="x" size={18} /> : <Icon name="menu" size={18} />}
      </button>
      {() => open() ? (
        <div className="fixed inset-x-0 top-[65px] z-50 max-h-[calc(100vh-65px)] overflow-y-auto border-b border-outline bg-surface p-5 shadow-elevation-3 lg:hidden">
          <nav aria-label={labels.navigation} className="mx-auto max-w-6xl">
            {navigation.map((group) => (
              <div key={group.label} className="mb-6">
                <p className="mb-2 px-3 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-muted">{group.label}</p>
                {group.items.map((item) => {
                  const active = () => isNavigationItemActive(currentPath, item.path, router.hash(), ready());
                  return (
                    <a
                      key={item.path}
                      href={item.path}
                      onClick={(event) => go(item.path, event)}
                      aria-current={() => active() ? "page" : undefined}
                      className={() => `flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors duration-200 ease-standard ${active() ? "bg-primary text-on-primary shadow-elevation-1" : "text-on-surface hover:bg-surface-container"}`}
                    >
                      {item.title}
                      <Icon name="arrow-right" size={15} />
                    </a>
                  );
                })}
              </div>
            ))}
            <div className="flex items-center justify-between border-t border-outline pt-5">
              <Logo />
              <span className="text-[0.65rem] text-muted">{labels.footer}</span>
            </div>
          </nav>
        </div>
      ) : null}
    </>
  );
}

export function Sidebar({
  currentPath,
  navigation,
  labels,
}: {
  currentPath: string;
  navigation: NavGroup[];
  labels: {
    navigation: string;
    localPackages: string;
    localPackagesDescription: string;
    viewInstallation: string;
  };
}) {
  const [ready, setReady] = signal(false);
  const router = useRouter();

  init(() => setReady(true));

  function go(path: string, event: any) {
    event.preventDefault();
    const destination = path.split("#")[0];
    if (destination === currentPath) {
      if (path.includes("#")) {
        router.push(path, { scroll: false });
        document.querySelector(path.slice(path.indexOf("#")))?.scrollIntoView();
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }
    router.push(path);
  }

  return (
    <nav aria-label={labels.navigation}>
      {navigation.map((group) => (
        <div key={group.label} className="mb-8">
          <p className="mb-2.5 px-3 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-muted">{group.label}</p>
          <div className="space-y-1">
            {group.items.map((item) => {
              const active = () => isNavigationItemActive(currentPath, item.path, router.hash(), ready());
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(event) => go(item.path, event)}
                  aria-current={() => active() ? "page" : undefined}
                  className={() => `group flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-[0.82rem] font-medium transition-colors duration-200 ease-standard ${active() ? "bg-primary text-on-primary shadow-elevation-1" : "text-on-surface-variant hover:bg-surface hover:text-on-surface"}`}
                >
                  <span className={() => active() ? "text-on-primary" : "text-on-surface-variant group-hover:text-lime"}>
                    <Icon name={item.path === "/api" ? "code" : item.path === "/instalacao" ? "terminal" : item.path === "/" ? "book" : "layers"} size={15} />
                  </span>
                  {item.title}
                </a>
              );
            })}
          </div>
        </div>
      ))}
      <div className="rounded-2xl border border-outline bg-surface p-4 shadow-elevation-1">
        <div className="mb-2 flex items-center gap-2 text-xs font-bold text-ink"><Icon name="package" size={15} className="text-leaf" /> {labels.localPackages}</div>
        <p className="text-[0.7rem] leading-5 text-muted">{labels.localPackagesDescription}</p>
        <a href="/instalacao" className="mt-3 inline-flex items-center gap-1 text-[0.7rem] font-bold text-leaf hover:underline">{labels.viewInstallation} <Icon name="arrow-right" size={12} /></a>
      </div>
    </nav>
  );
}
