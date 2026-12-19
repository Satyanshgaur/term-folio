import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { allPages, canonicalPath } from '../prerender/render';
import { SITE } from '../prerender/facts';

const pages = new Map(allPages().map((p) => [p.path, p]));

function setTag(selector: string, create: () => HTMLElement, attr: string, value: string) {
  let el = document.head.querySelector<HTMLElement>(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

// Keeps title, description and canonical in step with the route after client-side navigation.
// Direct loads already carry the right values from the prerendered HTML.
export function useDocumentMeta() {
  const { pathname } = useLocation();
  useEffect(() => {
    const path = pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname;
    const page = pages.get(path);
    if (!page) return;
    const url = SITE + (canonicalPath(page.path) === '/' ? '/' : canonicalPath(page.path));
    document.title = page.title;
    const meta = (key: string, val: string, by: 'name' | 'property' = 'name') =>
      setTag(`meta[${by}="${key}"]`, () => Object.assign(document.createElement('meta'), { [by]: key }), 'content', val);
    meta('description', page.description);
    meta('og:title', page.title, 'property');
    meta('og:description', page.description, 'property');
    meta('og:url', url, 'property');
    meta('twitter:title', page.title);
    meta('twitter:description', page.description);
    setTag('link[rel="canonical"]', () => Object.assign(document.createElement('link'), { rel: 'canonical' }), 'href', url);
  }, [pathname]);
}
