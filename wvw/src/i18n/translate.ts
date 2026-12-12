/**
 * Pure lookup (no store / React) — used by the hooks in ./index.ts and by tests.
 *
 * Dictionaries are separate chunks: only the active language is downloaded
 * (main.tsx awaits it before the first render, setLang before switching), so
 * English visitors don't pay for ~280 kB of other languages.
 */
import type { Lang } from './lang';

export type Dict = Record<string, string>;
type Other = Exclude<Lang, 'en'>;

const LOADERS: Record<Other, () => Promise<Dict>> = {
  de: () => import('./de').then((m) => m.de),
  fr: () => import('./fr').then((m) => m.fr),
  es: () => import('./es').then((m) => m.es),
  it: () => import('./it').then((m) => m.it),
};

/** Loaded dictionaries (English is the source language: keys = English text). */
const loaded: Partial<Record<Other, Dict>> = {};

/** Make `lang` available to translate(); resolves at once for English or when already loaded. */
export async function loadDict(lang: Lang): Promise<void> {
  if (lang === 'en' || loaded[lang]) return;
  loaded[lang] = await LOADERS[lang]();
}

export type Vars = Record<string, string | number | null | undefined>;

export function translate(lang: Lang, key: string, vars?: Vars): string {
  const s = (lang === 'en' ? undefined : loaded[lang]?.[key]) ?? key;
  return vars ? s.replace(/\{(\w+)\}/g, (m, k: string) => (vars[k] == null ? m : String(vars[k]))) : s;
}
