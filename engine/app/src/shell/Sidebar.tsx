import { ArrowUpRight, Settings, PanelLeftClose, PanelLeftOpen, Maximize2, Minimize2, ChevronRight } from 'lucide-react';
import { MdOutlineExtension } from 'react-icons/md';
import { PrefetchNavLink } from '@/components/PrefetchLink';
import { CollectionCover, LikedMusicCover } from '@/components/music/CollectionCover';
import {
  AllPlaylistsIcon,
  NewIcon,
  type NavIconProps,
} from '@/components/icons/NavIcons';
import { hrefFor } from '@/components/music/links';
import { config } from '@/config';
import { useLibraryPlaylists, useSignedIn } from '@/data/music/queries';
import { useSpotifyPlaylists } from '@/data/spotify/queries';
import { useExtensionUpdate } from '@/extension/useExtensionUpdate';
import { useSpotifySignedIn } from '@/extension/useSpotifyAuth';
import { useUi } from '@/state/ui';
import { AccountButton } from './AccountButton';

interface NavItem {
  to: string;
  label: string;
  Icon: (props: NavIconProps) => React.ReactNode;
}

const PRIMARY: NavItem[] = [
  { to: '/new', label: 'New', Icon: NewIcon },
];

// A sidebar row; NavLink sets aria-current on the page's own row.
const item =
  'group flex h-9 items-center gap-2 mb-0.5 p-1 rounded-nav type-body-reduced text-primary hover:bg-quinary aria-[current=page]:bg-nav-selected';
// Apple's glyphs, drawn at 24px (their 24-unit box), which the user preferred to Apple's own 28px.
const icon = 'inline-grid size-6 flex-none place-items-center text-primary group-aria-[current=page]:text-key';
const navLabel = 'min-w-0 truncate';
// "Library", "Playlists" (report §1: 12px/15px 600, secondary, padding 4px 8px).
const sectionHeader = 'mt-4 px-2 py-1 type-callout-emphasized text-secondary';
const list = 'flex flex-col';

function NavList({ items, onNavigate }: { items: NavItem[]; onNavigate: () => void }) {
  return (
    <ul className={list}>
      {items.map(({ to, label, Icon }) => (
        <li key={to}>
          <PrefetchNavLink to={to} title={label} aria-label={label} className={item} onClick={onNavigate}>
            <Icon size={24} className={icon} />
            <span className={navLabel}>{label}</span>
          </PrefetchNavLink>
        </li>
      ))}
    </ul>
  );
}

/** Library and Playlists (report §1), once YouTube requests are made as the user. */
function LibraryNav({ onNavigate }: { onNavigate: () => void }) {
  const playlists = useLibraryPlaylists();
  return (
    <>
      <h2 className="mixify-collection-heading">
        <PrefetchNavLink to="/library/playlists" end aria-label="All Playlists" title="All Playlists" className={`${sectionHeader} mixify-section-link`} onClick={onNavigate}>
          <AllPlaylistsIcon size={22} className="mixify-section-icon" />
          <span>Playlists</span><ChevronRight size={14} className="mixify-section-arrow" />
        </PrefetchNavLink>
      </h2>
      <ul className={`${list} mixify-playlist-list`}>
        {(playlists.data ?? []).map((playlist) => (
          <li key={playlist.id}>
            <PrefetchNavLink to={hrefFor(playlist) ?? '/library/playlists'} title={playlist.title} aria-label={playlist.title} className={`${item} mixify-collection-row`} onClick={onNavigate}>
              { /^(VL)?LM$/.test(playlist.id) ? <LikedMusicCover src={playlist.thumbnail} /> : <CollectionCover fallback={playlist.thumbnail} /> }
              <span className="mixify-collection-meta"><span>{playlist.title}</span><small>{playlist.subtitle || "Playlist"}</small></span>
            </PrefetchNavLink>
          </li>
        ))}
      </ul>
    </>
  );
}

/** Spotify's playlists, once the extension can read them as the user (prompt §7.1). */
function SpotifyNav({ onNavigate }: { onNavigate: () => void }) {
  const playlists = useSpotifyPlaylists();
  return (
    <>
      <h2 className="mixify-collection-heading">
        <PrefetchNavLink to="/spotify" end aria-label="All Spotify Playlists" title="All Spotify Playlists" className={`${sectionHeader} mixify-section-link`} onClick={onNavigate}>
          <AllPlaylistsIcon size={22} className="mixify-section-icon" />
          <span>Spotify</span><ChevronRight size={14} className="mixify-section-arrow" />
        </PrefetchNavLink>
      </h2>
      <ul className={`${list} mixify-playlist-list`}>
        {(playlists.data ?? []).map((playlist) => (
          <li key={playlist.id}>
            <PrefetchNavLink to={`/spotify/playlist/${encodeURIComponent(playlist.id)}`} title={playlist.name} aria-label={playlist.name} className={`${item} mixify-collection-row`} onClick={onNavigate}>
              <CollectionCover fallback={playlist.imageUrl} />
              <span className="mixify-collection-meta"><span>{playlist.name}</span><small>{playlist.owner || "Spotify"}</small></span>
            </PrefetchNavLink>
          </li>
        ))}
      </ul>
    </>
  );
}

/** The left glass sidebar (report §1). */
export function Sidebar({ collapsed, expanded, onCollapse, onExpand, onRestore }: { collapsed: boolean; expanded: boolean; onCollapse: () => void; onExpand: () => void; onRestore: () => void }) {
  const drawerOpen = useUi((s) => s.drawerOpen);
  const setDrawerOpen = useUi((s) => s.setDrawerOpen);
  const update = useExtensionUpdate();
  const signedIn = useSignedIn();
  const spotifySignedIn = useSpotifySignedIn();
  const close = () => { setDrawerOpen(false); onRestore(); };

  return (
    <>
      {/* Below 484px the sidebar is a drawer opened from the top bar's menu button. */}
      <nav
        className="mixify-library absolute bottom-0 top-[60px] left-0 max-sm:top-0 z-(--z-web-chrome) flex w-(--web-navigation-width) flex-col glass-material max-sm:w-[min(300px,82vw)] max-sm:-translate-x-full max-sm:shadow-glass max-sm:transition-transform max-sm:duration-(--duration-panel) max-sm:ease-panel max-sm:data-[open=true]:translate-none"
        data-open={drawerOpen}
        data-collapsed={collapsed}
        data-expanded={expanded}
        aria-label="Main"
      >
        <div className="mixify-library-heading flex h-14 shrink-0 items-center gap-2 px-4">
          <button className="mixify-collapse grid size-8 shrink-0 place-items-center rounded-nav hover:bg-quinary max-sm:hidden" onClick={onCollapse} title={collapsed ? 'Expand library' : 'Collapse library'} aria-label={collapsed ? 'Expand library' : 'Collapse library'}>{collapsed ? <PanelLeftOpen size={20}/> : <PanelLeftClose size={20}/>}</button>
          <span className="mixify-library-title flex-1 font-semibold">Your Library</span>
          <button className="mixify-expand grid size-8 place-items-center rounded-nav hover:bg-quinary max-sm:hidden" onClick={onExpand} aria-label="Toggle wide library" title="Toggle wide library">{expanded ? <Minimize2 size={17}/> : <Maximize2 size={17}/>}</button>
        </div>
        <div className="mixify-library-scroll min-h-0 flex-1 overflow-y-auto pr-3 pl-5 [scrollbar-width:none]">
          <NavList items={PRIMARY} onNavigate={close} />
          {signedIn && <LibraryNav onNavigate={close} />}
          {spotifySignedIn && <SpotifyNav onNavigate={close} />}
        </div>
        <div className="mixify-library-footer flex flex-col gap-2 pt-3 pr-3 pb-5 pl-5">
          <PrefetchNavLink to="/extension" className={item} onClick={close}>
            {/* Chrome's own toolbar glyph for extensions (Material "extension"). */}
            <span className={icon}>
              <MdOutlineExtension size={18} />
            </span>
            <span className={navLabel}>Mixify Extension</span>
            {update.state === 'available' && (
              <span className="ml-auto rounded-[10px] bg-key px-[7px] py-0.5 type-subhead-emphasized text-white" title={`Version ${update.latest.version} is available`}>
                Update
              </span>
            )}
          </PrefetchNavLink>
          <AccountButton />
          <div className="flex items-center justify-between">
            <a className="inline-flex items-center gap-1 ps-1 type-callout text-primary hover:underline" href={config.androidAppUrl} target="_blank" rel="noreferrer">
              <span>Mixify Android app</span>
              <ArrowUpRight size={14} strokeWidth={2} />
            </a>
            <PrefetchNavLink to="/settings" className="grid size-7 place-items-center rounded-nav text-secondary hover:bg-quinary hover:text-primary aria-[current=page]:bg-quinary aria-[current=page]:text-primary" aria-label="Settings" title="Settings" onClick={close}>
              <Settings size={17} strokeWidth={1.9} />
            </PrefetchNavLink>
          </div>
        </div>
      </nav>
      {drawerOpen && <div className="absolute inset-0 z-[calc(var(--z-web-chrome)-1)] hidden bg-scrim max-sm:block" onClick={close} aria-hidden="true" />}
    </>
  );
}
