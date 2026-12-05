import { useEffect, useLayoutEffect } from 'react';
import { useLocation } from 'react-router';
import { pageSeo, site } from '@/seo';
import { usePlayer } from '@/state/player';

function meta(key: string, content: string, property = false) {
  const attr = property ? 'property' : 'name';
  let node = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!node) { node = document.createElement('meta'); node.setAttribute(attr, key); document.head.append(node); }
  node.content = content;
}
export function useRouteSeo() {
  const { pathname } = useLocation();
  const track = usePlayer(s => s.nowPlaying);
  const status = usePlayer(s => s.status);
  useLayoutEffect(() => {
    const info = pageSeo(pathname);
    document.title = info.title;
    meta('description', info.description);
    meta('robots', info.index ? 'index, follow' : 'noindex, follow');
    meta('og:title', info.title, true);
    meta('og:description', info.description, true);
    meta('og:url', info.canonical ?? site, true);
    meta('twitter:title', info.title);
    meta('twitter:description', info.description);
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (info.canonical) {
      if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.append(canonical); }
      canonical.href = info.canonical;
    } else canonical?.remove();
  }, [pathname]);
  useEffect(() => {
    if (pathname !== '/' && pathname !== '/home') return;
    document.title = track && (status === 'playing' || status === 'buffering') ? `${track.title} – ${track.artist} · Mixify` : pageSeo(pathname).title;
  }, [pathname, track, status]);
}
export function useDetailTitle(title: string | null | undefined) {
  const { pathname } = useLocation();
  useEffect(() => {
    document.title = title ? `${title} – Mixify` : pageSeo(pathname).title;
  }, [title, pathname]);
}
