/**
 * Pure helpers for the build-time SEO step (`scripts/seo-plugin.ts`): HTML
 * head/body rewriting, robots.txt, sitemap.xml, Firestore REST decoding and
 * the guild pages. No Node or browser APIs here so the tests can cover it.
 */
import { LANGUAGES, PLAYSTYLES, labelOf } from '../shared/constants.ts';
import { teamName } from '../shared/teams.ts';
import type { GuildIndexRow, GuildProfile } from '../shared/types';
import { HOME_TITLE, OG_IMAGE, ROUTES, SITE_NAME, TITLE_SUFFIX, canonicalUrl, guildPath, type RouteSeo } from './seo.ts';

export const SEO_START = '<!-- seo:start -->';
export const SEO_END = '<!-- seo:end -->';

export function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

/** Trim to ≤ max characters (meta descriptions): at a sentence end when one is close, else on a word boundary. */
export function clip(s: string, max = 158): string {
  const one = s.replace(/\s+/g, ' ').trim();
  if (one.length <= max) return one;
  const head = one.slice(0, max);
  const sentence = head.lastIndexOf('. ');
  if (sentence >= max * 0.6) return head.slice(0, sentence + 1);
  const word = head.slice(0, max - 1).lastIndexOf(' ');
  return `${head.slice(0, word > 0 ? word : max - 1).replace(/[\s,.;:—-]+$/, '')}…`;
}

export interface PageMeta {
  /** App path; '' = no canonical URL (the 404 fallback page). */
  path: string;
  title: string;
  description: string;
  index: boolean;
  h1?: string;
  intro?: string[];
  /** Extra static body HTML (already escaped). */
  bodyHtml?: string;
  jsonLd?: object | null;
}

export interface SiteOptions {
  /** Vite base ("/" or "/wvw/") — for asset and internal links. */
  base: string;
  /** Canonical origin, e.g. https://wvwhub.de */
  site: string;
}

/** Everything between the seo markers in index.html. */
export function headTags(m: PageMeta, o: SiteOptions): string {
  const url = m.path ? canonicalUrl(m.path, o.site) : '';
  const image = canonicalUrl(`/${OG_IMAGE}`, o.site);
  const lines = [
    `<title>${escapeHtml(m.title)}</title>`,
    `<meta name="description" content="${escapeHtml(m.description)}" />`,
    url ? `<link rel="canonical" href="${escapeHtml(url)}" />` : '',
    m.index ? '' : '<meta name="robots" content="noindex, follow" />',
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    '<meta property="og:type" content="website" />',
    `<meta property="og:title" content="${escapeHtml(m.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(m.description)}" />`,
    url ? `<meta property="og:url" content="${escapeHtml(url)}" />` : '',
    `<meta property="og:image" content="${escapeHtml(image)}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    `<meta property="og:image:alt" content="${SITE_NAME} — Guild Wars 2 WvW raid calendar" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    m.jsonLd ? `<script type="application/ld+json">${JSON.stringify(m.jsonLd).replace(/</g, '\\u003c')}</script>` : '',
  ];
  return lines.filter(Boolean).join('\n    ');
}

/** Internal link relative to the deploy base ("calendar" → "/wvw/calendar"). */
const href = (o: SiteOptions, path: string) => o.base.replace(/\/$/, '') + (path === '/' ? '/' : path);

/**
 * Static body inside #root: crawlers without JavaScript (and link previews)
 * get real text and links; with JavaScript it is hidden and React replaces it.
 */
export function shellHtml(m: PageMeta, o: SiteOptions): string {
  const nav = [
    ['/', 'WvW Hub'],
    ['/calendar', 'Raid calendar'],
    ['/matchups', 'Matchups'],
    ['/guilds/', 'Guild directory'],
    ['/about', 'How it works'],
  ];
  const foot = [
    ['/rules', 'Community rules'],
    ['/privacy', 'Privacy'],
    ['/legal', 'Legal notice'],
  ];
  const links = (list: string[][]) => list.map(([p, l]) => `<a href="${escapeHtml(href(o, p))}">${escapeHtml(l)}</a>`).join(' ');
  return [
    '<div class="seo-shell">',
    `<nav>${links(nav)}</nav>`,
    `<h1>${escapeHtml(m.h1 ?? m.title.replace(TITLE_SUFFIX, ''))}</h1>`,
    ...(m.intro ?? []).map((p) => `<p>${escapeHtml(p)}</p>`),
    m.bodyHtml ?? '',
    '<noscript><p>WvW Hub is an interactive app — enable JavaScript to see raids, matchups and guilds live.</p></noscript>',
    `<footer>${links(foot)}</footer>`,
    '</div>',
  ]
    .filter(Boolean)
    .join('\n');
}

/** index.html (built) → the page for one route. */
export function renderPage(template: string, m: PageMeta, o: SiteOptions): string {
  const a = template.indexOf(SEO_START);
  const b = template.indexOf(SEO_END);
  if (a < 0 || b < a) throw new Error('index.html is missing the <!-- seo:start --> / <!-- seo:end --> markers');
  const withHead = template.slice(0, a + SEO_START.length) + '\n    ' + headTags(m, o) + '\n    ' + template.slice(b);
  const root = '<div id="root"></div>';
  if (!withHead.includes(root)) throw new Error('index.html has no empty <div id="root"></div>');
  return withHead.replace(root, `<div id="root">${shellHtml(m, o)}</div>`);
}

export function routeMeta(r: RouteSeo): PageMeta {
  return {
    path: r.path,
    title: r.title,
    description: r.description,
    index: r.index,
    h1: r.h1,
    intro: r.intro,
    jsonLd:
      r.path === '/'
        ? {
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: SITE_NAME,
            alternateName: HOME_TITLE,
            url: canonicalUrl('/'),
            description: r.description,
            inLanguage: ['en', 'de', 'fr', 'es', 'it'],
          }
        : null,
  };
}

export function robotsTxt(site: string): string {
  return ['User-agent: *', 'Allow: /', '', `Sitemap: ${canonicalUrl('/sitemap.xml', site)}`, ''].join('\n');
}

export interface SitemapEntry {
  path: string;
  lastmod?: string;
}

export function sitemapXml(entries: SitemapEntry[], site: string): string {
  const urls = entries.map(
    (e) =>
      `  <url><loc>${escapeHtml(canonicalUrl(e.path, site))}</loc>${e.lastmod ? `<lastmod>${e.lastmod}</lastmod>` : ''}</url>`,
  );
  return ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...urls, '</urlset>', ''].join(
    '\n',
  );
}

/** Indexable static routes for the sitemap; live pages get today's date. */
export function routeSitemapEntries(today: string): SitemapEntry[] {
  return ROUTES.filter((r) => r.index).map((r) => ({ path: r.path, lastmod: r.live ? today : undefined }));
}

// ── Firestore REST (public docs) ──────────────────────────────────────────

type FsValue = Record<string, unknown>;

/** Firestore REST typed value → plain JS. */
export function decodeValue(v: FsValue | undefined): unknown {
  if (!v) return null;
  if ('stringValue' in v) return v.stringValue;
  if ('integerValue' in v) return Number(v.integerValue);
  if ('doubleValue' in v) return Number(v.doubleValue);
  if ('booleanValue' in v) return v.booleanValue;
  if ('nullValue' in v) return null;
  if ('timestampValue' in v) return Date.parse(String(v.timestampValue));
  if ('arrayValue' in v) return (((v.arrayValue as { values?: FsValue[] }).values ?? []) as FsValue[]).map(decodeValue);
  if ('mapValue' in v) return decodeFields((v.mapValue as { fields?: Record<string, FsValue> }).fields);
  return null;
}

export function decodeFields(fields: Record<string, FsValue> | undefined): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(fields ?? {})) out[k] = decodeValue(v);
  return out;
}

// ── Guild pages ──────────────────────────────────────────────────────────

/** Most active guilds per region that get a page even without a profile. */
export const TOP_ACTIVE_PER_REGION = 100;
/** …and only with at least this many objective claims in 4 weeks. */
export const MIN_CLAIMS_4W = 50;

/**
 * Guilds worth a static page: everyone who engaged with the hub (leader-verified,
 * recruiting, raids scheduled) plus the most active guilds — not thousands of
 * near-empty pages (thin auto-generated content hurts the whole site).
 */
export function pickGuilds(rows: GuildIndexRow[], top = TOP_ACTIVE_PER_REGION, minClaims = MIN_CLAIMS_4W): GuildIndexRow[] {
  const engaged = rows.filter((g) => g.claimed || g.recruiting || g.upcoming > 0);
  const active = [...rows]
    .filter((g) => g.claims4w >= minClaims)
    .sort((a, b) => b.claims4w - a.claims4w)
    .slice(0, top);
  const seen = new Set<string>();
  return [...engaged, ...active].filter((g) => !seen.has(g.id) && !!seen.add(g.id) && !!g.name && !!g.tag);
}

const list = (xs: string[]) => (xs.length > 1 ? `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}` : (xs[0] ?? ''));

export function guildMeta(
  g: GuildIndexRow,
  region: 'eu' | 'na',
  profile: GuildProfile | null,
  teamNames: Record<string, string>,
): PageMeta {
  const team = g.teamId ? teamName(g.teamId, teamNames) : null;
  const where = `${region.toUpperCase()}${team ? ` · ${team}` : ''}`;
  const langs = (profile?.languages ?? g.languages ?? []).map((l) => labelOf(LANGUAGES, l));
  const styles = (profile?.playstyles ?? g.playstyles ?? []).map((p) => labelOf(PLAYSTYLES, p).toLowerCase());
  const recruiting = !!(profile?.recruiting ?? g.recruiting);
  const facts = [
    `Guild Wars 2 World vs. World guild in ${region === 'eu' ? 'Europe' : 'North America'}${team ? `, currently on ${team}` : ''}.`,
    g.claims4w > 0 ? `Claimed ${g.claims4w} objectives in the last four weeks.` : '',
    styles.length ? `Plays ${list(styles)}.` : '',
    langs.length ? `Languages: ${list(langs)}.` : '',
    recruiting ? 'Recruiting.' : '',
    g.upcoming > 0 ? `${g.upcoming} raid${g.upcoming === 1 ? '' : 's'} scheduled on WvW Hub.` : '',
  ].filter(Boolean);
  const about = profile?.description?.trim() ?? '';
  const description = clip(
    about ? `[${g.tag}] ${g.name} (${where}): ${about}` : `[${g.tag}] ${g.name} — ${facts.join(' ')} Team, activity and raid schedule on WvW Hub.`,
  );
  return {
    path: guildPath(g.id),
    title: `[${g.tag}] ${g.name}${TITLE_SUFFIX}`,
    description,
    index: true,
    h1: `[${g.tag}] ${g.name}`,
    intro: facts,
    bodyHtml: about ? `<h2>About the guild</h2>\n<p>${escapeHtml(about).replace(/\n+/g, '<br />')}</p>` : '',
  };
}
