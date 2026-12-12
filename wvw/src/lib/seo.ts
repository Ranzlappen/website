/**
 * Search-engine + link-preview metadata, shared by the build and the app.
 *
 *  - Build (`scripts/seo-plugin.ts`): writes one HTML file per public route so
 *    GitHub Pages answers `200` instead of its SPA `404` fallback, with the
 *    route's title / description / canonical / Open Graph tags and a small
 *    static body for crawlers without JavaScript; plus `robots.txt`,
 *    `sitemap.xml` and pre-rendered guild pages (domain-root builds only).
 *  - App (`components/RouteMeta.tsx`): keeps canonical, description and robots
 *    in sync on client-side navigation.
 *
 * English only: titles match what the app shows in English (`useDocumentTitle`).
 * Canonical URLs always point at the hub's own domain — the copy served at
 * ranzlappen.com/wvw/ is the same app and defers to it.
 */
export const SITE_URL = 'https://wvwhub.de';
export const SITE_NAME = 'WvW Hub';
/** Social preview card (1200×630), relative to the base path. */
export const OG_IMAGE = 'og-image.jpg';
export const TITLE_SUFFIX = ' · WvW Hub';
export const HOME_TITLE = 'WvW Hub — Guild Wars 2 WvW raid calendar';

export interface RouteSeo {
  /** App path; a trailing slash means the page is served as `<path>/index.html` (it has child pages). */
  path: string;
  title: string;
  description: string;
  /** Indexable and listed in the sitemap (false → `noindex`). */
  index: boolean;
  /** Content changes all the time (gets a `lastmod` in the sitemap). */
  live?: boolean;
  /** Static body for crawlers without JavaScript and link previews. */
  h1?: string;
  intro?: string[];
}

const t = (s: string) => s + TITLE_SUFFIX;

export const ROUTES: RouteSeo[] = [
  {
    path: '/',
    title: HOME_TITLE,
    description:
      'Who’s tagging tonight? The cross-guild Guild Wars 2 WvW raid calendar: verified commanders, every team, your time zone — plus live matchups and a guild directory.',
    index: true,
    live: true,
    h1: 'WvW Hub — the Guild Wars 2 World vs. World raid calendar',
    intro: [
      'Find every scheduled WvW raid — zergs, guild raids, havoc, roaming, PPT, defense, training and GvG — on all teams of the current EU and NA matchups, shown in your own time zone.',
      'Raids are posted by players verified with a GW2 API key, so the guild, team and commander tag are real. Raid leads can post for any guild they are in; raids by the guild leader carry an official badge.',
      'Also on WvW Hub: live matchup scores and relink / reset countdowns, a directory of active WvW guilds, iCal calendar feeds with reminders, and the UI in English, German, French, Spanish and Italian.',
    ],
  },
  {
    path: '/calendar',
    title: t('Raid calendar'),
    description:
      'Every scheduled Guild Wars 2 WvW raid on the matchup map and by day, week or month — zergs, guild raids, havoc and roaming, in your time zone.',
    index: true,
    live: true,
    h1: 'WvW raid calendar',
    intro: [
      'The matchup map shows where each team’s raids happen this week: Eternal Battlegrounds, the three borderlands and jumper raids, with commander tag, raid type and who can join.',
      'Switch to the day, week, link or month view — weeks run from weekly reset to reset (EU Friday 18:00 UTC, NA Saturday 02:00 UTC). Subscribe to any team or guild in Google Calendar, Apple Calendar or Outlook.',
    ],
  },
  {
    path: '/matchups',
    title: t('Matchups'),
    description:
      'Live Guild Wars 2 WvW matchups for EU and NA: scores, victory points, K/D, objectives held, plus relink and weekly reset countdowns.',
    index: true,
    live: true,
    h1: 'GW2 WvW matchups — EU and NA',
    intro: [
      'Current World vs. World matchups for every tier, straight from the official Guild Wars 2 API and refreshed every five minutes: score, victory points, kills and deaths, camps, towers, keeps and castles owned, and how many guilds claim objectives.',
      'Countdowns show the next relink (team assignment), the WvW guild selection lockout and the weekly reset.',
    ],
  },
  {
    path: '/guilds/',
    title: t('Guild directory'),
    description:
      'Directory of active Guild Wars 2 WvW guilds in EU and NA — activity from objective claims, teams, recruiting guilds, languages and upcoming raids.',
    index: true,
    live: true,
    h1: 'GW2 WvW guild directory',
    intro: [
      'Active World vs. World guilds of both regions, ranked by objectives claimed in the last four weeks. See each guild’s team, what it holds right now, its languages and playstyles, whether it is recruiting, and its upcoming raids.',
      'Guild leaders sign in with their GW2 API key to fill in their guild page and recruitment details.',
    ],
  },
  {
    path: '/about',
    title: t('How it works'),
    description:
      'How WvW Hub works: sign in with a GW2 API key, post raids for your guild, see every team’s schedule and subscribe in your calendar app.',
    index: true,
    h1: 'How WvW Hub works',
    intro: [
      'Sign in by pasting a Guild Wars 2 API key named “WvW Hub” — that verifies your account, team, guilds and commander tag. Post one-off or weekly raids for any guild you are in, or independent raids without a guild.',
      'Each raid lists its map, raid type, commander tag and who can join. Voice links, goals and the squad join name stay visible only to your own team.',
    ],
  },
  {
    path: '/rules',
    title: t('Community rules'),
    description: 'Community rules of WvW Hub, the cross-guild Guild Wars 2 WvW raid calendar.',
    index: true,
    h1: 'Community rules',
    intro: ['Be respectful across all teams, no spying or comms leaking, follow ArenaNet’s rules, no account names or API keys in public, and only post raids you actually intend to lead.'],
  },
  {
    path: '/privacy',
    title: t('Privacy'),
    description: 'What WvW Hub stores and why: API keys encrypted, no account names in public, no analytics or ad trackers.',
    index: true,
    h1: 'Privacy',
    intro: ['Browsing is anonymous and tracker-free. If you sign in, your GW2 API key is stored encrypted and only used to re-check your team after relinks; your account name is never shown publicly.'],
  },
  {
    path: '/legal',
    title: t('Legal notice'),
    description: 'Legal notice of WvW Hub, a non-commercial Guild Wars 2 fan project.',
    index: true,
    h1: 'Legal notice',
  },
  // Signed-in / tool pages: served with 200 (no SPA 404) but kept out of search.
  { path: '/account', title: t('Account'), description: 'Sign in to WvW Hub with your Guild Wars 2 API key.', index: false },
  { path: '/my-raids', title: t('My raids'), description: 'Your raids on WvW Hub.', index: false },
  { path: '/feedback', title: t('Feedback'), description: 'Send feedback to the WvW Hub team.', index: false },
  { path: '/mod', title: t('Moderation'), description: 'WvW Hub moderation.', index: false },
];

const strip = (p: string) => (p.length > 1 ? p.replace(/\/+$/, '') : p);

/** Output file of a route: "/" → index.html, "/guilds/" → guilds/index.html, "/calendar" → calendar.html. */
export function routeFile(path: string): string {
  if (path === '/') return 'index.html';
  const p = path.replace(/^\//, '');
  return p.endsWith('/') ? `${p}index.html` : `${p}.html`;
}

/** Absolute canonical URL of an app path. */
export function canonicalUrl(path: string, site = SITE_URL): string {
  return site.replace(/\/$/, '') + (path.startsWith('/') ? path : `/${path}`);
}

export const GUILD_ID_RE = /^[0-9A-F]{8}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{12}$/;

/** Path of a guild page (served as guilds/<id>.html). */
export const guildPath = (id: string) => `/guilds/${id}`;

/** The metadata that applies to an app pathname (relative to the router basename). */
export function seoFor(pathname: string): { path: string; description: string; index: boolean } {
  const p = strip(pathname || '/');
  const route = ROUTES.find((r) => strip(r.path) === p);
  if (route) return { path: route.path, description: route.description, index: route.index };
  const guild = /^\/guilds\/([^/]+)$/.exec(p);
  if (guild && GUILD_ID_RE.test(guild[1].toUpperCase())) {
    return {
      path: guildPath(guild[1]),
      description: 'A Guild Wars 2 WvW guild on WvW Hub — team, activity, recruiting and upcoming raids.',
      index: true,
    };
  }
  // Raids, runs, editors, unknown paths: not served as their own HTML file — keep them out of search.
  return { path: p, description: ROUTES[0].description, index: false };
}
