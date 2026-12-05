import { Menu, Users } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router';
import { PrefetchNavLink } from '@/components/PrefetchLink';
import { LogoMark } from '@/components/icons/LogoMark';
import { HomeIcon } from '@/components/icons/NavIcons';
import { SearchField } from '@/components/music/SearchField';
import { useUi } from '@/state/ui';

/** Persistent Home and Search navigation; mobile keeps the library drawer. */
export function MobileTopBar({ onNavigate }: { onNavigate: () => void }) {
  const setDrawerOpen = useUi((s) => s.setDrawerOpen);
  const location = useLocation();
  const navigate = useNavigate();
  const searching = location.pathname === '/search';
  const query = searching ? new URLSearchParams(location.search).get('q') ?? '' : '';
  return (
    <header className="mixify-header absolute inset-x-0 top-0 z-[calc(var(--z-web-chrome)-2)] flex h-[60px] items-center justify-center bg-page px-3 max-sm:h-(--mobile-top-bar-height)">
      <PrefetchNavLink to="/home" onClick={onNavigate} className="absolute left-6 hidden items-center gap-2 sm:flex" aria-label="Mixify Home"><LogoMark size={26} className="text-primary"/><span className="type-[700_19px/24px]">Mixify</span></PrefetchNavLink>
      <button className="mr-2 hidden size-10 shrink-0 place-items-center rounded-full text-primary max-sm:grid" aria-label="Open menu" onClick={() => setDrawerOpen(true)}>
        <Menu size={22} strokeWidth={2} />
      </button>
      <div className="mixify-top-controls flex w-full max-w-[540px] min-w-0 items-center gap-2">
        <PrefetchNavLink to="/home" end onClick={onNavigate} className="grid size-12 shrink-0 place-items-center rounded-full bg-quinary text-primary hover:bg-quaternary aria-[current=page]:bg-quaternary aria-[current=page]:text-key max-sm:size-9" aria-label="Home" title="Home">
          <HomeIcon size={26} />
        </PrefetchNavLink>
        <SearchField initial={query} onActivate={() => { onNavigate(); if (!searching) navigate('/search'); }} onSearch={(q) => { onNavigate(); navigate(q ? `/search?${new URLSearchParams({ q })}` : '/search'); }} />
        <div className="mixify-listen-shortcut">
          <PrefetchNavLink to="/settings/listen-together" onClick={onNavigate} className="mixify-listen-button" aria-label="Listen Together">
            <span className="mixify-listen-glyph" aria-hidden="true"><Users size={18} /></span>
            <span className="mixify-listen-label" aria-hidden="true">Listen Together</span>
          </PrefetchNavLink>
        </div>
      </div>
      <a className="mixify-kofi-support" href="https://ko-fi.com/mixify" target="_blank" rel="noopener noreferrer" aria-label="Support Mixify on Ko-fi (opens in a new tab)" title="Support Mixify">
        <svg width="25" height="25" viewBox="0 0 28 28" aria-hidden="true" focusable="false">
          <path d="M3 6h17v2h3a4 4 0 0 1 0 8h-4a8 8 0 0 1-8 6h-1a8 8 0 0 1-8-8V7a1 1 0 0 1 1-1Z" fill="#fff" stroke="#101820" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M20 10h3a2 2 0 0 1 0 4h-3" fill="none" stroke="#101820" strokeWidth="1.4" />
          <path d="M11 17.5 6.7 13.4c-2.8-3.1 1.6-5.8 4.3-2.9 2.7-2.9 7.1-.2 4.3 2.9Z" fill="#ff5e5b" />
        </svg>
        <span>Support Mixify</span>
      </a>
    </header>
  );
}
