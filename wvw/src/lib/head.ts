/**
 * Runtime <head> updates (description, canonical, robots) — the build writes
 * the same tags into each route's HTML (scripts/seo-plugin.ts); this keeps
 * them right on client-side navigation, which is what Google renders.
 */
import { useEffect } from 'react';

export function setMeta(name: string, content: string | null): void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (content == null) {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement('meta');
    el.name = name;
    document.head.appendChild(el);
  }
  el.content = content;
}

export function setLink(rel: string, href: string | null): void {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (href == null) {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement('link');
    el.rel = rel;
    document.head.appendChild(el);
  }
  el.href = href;
}

/** A page's own meta description (overrides the route default once its data is loaded). */
export function useMetaDescription(text: string | null | undefined): void {
  useEffect(() => {
    if (text) setMeta('description', text);
  }, [text]);
}
