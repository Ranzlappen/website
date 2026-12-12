/**
 * Build step for search engines + link previews (see src/lib/seo.ts).
 *
 * After `vite build` it rewrites dist/ so every public route is a real file:
 *   index.html, calendar.html, matchups.html, guilds/index.html, about.html, …
 * GitHub Pages serves `/calendar` from `calendar.html` with HTTP 200 — before,
 * every deep link went through the SPA `404.html` fallback (HTTP 404, so search
 * engines dropped them). Each file carries its own title, description,
 * canonical URL (always the hub's domain), Open Graph tags and a small static
 * body for crawlers without JavaScript.
 *
 * Domain-root builds only (base "/", i.e. wvwhub.de — not the ranzlappen.com/wvw/
 * copy, which defers to it via canonical): robots.txt, sitemap.xml,
 * pre-rendered pages for engaged + most active guilds, and `events/<id>.html`
 * for every public scheduled raid (link previews of address-bar URLs; noindex),
 * read from the public Firestore docs at build time (the nightly rebuild keeps
 * them fresh; the app's Share button covers raids posted in between).
 * Network trouble never fails the build — guild pages are just skipped.
 * WVW_SEO_FETCH=0 skips the fetch, WVW_SITE_URL overrides the canonical origin.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import type { Plugin, ResolvedConfig } from 'vite';
import { ROUTES, SITE_URL, routeFile } from '../src/lib/seo.ts';
import {
  decodeFields,
  guildMeta,
  pickGuilds,
  raidMeta,
  renderPage,
  robotsTxt,
  routeMeta,
  routeSitemapEntries,
  sitemapXml,
  type PageMeta,
} from '../src/lib/seoBuild.ts';
import type { GuildIndexRow, GuildProfile, PublicEvent } from '../src/shared/types';

const PROJECT = 'proven-concept-436717-q3';
const DOCS = `projects/${PROJECT}/databases/(default)/documents`;
const FS = `https://firestore.googleapis.com/v1/${DOCS}`;
const TIMEOUT_MS = 30_000;

async function fetchJson(url: string, init?: RequestInit): Promise<unknown> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, { ...init, signal: ctrl.signal });
    if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${url.split('?')[0]}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

async function publicDoc(path: string): Promise<Record<string, unknown> | null> {
  const d = (await fetchJson(`${FS}/${path}`)) as { fields?: Record<string, Record<string, unknown>> };
  return d.fields ? decodeFields(d.fields) : null;
}

/** Guild pages from the public directory docs (+ the profiles of leader-verified guilds). */
async function guildPages(): Promise<PageMeta[]> {
  const [config, eu, na] = await Promise.all([
    publicDoc('wvwPublic/config').catch(() => null),
    publicDoc('wvwPublic/guildIndex_eu'),
    publicDoc('wvwPublic/guildIndex_na'),
  ]);
  const teamNames = ((config?.teamNames as Record<string, string> | undefined) ?? {}) as Record<string, string>;
  const picks: Array<[GuildIndexRow, 'eu' | 'na']> = [
    ...pickGuilds((eu?.guilds ?? []) as GuildIndexRow[]).map((g) => [g, 'eu'] as [GuildIndexRow, 'eu']),
    ...pickGuilds((na?.guilds ?? []) as GuildIndexRow[]).map((g) => [g, 'na'] as [GuildIndexRow, 'na']),
  ];
  const profiles = new Map<string, GuildProfile>();
  const withProfile = picks.filter(([g]) => g.claimed || g.recruiting).map(([g]) => g.id);
  for (let i = 0; i < withProfile.length; i += 100) {
    const res = (await fetchJson(`${FS}:batchGet`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        documents: withProfile.slice(i, i + 100).map((id) => `${DOCS}/wvwGuildDir/${id}`),
        mask: { fieldPaths: ['profile', 'suspended'] },
      }),
    })) as Array<{ found?: { name: string; fields?: Record<string, Record<string, unknown>> } }>;
    for (const r of res) {
      if (!r.found) continue;
      const d = decodeFields(r.found.fields);
      if (d.profile && !d.suspended) profiles.set(r.found.name.split('/').pop()!, d.profile as GuildProfile);
    }
  }
  return picks.map(([g, region]) => guildMeta(g, region, profiles.get(g.id) ?? null, teamNames));
}

/** Pages for public, scheduled raids (team-only raids are never in the public index). */
async function raidPages(): Promise<PageMeta[]> {
  const [config, eu, na] = await Promise.all([
    publicDoc('wvwPublic/config').catch(() => null),
    publicDoc('wvwPublic/events_eu'),
    publicDoc('wvwPublic/events_na'),
  ]);
  const teamNames = ((config?.teamNames as Record<string, string> | undefined) ?? {}) as Record<string, string>;
  const now = Date.now();
  return [...((eu?.events ?? []) as PublicEvent[]), ...((na?.events ?? []) as PublicEvent[])]
    .map((e) => (e?.id && /^[A-Za-z0-9-]{6,64}$/.test(e.id) ? raidMeta(e, now, teamNames) : null))
    .filter((m): m is PageMeta => !!m);
}

export function seoPlugin(): Plugin {
  let config: ResolvedConfig;
  return {
    name: 'wvw-seo',
    apply: 'build',
    configResolved(c) {
      config = c;
    },
    writeBundle: {
      sequential: true,
      order: 'post',
      async handler() {
        const out = resolve(config.root, config.build.outDir);
        const site = process.env.WVW_SITE_URL || SITE_URL;
        const o = { base: config.base, site };
        const template = await readFile(join(out, 'index.html'), 'utf8');
        const write = async (file: string, body: string) => {
          await mkdir(dirname(join(out, file)), { recursive: true });
          await writeFile(join(out, file), body);
        };

        for (const r of ROUTES) await write(routeFile(r.path), renderPage(template, routeMeta(r), o));
        // Raids, runs and unknown paths: the SPA fallback boots the app; never indexed.
        await write(
          '404.html',
          renderPage(template, { path: '', title: 'WvW Hub', description: ROUTES[0].description, index: false, h1: 'WvW Hub' }, o),
        );

        if (config.base !== '/') {
          config.logger.info(`[seo] ${ROUTES.length} route pages (base ${config.base}; canonical → ${site})`);
          return;
        }
        let guilds: PageMeta[] = [];
        if (process.env.WVW_SEO_FETCH !== '0') {
          try {
            guilds = await guildPages();
          } catch (e) {
            config.logger.warn(`[seo] guild pages skipped: ${String(e)}`);
          }
        }
        for (const g of guilds) await write(routeFile(g.path), renderPage(template, g, o));
        let raids: PageMeta[] = [];
        if (process.env.WVW_SEO_FETCH !== '0') {
          try {
            raids = await raidPages();
          } catch (e) {
            config.logger.warn(`[seo] raid pages skipped: ${String(e)}`);
          }
        }
        for (const r of raids) await write(routeFile(r.path), renderPage(template, r, o));
        const today = new Date().toISOString().slice(0, 10);
        await write('sitemap.xml', sitemapXml([...routeSitemapEntries(today), ...guilds.map((g) => ({ path: g.path }))], site));
        await write('robots.txt', robotsTxt(site));
        config.logger.info(`[seo] ${ROUTES.length} route pages, ${guilds.length} guild pages, ${raids.length} raid pages, sitemap.xml + robots.txt`);
      },
    },
  };
}
