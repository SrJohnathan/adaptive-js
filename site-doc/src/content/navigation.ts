import { docsContent } from "./locales";
import type { DocsLocale } from "./locale";

export type NavItem = {
  title: string;
  path: string;
  description: string;
};

export type NavGroup = {
  label: string;
  items: NavItem[];
};

export type SearchEntry = {
  title: string;
  description: string;
  path: string;
  section: string;
};

export function getNavigation(locale: DocsLocale): NavGroup[] {
  return docsContent[locale].navigation;
}

export function getSearchEntries(locale: DocsLocale): SearchEntry[] {
  return docsContent[locale].search;
}
