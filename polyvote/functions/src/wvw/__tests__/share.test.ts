/** Rich link previews: shared/preview.ts + the wvw-share page (share.ts). */
import { describe, expect, it } from 'vitest';
import { parseShare, shareHtml } from '../share';
import { clip, guildPreview, raidPreview, raidWhen, TAG_HEX } from '../shared/preview';
import type { PublicEvent } from '../shared/types';

const G = '48D16D19-D4C3-408E-AF62-53A58F83FE1F';
const now = Date.parse('2026-11-04T12:00:00Z'); // Wednesday
const ev = (p: Partial<PublicEvent> = {}): PublicEvent =>
  ({
    id: 'abc123def456', guildId: G, guildTag: 'AoD', guildName: 'Age Of Destiny', official: true, region: 'eu', teamId: 12008,
    title: 'Reset night blob', type: 'zerg', map: 'ebg', audience: 'everyone', openness: 'open', languages: ['en', 'de'],
    tag: { color: 'red', shape: 'catmander' }, status: 'scheduled', liveRunId: null, createdAt: 0, updatedAt: 0,
    schedule: { tz: 'Europe/Berlin', date: '2026-11-06', time: '20:30', durationMin: 180, repeat: 'none' },
    ...p,
  }) as PublicEvent;

describe('raid preview', () => {
  it('says when (local + UTC), what, where, who and the tag', () => {
    const p = raidPreview(ev(), now);
    expect(p.title).toBe('[AoD] Reset night blob');
    expect(p.description).toContain('Fri 6 Nov · 20:30–23:30 Europe/Berlin (19:30 UTC)');
    expect(p.description).toContain('Zerg / blob on Eternal Battlegrounds');
    expect(p.description).toContain('[AoD] Age Of Destiny');
    expect(p.description).toContain('✓ official');
    expect(p.description).toContain('Red catmander tag · EN, DE');
    expect(p.color).toBe(TAG_HEX.red);
    expect(p).toMatchObject({ image: 'maps/ebg.webp', card: 'summary' });
  });

  it('describes weekly series, with the next date only for live previews', () => {
    const weekly = ev({ schedule: { tz: 'Europe/Berlin', date: '2026-11-02', time: '20:00', durationMin: 120, repeat: 'weekly', days: [1, 3], until: null } });
    expect(raidWhen(weekly, now)).toBe('Weekly on Mon, Wed · 20:00–22:00 Europe/Berlin (19:00 UTC) · next Wed 4 Nov');
    expect(raidWhen(weekly, now, false)).toBe('Weekly on Mon, Wed · 20:00–22:00 Europe/Berlin (19:00 UTC)');
    expect(raidWhen(ev({ status: 'cancelled' }), now)).toBe('Cancelled');
    expect(raidWhen(ev({ schedule: { tz: 'UTC', date: '2026-10-01', time: '20:00', durationMin: 60, repeat: 'none' } }), now)).toBe('This raid has ended');
  });

  it('handles jumper, independent raids and the default tag', () => {
    const p = raidPreview(ev({ map: 'jumper', guildId: null, guildTag: '', guildName: '', official: false, tag: null }), now);
    expect(p.title).toBe('Reset night blob');
    expect(p.description).toContain('Independent raid');
    expect(p.description).toContain('Blue commander tag');
    expect(p).toMatchObject({ image: 'og-image.jpg', card: 'summary_large_image', color: TAG_HEX.blue });
  });

  it('describes guilds by their own text, else by facts', () => {
    expect(guildPreview({ tag: 'AoD', name: 'Age', teamId: 12008, region: 'eu', profile: null, claims4w: 12 }).description).toContain('Europe');
    const own = guildPreview({ tag: 'AoD', name: 'Age', teamId: null, region: null, profile: { description: 'We fight.', languages: [], playstyles: [], timezone: null, recruiting: true, recruitContact: 'A.1234', discordInvite: null, website: null } });
    expect(own.description).toBe('We fight.');
    expect(clip('x '.repeat(200), 50).length).toBeLessThanOrEqual(50);
  });
});

describe('share page', () => {
  it('parses /e/<id>, /g/<id> and query forms; rejects junk', () => {
    expect(parseShare('/e/abc123def456', {})).toEqual({ kind: 'e', id: 'abc123def456' });
    expect(parseShare(`/g/${G}/`, {})).toEqual({ kind: 'g', id: G });
    expect(parseShare('/', { e: 'abc123def456' })).toEqual({ kind: 'e', id: 'abc123def456' });
    expect(parseShare('/e/../../etc', {})).toBeNull();
    expect(parseShare('/e/<script>', {})).toBeNull();
    expect(parseShare('/x/abc123', {})).toBeNull();
  });

  it('renders escaped Open Graph tags and an instant redirect', () => {
    const p = raidPreview(ev({ title: 'Blob <b>"night"</b>' }), now);
    const html = shareHtml(p, 'https://wvwhub.de/events/abc123def456', 'https://wvwhub.de/');
    expect(html).toContain('<meta property="og:title" content="[AoD] Blob &lt;b&gt;&quot;night&quot;&lt;/b&gt;">');
    expect(html).not.toContain('<b>"night"</b>');
    expect(html).toContain('<meta property="og:image" content="https://wvwhub.de/maps/ebg.webp">');
    expect(html).toContain(`<meta name="theme-color" content="${TAG_HEX.red}">`);
    expect(html).toContain('<meta http-equiv="refresh" content="0;url=https://wvwhub.de/events/abc123def456">');
    expect(html).toContain('location.replace("https://wvwhub.de/events/abc123def456")');
  });

  it('shows the generic hub preview for anything not public', () => {
    const html = shareHtml(null, 'https://wvwhub.de/events/secret123', 'https://wvwhub.de/');
    expect(html).toContain('WvW Hub — Guild Wars 2 WvW raid calendar');
    expect(html).toContain('og-image.jpg');
    expect(html).not.toMatch(/secret123[^"]*" ?>?\s*<\/a>/);
  });
});
