/**
 * Link-preview text for a raid or a guild (Discord, Slack, WhatsApp, X, …).
 *
 * MIRRORED FILE — keep identical to `polyvote/functions/src/wvw/shared/preview.ts`.
 *
 * Used by the `wvw-share` function (instant previews of share links) and by the
 * wvwhub.de build (pre-rendered raid + guild pages). PUBLIC TIER ONLY: callers
 * pass public fields — never voice, goals, notes or the squad join name — and
 * never a team-only raid.
 */
import {
  DEFAULT_TAG,
  EVENT_TYPES,
  LANGUAGES,
  MAPS,
  OPENNESS,
  PLAYSTYLES,
  TAG_COLORS,
  TAG_SHAPES,
  labelOf,
  type Language,
  type Playstyle,
  type TagColor,
} from './constants';
import { teamName, type Region } from './teams';
import { describeSchedule, nextOccurrence } from './time';
import type { GuildProfile, PublicEvent } from './types';

/** Embed accent colour per commander tag (Discord's side bar uses `theme-color`). */
export const TAG_HEX: Record<TagColor, string> = {
  blue: '#2f8ff0',
  cyan: '#38d6d6',
  green: '#3fbf5a',
  magenta: '#ec6bd8',
  orange: '#f0902f',
  purple: '#a24ef0',
  red: '#e5484d',
  white: '#eef1f5',
  yellow: '#f0c93f',
};
export const HUB_COLOR = '#e0b341';

export interface Preview {
  title: string;
  description: string;
  /** Accent colour (theme-color). */
  color: string;
  /** Image path relative to the site root, e.g. "maps/ebg.webp". */
  image: string;
  imageAlt: string;
  /** "summary" = thumbnail beside the text (map images), "summary_large_image" = wide card. */
  card: 'summary' | 'summary_large_image';
}

/** Trim to ≤ max characters: at a sentence end when one is close, else on a word boundary. */
export function clip(s: string, max = 158): string {
  const one = s.replace(/\s+/g, ' ').trim();
  if (one.length <= max) return one;
  const head = one.slice(0, max);
  const sentence = head.lastIndexOf('. ');
  if (sentence >= max * 0.6) return head.slice(0, sentence + 1);
  const word = head.slice(0, max - 1).lastIndexOf(' ');
  return `${head.slice(0, word > 0 ? word : max - 1).replace(/[\s,.;:—-]+$/, '')}…`;
}

const fmt = (ms: number, tz: string, o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('en-GB', { timeZone: tz, ...o }).format(ms);
const hm = (ms: number, tz: string) => fmt(ms, tz, { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
const day = (ms: number, tz: string) => fmt(ms, tz, { weekday: 'short', day: 'numeric', month: 'short' });

/**
 * "Fri 6 Nov · 20:30–23:30 Europe/Berlin (19:30 UTC)". Weekly raids describe
 * the series; `withNext` adds the next date (live previews only — a page
 * built once a day would show a stale "next").
 */
export function raidWhen(e: Pick<PublicEvent, 'schedule' | 'status'>, now: number, withNext = true): string {
  if (e.status === 'cancelled') return 'Cancelled';
  const s = e.schedule;
  const next = nextOccurrence(s, now);
  if (!next) return 'This raid has ended';
  const span = `${hm(next.start, s.tz)}–${hm(next.end, s.tz)} ${s.tz} (${hm(next.start, 'UTC')} UTC)`;
  if (s.repeat === 'weekly') {
    const days = describeSchedule(s).split(' · ')[0];
    return `${days} · ${span}${withNext ? ` · next ${day(next.start, s.tz)}` : ''}`;
  }
  return `${day(next.start, s.tz)} · ${span}`;
}

type RaidFields = Pick<
  PublicEvent,
  'guildTag' | 'guildName' | 'title' | 'type' | 'map' | 'openness' | 'languages' | 'schedule' | 'status' | 'official' | 'teamId' | 'region' | 'tag' | 'guildId'
>;

export function raidPreview(e: RaidFields, now: number, teamNames?: Record<string, string> | null, withNext = true): Preview {
  const tag = e.tag ?? DEFAULT_TAG;
  const map = MAPS.find((m) => m.id === e.map);
  const who = e.guildId ? `[${e.guildTag}] ${e.guildName}` : 'Independent raid';
  const parts = [
    `${raidWhen(e, now, withNext)}.`,
    `${labelOf(EVENT_TYPES, e.type)} on ${map?.label ?? 'any map'} · ${labelOf(OPENNESS, e.openness)}.`,
    `${who} · ${teamName(e.teamId, teamNames)} (${e.region.toUpperCase()})${e.official ? ' · ✓ official' : ''}.`,
    `${labelOf(TAG_COLORS, tag.color)} ${labelOf(TAG_SHAPES, tag.shape).toLowerCase()} tag · ${e.languages.map((l) => l.toUpperCase()).join(', ')}.`,
  ];
  const onMap = e.map !== 'jumper';
  return {
    title: e.guildTag ? `[${e.guildTag}] ${e.title}` : e.title,
    description: clip(parts.join(' '), 300),
    color: TAG_HEX[tag.color] ?? TAG_HEX.blue,
    image: onMap ? `maps/${e.map}.webp` : 'og-image.jpg',
    imageAlt: onMap ? (map?.label ?? 'WvW map') : 'WvW Hub',
    card: onMap ? 'summary' : 'summary_large_image',
  };
}

export interface GuildPreviewInput {
  tag: string;
  name: string;
  teamId: number | null;
  region: Region | null;
  claims4w?: number;
  upcoming?: number;
  recruiting?: boolean;
  languages?: Language[];
  playstyles?: Playstyle[];
  profile: GuildProfile | null;
}

const list = (xs: string[]) => (xs.length > 1 ? `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}` : (xs[0] ?? ''));

/** Plain facts about a guild (also the static text of its pre-rendered page). */
export function guildFacts(g: GuildPreviewInput, teamNames?: Record<string, string> | null): string[] {
  const team = g.teamId ? teamName(g.teamId, teamNames) : null;
  const where = g.region === 'eu' ? ' in Europe' : g.region === 'na' ? ' in North America' : '';
  const langs = (g.profile?.languages ?? g.languages ?? []).map((l) => labelOf(LANGUAGES, l));
  const styles = (g.profile?.playstyles ?? g.playstyles ?? []).map((p) => labelOf(PLAYSTYLES, p).toLowerCase());
  return [
    `Guild Wars 2 World vs. World guild${where}${team ? `, currently on ${team}` : ''}.`,
    g.claims4w ? `Claimed ${g.claims4w} objectives in the last four weeks.` : '',
    styles.length ? `Plays ${list(styles)}.` : '',
    langs.length ? `Languages: ${list(langs)}.` : '',
    (g.profile?.recruiting ?? g.recruiting) ? 'Recruiting.' : '',
    g.upcoming ? `${g.upcoming} raid${g.upcoming === 1 ? '' : 's'} scheduled on WvW Hub.` : '',
  ].filter(Boolean);
}

export function guildPreview(g: GuildPreviewInput, teamNames?: Record<string, string> | null): Preview {
  const about = g.profile?.description?.trim();
  return {
    title: `[${g.tag}] ${g.name}`,
    description: clip(about ? about : guildFacts(g, teamNames).join(' '), 300),
    color: HUB_COLOR,
    image: 'og-image.jpg',
    imageAlt: 'WvW Hub — Guild Wars 2 WvW raid calendar',
    card: 'summary_large_image',
  };
}
