/** Search-engine metadata: route table + build-time page generation (src/lib/seo*.ts). */
import { describe, expect, it } from 'vitest';
import indexHtml from '../../index.html?raw';
import { ROUTES, SITE_URL, canonicalUrl, routeFile, seoFor } from '../lib/seo';
import {
  clip,
  decodeValue,
  guildMeta,
  headTags,
  pickGuilds,
  renderPage,
  robotsTxt,
  routeMeta,
  routeSitemapEntries,
  sitemapXml,
} from '../lib/seoBuild';
import type { GuildIndexRow } from '../shared/types';

const G = '48D16D19-D4C3-408E-AF62-53A58F83FE1F';
const root = { base: '/', site: SITE_URL };
const row = (p: Partial<GuildIndexRow> = {}): GuildIndexRow => ({
  id: G, tag: 'AoD', name: 'Age Of Destiny', teamId: 12008, claims4w: 120, heldNow: 3, claimed: false, recruiting: false,
  playstyles: [], languages: [], lastSeenAt: null, upcoming: 0, ...p,
});

describe('route table', () => {
  it('maps paths to the files GitHub Pages serves with 200', () => {
    expect(routeFile('/')).toBe('index.html');
    expect(routeFile('/calendar')).toBe('calendar.html');
    expect(routeFile('/guilds/')).toBe('guilds/index.html');
    expect(routeFile(`/guilds/${G}`)).toBe(`guilds/${G}.html`);
  });

  it('has unique paths, titles and descriptions of search-snippet length', () => {
    expect(new Set(ROUTES.map((r) => r.path)).size).toBe(ROUTES.length);
    expect(new Set(ROUTES.map((r) => r.title)).size).toBe(ROUTES.length);
    for (const r of ROUTES) {
      expect(r.title.length, r.path).toBeLessThanOrEqual(60);
      expect(r.description.length, r.path).toBeLessThanOrEqual(170);
    }
  });

  it('resolves canonical + robots for any app path', () => {
    expect(seoFor('/calendar/')).toMatchObject({ path: '/calendar', index: true });
    expect(seoFor('/guilds')).toMatchObject({ path: '/guilds/', index: true });
    expect(seoFor(`/guilds/${G}`)).toMatchObject({ path: `/guilds/${G}`, index: true });
    expect(seoFor('/guilds/not-a-guild').index).toBe(false);
    expect(seoFor('/account').index).toBe(false);
    expect(seoFor('/events/abc').index).toBe(false);
    expect(canonicalUrl('/calendar')).toBe('https://wvwhub.de/calendar');
  });
});

describe('page generation', () => {
  it('index.html carries the markers and an empty #root', () => {
    expect(indexHtml).toContain('<!-- seo:start -->');
    expect(indexHtml).toContain('<!-- seo:end -->');
    expect(indexHtml).toContain('<div id="root"></div>');
  });

  it('writes per-route head tags and a static body', () => {
    const cal = ROUTES.find((r) => r.path === '/calendar')!;
    const html = renderPage(indexHtml, routeMeta(cal), root);
    expect(html).toContain('<title>Raid calendar · WvW Hub</title>');
    expect(html).toContain('<link rel="canonical" href="https://wvwhub.de/calendar" />');
    expect(html).toContain('<meta property="og:image" content="https://wvwhub.de/og-image.jpg" />');
    expect(html).toContain('<h1>WvW raid calendar</h1>');
    expect(html).not.toContain('noindex');
    expect(html.match(/<title>/g)).toHaveLength(1);
  });

  it('keeps internal links on the deploy base but canonical on the hub domain', () => {
    const html = renderPage(indexHtml, routeMeta(ROUTES[0]), { base: '/wvw/', site: SITE_URL });
    expect(html).toContain('href="/wvw/calendar"');
    expect(html).toContain('<link rel="canonical" href="https://wvwhub.de/" />');
    expect(html).toContain('"@type":"WebSite"');
  });

  it('marks private pages noindex and gives the 404 page no canonical', () => {
    expect(headTags(routeMeta(ROUTES.find((r) => r.path === '/account')!), root)).toContain('noindex, follow');
    const nf = headTags({ path: '', title: 'WvW Hub', description: 'x', index: false }, root);
    expect(nf).not.toContain('canonical');
    expect(nf).not.toContain('og:url');
  });

  it('builds robots.txt and a sitemap of indexable pages only', () => {
    expect(robotsTxt(SITE_URL)).toContain('Sitemap: https://wvwhub.de/sitemap.xml');
    const xml = sitemapXml(routeSitemapEntries('2026-12-12'), SITE_URL);
    expect(xml).toContain('<loc>https://wvwhub.de/calendar</loc><lastmod>2026-12-12</lastmod>');
    expect(xml).toContain('<loc>https://wvwhub.de/privacy</loc></url>');
    expect(xml).not.toContain('/account');
  });
});

describe('guild pages', () => {
  it('decodes Firestore REST values', () => {
    expect(
      decodeValue({
        mapValue: { fields: { n: { integerValue: '3' }, s: { stringValue: 'x' }, a: { arrayValue: { values: [{ booleanValue: true }] } }, e: { arrayValue: {} }, z: { nullValue: null } } },
      }),
    ).toEqual({ n: 3, s: 'x', a: [true], e: [], z: null });
  });

  it('picks engaged guilds plus the most active ones — not every guild', () => {
    const rows = [
      row({ id: 'A', claims4w: 10, claimed: true }),
      row({ id: 'B', claims4w: 10, recruiting: true }),
      row({ id: 'C', claims4w: 10, upcoming: 2 }),
      row({ id: 'D', claims4w: 500 }),
      row({ id: 'E', claims4w: 60 }),
      row({ id: 'F', claims4w: 49 }),
      row({ id: 'G', claims4w: 900, name: '' }),
    ];
    expect(pickGuilds(rows, 1).map((g) => g.id)).toEqual(['A', 'B', 'C']);
    expect(pickGuilds(rows, 2).map((g) => g.id)).toEqual(['A', 'B', 'C', 'D']);
    expect(pickGuilds(rows, 10).map((g) => g.id)).toEqual(['A', 'B', 'C', 'D', 'E']);
  });

  it('writes facts, the leader’s text (escaped) and a clipped description', () => {
    const m = guildMeta(row({ recruiting: true, languages: ['de'], playstyles: ['zerg'] }), 'eu', null, {});
    expect(m.title).toBe('[AoD] Age Of Destiny · WvW Hub');
    expect(m.intro!.join(' ')).toContain('Europe');
    expect(m.intro!.join(' ')).toContain('Recruiting.');
    expect(m.description.length).toBeLessThanOrEqual(158);
    const withAbout = guildMeta(row(), 'eu', { description: 'We <b>zerg</b> & fight\nnightly', languages: [], playstyles: [], timezone: null, recruiting: false, recruitContact: null, discordInvite: null, website: null }, {});
    expect(withAbout.bodyHtml).toContain('We &lt;b&gt;zerg&lt;/b&gt; &amp; fight<br />nightly');
    expect(renderPage(indexHtml, withAbout, root)).not.toContain('<b>zerg</b>');
  });

  it('clips at a sentence end when one is close, else on a word', () => {
    expect(clip('short')).toBe('short');
    const s = `${'a'.repeat(120)}. ${'b '.repeat(40)}`;
    expect(clip(s)).toBe(`${'a'.repeat(120)}.`);
    expect(clip('word '.repeat(50)).endsWith('…')).toBe(true);
    expect(clip('word '.repeat(50)).length).toBeLessThanOrEqual(158);
  });
});
