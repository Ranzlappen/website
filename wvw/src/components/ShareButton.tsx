import { shareUrl } from '../config';
import { useT } from '../i18n';
import { useStore } from '../store';

/**
 * Copies a link that unfurls into a rich preview in Discord, WhatsApp, Slack, X …
 * (wvw-share function). Phones get the system share sheet.
 */
export function ShareButton({ kind, id, title, teamOnly = false }: { kind: 'e' | 'g'; id: string; title: string; teamOnly?: boolean }) {
  const t = useT();
  const toast = useStore((s) => s.toast);
  const url = shareUrl(kind, id);
  const share = async () => {
    const phone = /Android|iPhone|iPad|iPod|Mobi/i.test(navigator.userAgent);
    if (phone && navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch (e) {
        if ((e as DOMException)?.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      toast(
        teamOnly
          ? t('Link copied. This raid is team-only, so the preview shows no details — your team still gets to the raid.')
          : t('Link copied — paste it in Discord or any chat for a preview with time, map and tag.'),
        'ok',
      );
    } catch {
      window.prompt(t('Copy this link:'), url);
    }
  };
  return (
    <button className="btn btn-sm" onClick={share} title={t('Copy a link that shows a rich preview in Discord, WhatsApp and other apps')}>
      🔗 {t('Share')}
    </button>
  );
}
