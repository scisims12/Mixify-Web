import { useRouteSeo } from '@/lib/useSeo';
import { lazy, Suspense, useEffect, useState, type CSSProperties } from 'react';
import { resumeSession } from '@/party/listenTogether';
import { startPartySync } from '@/party/partySync';
import { useDiscordPresence } from '@/playback/discordPresence';
import { startHistoryReporting } from '@/playback/historyReporting';
import { startLivePresence } from '@/playback/livePresence';
import { Outlet } from 'react-router';
import { PrefetchLink } from '@/components/PrefetchLink';
import { config } from '@/config';
import { useExtension } from '@/extension/useExtension';
import { isMobileBrowser } from '@/lib/platform';
import { useUi } from '@/state/ui';
import { useArtworkColor } from '@/lib/artworkColor';
import { usePlayer } from '@/state/player';
import { useKeyboardShortcuts } from './useKeyboardShortcuts';
import { Banner, bannerButtonClass } from './Banner';
import { MobileTopBar } from './MobileTopBar';
import { PlayerBar } from './PlayerBar';
import { SidePanel } from './SidePanel';
import { Sidebar } from './Sidebar';

const mobile = isMobileBrowser();

// It carries am-lyrics; loaded the first time it opens, as the side panel's lyrics are.
const FullScreenPlayer = lazy(() => import('./FullScreenPlayer').then((m) => ({ default: m.FullScreenPlayer })));

/**
 * The app frame (report §1): glass sidebar, the scrolling page, the floating
 * player pill, the side panel, and the bottom band when there is one.
 */
export function AppShell() {
  useRouteSeo();
  const [width, setWidth] = useState(() => {
    try { const saved = localStorage.getItem('mixify-sidebar-width'); const n = saved === null ? 280 : Number(saved); return Number.isFinite(n) ? Math.min(480, Math.max(76, n)) : 280; } catch { return 280; }
  });
  const [expanded, setExpanded] = useState(false);
  const [viewport, setViewport] = useState(window.innerWidth);
  useEffect(() => { const resize = () => setViewport(window.innerWidth); window.addEventListener('resize', resize); return () => window.removeEventListener('resize', resize); }, []);
  const maxWidth = Math.max(280, Math.min(480, viewport - 340));
  const actualWidth = Math.min(width, maxWidth);
  useEffect(() => { if (viewport < 484) setExpanded(false); }, [viewport]);
  const changeWidth = (value: number) => { const next = value < 150 ? 76 : Math.min(maxWidth, Math.max(220, value)); setWidth(next); try { localStorage.setItem('mixify-sidebar-width', String(next)); } catch { /* storage disabled */ } };
  useKeyboardShortcuts();
  // The playing song's colour, for the ambient glow (styles/premium.css).
  const glow = useArtworkColor(usePlayer((s) => s.nowPlaying?.artworkUrl));
  useDiscordPresence();
  // Listen Together: pick a party back up after a reload, and keep the player in step with it.
  useEffect(() => {
    resumeSession();
    return startPartySync();
  }, []);
  // Plays into the account's YouTube Music history (Settings › Share Listening Activity).
  useEffect(() => startHistoryReporting(), []);
  // Counts this tab in the "listening now" figure beside the phone and PC apps.
  useEffect(() => startLivePresence(), []);
  const extension = useExtension();
  const bannerDismissed = useUi((s) => s.installBannerDismissed);
  const dismissBanner = useUi((s) => s.dismissInstallBanner);
  const fullScreen = useUi((s) => s.fullScreen);

  let banner = null;
  if (mobile) {
    banner = (
      <Banner
        title="Mixify is better in the app."
        detail="Phone browsers can’t run the Mixify extension. The Android app has everything."
        action={
          <a className={bannerButtonClass} href={config.androidAppUrl} target="_blank" rel="noreferrer">
            Get the App
          </a>
        }
      />
    );
  } else if (extension.state === 'missing' && !bannerDismissed) {
    banner = (
      <Banner
        title="Play YouTube Music with the Mixify extension."
        detail="Playback, YouTube Music sign-in, Spotify and Discord need the extension. Addons and lyrics work without it."
        action={
          <PrefetchLink className={bannerButtonClass} to="/extension">
            Get the Extension
          </PrefetchLink>
        }
        onDismiss={dismissBanner}
      />
    );
  }

  return (
    <div data-library-expanded={expanded} className="mixify-frame grid h-full grid-rows-[minmax(0,1fr)_auto]" style={{ "--web-navigation-width": `${actualWidth}px`, ...(glow && { "--mix-glow": glow.background }) } as CSSProperties}>
      {/* The side panel slides in from beyond the right edge; never let it scroll the page. */}
      <div className="relative min-h-0 overflow-hidden">
        <Sidebar expanded={expanded} collapsed={!expanded && actualWidth < 150} onCollapse={() => { setExpanded(false); changeWidth(actualWidth < 150 ? 280 : 76); }} onExpand={() => setExpanded(v => !v)} onRestore={() => setExpanded(false)} />
        <div hidden={expanded} className="mixify-sidebar-divider" role="separator" aria-label="Resize library" aria-orientation="vertical" aria-valuemin={76} aria-valuemax={maxWidth} aria-valuenow={actualWidth} tabIndex={0}
          onDoubleClick={() => changeWidth(actualWidth < 150 ? 280 : 76)}
          onKeyDown={(e) => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); changeWidth(actualWidth < 150 && e.key === 'ArrowRight' ? 220 : actualWidth <= 220 && e.key === 'ArrowLeft' ? 76 : actualWidth + (e.key === 'ArrowRight' ? 20 : -20)); } }}
          onPointerDown={(e) => { if (e.button !== 0) return; e.preventDefault(); e.currentTarget.setPointerCapture(e.pointerId); }}
          onPointerMove={(e) => { if (e.currentTarget.hasPointerCapture(e.pointerId)) changeWidth(e.clientX - e.currentTarget.parentElement!.getBoundingClientRect().left); }}
          onPointerUp={(e) => { if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId); }} />
        <MobileTopBar onNavigate={() => setExpanded(false)} />
        {/* The page scrolls under the fixed sidebar and the floating player. */}
        <main
          id="scrollable-page"
          aria-hidden={expanded || undefined}
          style={expanded ? { visibility: 'hidden' } : undefined}
          className="absolute inset-x-0 bottom-0 top-[60px] overflow-x-hidden overflow-y-auto pl-(--web-navigation-width) [scrollbar-gutter:stable] data-tint:bg-(--page-tint) data-tint:transition-[background-color] data-tint:duration-300 data-tint:ease-in max-sm:top-(--mobile-top-bar-height) max-sm:pl-0"
        >
          {/* Clears the floating pill: its height, its offset, and some air. */}
          <div className="min-h-full pb-[calc(var(--player-pill-height)+var(--player-bottom-offset)+40px)]">
            <Outlet />
          </div>
        </main>
        <PlayerBar />
        <SidePanel />
      </div>
      {banner}
      {fullScreen && (
        <Suspense fallback={null}>
          <FullScreenPlayer />
        </Suspense>
      )}
    </div>
  );
}
