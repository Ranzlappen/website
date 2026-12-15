import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { canonicalUrl, seoFor } from '../lib/seo';
import { setLink, setMeta } from '../lib/head';

/**
 * Canonical URL (always the hub's own domain), default description and robots
 * for the current route — see src/lib/seo.ts. Rendered before the page so a
 * page's useMetaDescription() wins.
 */
export function RouteMeta() {
  const { pathname } = useLocation();
  useEffect(() => {
    const s = seoFor(pathname);
    setLink('canonical', s.index ? canonicalUrl(s.path) : null);
    setMeta('description', s.description);
    setMeta('robots', s.index ? null : 'noindex, follow');
  }, [pathname]);
  return null;
}
