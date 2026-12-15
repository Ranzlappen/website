import { useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';

import { KOFI_URL } from '../config';
import { RouteMeta } from './RouteMeta';
import { usePublicConfig } from '../lib/hooks';
import { isAdmin, isMod, isVerified, useStore } from '../store';

import { team } from '../lib/format';
import { UI_LANGS, msg, useT, type Lang } from '../i18n';

const NAV = [
  { to: '/', label: msg('Home'), end: true },
  { to: '/calendar', label: msg('Calendar') },
  { to: '/matchups', label: msg('Matchups') },
  { to: '/guilds', label: msg('Guilds') },
];

/** Language picker in the header (persisted; also on the Account page). */
function LangSwitch({ className = '' }: { className?: string }) {
  const lang = useStore((s) => s.lang);
  const setLang = useStore((s) => s.setLang);
  return (
    <label className={`relative items-center ${className || 'inline-flex'}`} title="Language / Sprache / Langue / Idioma / Lingua">
      <span className="sr-only">Language</span>
      <select
        className="cursor-pointer appearance-none rounded-lg border border-[var(--border)] bg-[var(--bg-2)] py-1 pl-2 pr-5 text-xs font-bold text-[var(--ink)] hover:border-[var(--border-strong)]"
        value={lang}
        onChange={(e) => setLang(e.target.value as Lang)}
      >
        {UI_LANGS.map((l) => (
          <option key={l.id} value={l.id} lang={l.id} title={l.label}>
            {l.short}
          </option>
        ))}
      </select>
      <span className="pointer-events-none absolute right-1.5 text-[0.6rem] text-[var(--muted)]">▾</span>
    </label>
  );
}

/** Always-visible call to action for members who can post (header, every page). */
function PostRaidButton() {
  const t = useT();
  const member = useStore((s) => s.member);
  const { pathname } = useLocation();
  if (!isVerified(member) || pathname.startsWith('/events/new')) return null;
  return (
    <Link to="/events/new" className="btn btn-gold btn-sm shrink-0" title={t('Post a raid')}>
      <span aria-hidden>＋</span>
      <span className="hidden sm:inline">{t('Post a raid')}</span>
      <span className="sm:hidden">{t('Raid')}</span>
    </Link>
  );
}

function AccountButton() {
  const t = useT();
  const { uid, member, authReady } = useStore();
  const config = usePublicConfig().data;
  if (!authReady) return <span className="skeleton inline-block h-8 w-24" />;
  if (!uid) {
    return (
      <Link to="/account" className="btn btn-gold btn-sm shrink-0 whitespace-nowrap">
        {t('Sign in')}
      </Link>
    );
  }
  const verified = isVerified(member);
  return (
    <Link to="/account" className="btn btn-sm min-w-0" title={t('Your account')}>
      <span className={`h-2 w-2 shrink-0 rounded-full ${verified ? 'bg-green-400' : member?.stale ? 'bg-orange-400' : 'bg-slate-500'}`} />
      {/* Phones: just the status dot + an icon, so the header never overflows. */}
      <span aria-hidden className="sm:hidden">
        {uid === 'wvw-admin' ? '🛡️' : '👤'}
      </span>
      <span className="hidden max-w-[9rem] truncate sm:inline">
        {uid === 'wvw-admin' ? '🛡️ Admin' : verified ? team(member!.teamId, config?.teamNames) : t('Account')}
      </span>
    </Link>
  );
}

export function Layout() {
  const t = useT();
  const [open, setOpen] = useState(false);
  const member = useStore((s) => s.member);
  const toasts = useStore((s) => s.toasts);
  const dismiss = useStore((s) => s.dismiss);
  const config = usePublicConfig().data;
  const nav = [
    ...NAV,
    ...(isVerified(member) ? [{ to: '/my-raids', label: msg('My raids') }] : []),
    ...(isVerified(member) || isAdmin(member) ? [{ to: '/feedback', label: msg('Feedback') }] : []),
    ...(isMod(member) ? [{ to: '/mod', label: msg('Moderation') }] : []),
  ].map((n) => ({ ...n, label: t(n.label) }));

  return (
    <div className="flex min-h-screen flex-col">
      <RouteMeta />
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 btn btn-gold">
        {t('Skip to content')}
      </a>
      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[rgba(12,16,22,0.85)] backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-2 px-3 py-2.5 sm:gap-3 sm:px-4">
          <Link to="/" className="flex shrink-0 items-center gap-2 whitespace-nowrap font-extrabold tracking-tight" onClick={() => setOpen(false)}>
            <img src={`${import.meta.env.BASE_URL}favicon.svg`} alt="" className="h-8 w-8" />
            <span>
              WvW <span className="text-[var(--gold)]">Hub</span>
            </span>
          </Link>
          <nav className="ml-4 hidden items-center gap-1 md:flex" aria-label="Main">
            {nav.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end={n.end}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-1.5 text-sm font-semibold ${isActive ? 'bg-[var(--surface-2)] text-white' : 'muted hover:text-white'}`
                }
              >
                {n.label}
              </NavLink>
            ))}
          </nav>
          <div className="ml-auto flex min-w-0 items-center gap-1.5 sm:gap-2">
            <PostRaidButton />
            <LangSwitch className="hidden sm:inline-flex" />
            <AccountButton />
            <button className="btn btn-ghost btn-sm md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={t('Menu')}>
              ☰
            </button>
          </div>
        </div>
        {open && (
          <nav className="border-t border-[var(--border)] px-4 py-2 md:hidden" aria-label="Main mobile">
            {nav.map((n) => (
              <NavLink key={n.to} to={n.to} end={n.end} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 font-semibold">
                {n.label}
              </NavLink>
            ))}
            <div className="flex items-center gap-2 px-3 py-2 sm:hidden">
              <span className="muted text-sm">{t('Language')}</span>
              <LangSwitch />
            </div>
          </nav>
        )}
      </header>

      {config?.announcement && (
        <div className="border-b border-[rgba(224,179,65,0.3)] bg-[rgba(224,179,65,0.08)] px-4 py-2 text-center text-sm text-amber-100">
          {config.announcement}
        </div>
      )}

      <main id="main" className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:py-8">
        <Outlet />
      </main>

      <footer className="border-t border-[var(--border)] bg-[var(--bg-2)]">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 text-sm sm:grid-cols-3">
          <div>
            <div className="font-bold">
              WvW <span className="text-[var(--gold)]">Hub</span>
            </div>
            <p className="muted mt-1">{t('A community calendar for Guild Wars 2 World vs. World. Built for fun, not for profit.')}</p>
            <a href={KOFI_URL} target="_blank" rel="noopener noreferrer" className="btn btn-sm mt-3">
              ☕ {t('Support on Ko-fi')}
            </a>
          </div>
          <div className="flex flex-col gap-1.5">
            <Link to="/about" className="muted hover:text-white">
              {t('How it works')}
            </Link>
            <Link to="/rules" className="muted hover:text-white">
              {t('Community rules')}
            </Link>
            <Link to="/privacy" className="muted hover:text-white">
              {t('Privacy')}
            </Link>
            {config?.hubInviteUrl && (
              <a href={config.hubInviteUrl} className="muted hover:text-white" target="_blank" rel="noopener noreferrer">
                {t('Community Discord')}
              </a>
            )}
          </div>
          <div className="faint text-xs leading-relaxed">
            {t('Fan project, not affiliated with or endorsed by ArenaNet or NCSOFT. Guild Wars 2 and all related marks are trademarks of NCSOFT Corporation. Data from the official GW2 API.')}
            <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
              <Link to="/legal" className="hover:text-white">
                {t('Legal notice')}
              </Link>
              <Link to="/privacy" className="hover:text-white">
                {t('Privacy')}
              </Link>
              {(isVerified(member) || isAdmin(member)) && (
                <Link to="/feedback" className="hover:text-white">
                  {t('Feedback')}
                </Link>
              )}
            </div>

          </div>
        </div>
      </footer>

      <div className="fixed bottom-4 right-4 z-50 flex max-w-sm flex-col gap-2" aria-live="polite">
        {toasts.map((t) => (
          <button
            key={t.id}
            onClick={() => dismiss(t.id)}
            className={`card card-pad text-left text-sm ${t.kind === 'error' ? 'border-red-500/50' : t.kind === 'ok' ? 'border-green-500/50' : ''}`}
          >
            {t.kind === 'ok' ? '✅ ' : t.kind === 'error' ? '⚠️ ' : ''}
            {t.text}
          </button>
        ))}
      </div>
    </div>
  );
}
