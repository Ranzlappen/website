/**
 * GET wvw-share/e/<eventId> · wvw-share/g/<guildId> → link-preview page.
 *
 * The SPA is static on GitHub Pages, so a raid posted a minute ago has no HTML
 * of its own that Discord, WhatsApp, Slack or X could read. The app's "Share"
 * button copies this function's URL instead: link-preview bots read the
 * raid's / guild's Open Graph tags here (title, when, map, type, who can join,
 * team, commander-tag colour as embed accent, map thumbnail), people are
 * forwarded straight to the hub page.
 *
 * PUBLIC TIER ONLY — the same fields as the public index. Team-only, hidden or
 * unknown raids and suspended guilds all get the same generic hub preview (no
 * hint whether they exist); the redirect still works for those who may see it.
 * Cost: one document read per request (+ cached settings).
 */
import { onRequest } from 'firebase-functions/v2/https';
import { COL, db, getSettings, siteLink } from './config';
import { toPublicEvent, type EventDoc } from './indexes';
import { guildPreview, HUB_COLOR, raidPreview, type Preview } from './shared/preview';
import type { GuildDirDoc } from './shared/types';

const ID_RE = /^[A-Za-z0-9-]{6,64}$/;

export function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

/** `/e/<id>`, `/g/<id>` (or `?e=` / `?g=`) → what to preview. */
export function parseShare(path: string, query: Record<string, unknown>): { kind: 'e' | 'g'; id: string } | null {
  const m = /^\/(e|g)\/([^/]+)\/?$/.exec(path);
  const kind = (m?.[1] ?? (query.e ? 'e' : query.g ? 'g' : null)) as 'e' | 'g' | null;
  const id = String(m?.[2] ?? query.e ?? query.g ?? '');
  return kind && ID_RE.test(id) ? { kind, id } : null;
}

const GENERIC: Preview = {
  title: 'WvW Hub — Guild Wars 2 WvW raid calendar',
  description: 'Every scheduled Guild Wars 2 WvW raid on every team, in your time zone — plus live matchups and a guild directory.',
  color: HUB_COLOR,
  image: 'og-image.jpg',
  imageAlt: 'WvW Hub',
  card: 'summary_large_image',
};

/** The preview page: Open Graph for bots, an instant redirect for people. */
export function shareHtml(preview: Preview | null, target: string, site: string): string {
  const p = preview ?? GENERIC;
  const e = escapeHtml;
  const image = site.replace(/\/$/, '') + '/' + p.image;
  const title = p === GENERIC ? p.title : `${p.title} · WvW Hub`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${e(title)}</title>
<meta name="description" content="${e(p.description)}">
<meta name="robots" content="noindex">
<link rel="canonical" href="${e(target)}">
<meta name="theme-color" content="${e(p.color)}">
<meta property="og:site_name" content="WvW Hub">
<meta property="og:type" content="website">
<meta property="og:title" content="${e(p.title)}">
<meta property="og:description" content="${e(p.description)}">
<meta property="og:url" content="${e(target)}">
<meta property="og:image" content="${e(image)}">
<meta property="og:image:alt" content="${e(p.imageAlt)}">
<meta name="twitter:card" content="${p.card}">
<meta http-equiv="refresh" content="0;url=${e(target)}">
<script>location.replace(${JSON.stringify(target).replace(/</g, '\\u003c')})</script>
</head>
<body style="background:#0c1016;color:#e6e9ef;font-family:system-ui,sans-serif">
<p><a href="${e(target)}" style="color:#e0b341">${e(p.title)}</a> — opening WvW Hub…</p>
</body>
</html>`;
}

export const share = onRequest({ memory: '256MiB', timeoutSeconds: 20, maxInstances: 3 }, async (req, res) => {
  const settings = await getSettings();
  const site = siteLink(settings);
  const what = parseShare(req.path, req.query as Record<string, unknown>);
  let preview: Preview | null = null;
  let target = site;

  if (what?.kind === 'e') {
    target = siteLink(settings, `events/${what.id}`);
    const snap = await db().collection(COL.events).doc(what.id).get();
    const ev = snap.data() as EventDoc | undefined;
    // Only what the public index shows: no team-only, hidden or on-hold raids.
    if (ev && ev.visibility === 'public' && (ev.audience ?? 'everyone') === 'everyone' && ev.status !== 'suspended') {
      preview = raidPreview(toPublicEvent(ev), Date.now(), settings.teamNames);
    }
  } else if (what?.kind === 'g') {
    target = siteLink(settings, `guilds/${what.id}`);
    const g = (await db().collection(COL.guildDir).doc(what.id).get()).data() as GuildDirDoc | undefined;
    if (g?.name && !g.suspended) {
      preview = guildPreview({ tag: g.tag, name: g.name, teamId: g.teamId, region: g.region, profile: g.profile ?? null }, settings.teamNames);
    }
  }

  res.set('Content-Type', 'text/html; charset=utf-8');
  res.set('Cache-Control', 'public, max-age=300');
  res.status(200).send(shareHtml(preview, target, site));
});
