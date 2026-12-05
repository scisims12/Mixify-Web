import type { ReactNode } from 'react';
import './Sidebar.css';

type Props = {
  open: boolean;
  view: string;
  connection: string;
  connected: boolean;
  navigate: (view: string) => void;
  search: (query: string) => void;
  notify: (message: string) => void;
  reconnect: () => void;
};
const symbols: Record<string, ReactNode> = {
  search: <><circle cx="10" cy="10" r="6" /><path d="m15 15 5 5" /></>,
  home: <path d="m3 10 9-7 9 7v11h-7v-8h-4v8H3Z" />,
  grid: <><rect x="3" y="3" width="6" height="6" rx="1" /><rect x="15" y="3" width="6" height="6" rx="1" /><rect x="3" y="15" width="6" height="6" rx="1" /><rect x="15" y="15" width="6" height="6" rx="1" /></>,
  clock: <><circle cx="12" cy="12" r="10" /><path d="M12 4v8H5" /></>,
  artist: <><path d="m7 15 9-9m-3-3 5 5M5 12l7 7m-8-3-2 6 6-2M11 4l3-2 8 8-3 3" /></>,
  album: <><rect x="4" y="6" width="16" height="16" rx="2" /><path d="M6 2h12" /></>,
  music: <><path d="M10 17V5l9-3v12M10 8l9-3" /><ellipse cx="7" cy="18" rx="3" ry="2" fill="currentColor" /><ellipse cx="16" cy="15" rx="3" ry="2" fill="currentColor" /></>,
  person: <><rect x="2" y="2" width="20" height="20" rx="2" /><circle cx="12" cy="9" r="3" fill="currentColor" /><path d="M5 21v-3a7 7 0 0 1 14 0v3" fill="currentColor" /></>,
  playlist: <><path d="M3 5h17M3 11h11M3 17h8M18 9v10" /><ellipse cx="15" cy="19" rx="3" ry="2" /></>,
  extension: <path d="M9 3a3 3 0 0 1 6 0v3h5v5a3 3 0 1 1 0 6v4h-6v-2a3 3 0 0 0-6 0v2H3v-7h2a3 3 0 1 0 0-6H3V6h6Z" />,
  settings: <><path d="m10 2 4 0 1 3 3 1 3 0 1 4-2 2 0 3 1 3-3 3-3-1-3 0-2 2-4-1 0-3-1-3-3-1V10l3-1 1-3 0-3Z" /><circle cx="12" cy="12" r="3" /></>,
  logo: <><path d="M5 5c4 2 10 2 14 0M3 10c6 3 13 3 19 1M2 16c6 3 14 4 21 2" strokeWidth="2.5" /></>,
};
function NavIcon({ name }: { name: string }) {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{symbols[name]}</svg>;
}

export default function Sidebar({ open, view, connection, connected, navigate, search, notify, reconnect }: Props) {
  const item = (label: string, icon: string, action: () => void, target?: string) => <button className={`reference-nav-item ${target === view ? 'selected' : ''}`} aria-current={target === view ? 'page' : undefined} onClick={action}><NavIcon name={icon} /><span>{label}</span></button>;
  const spotify = () => notify('Spotify is not connected yet. Your YouTube Music library is still available.');
  return <aside className={`sidebar reference-sidebar ${open ? 'open' : ''}`} aria-label="Mixify sidebar">
    <button className="reference-brand" aria-label="Mixify home" onClick={() => navigate('Home')}><NavIcon name="logo" /><span>Mixify</span></button>
    <div className="reference-scroll">
      <nav aria-label="Discover">
        {item('Search', 'search', () => navigate('Search'), 'Search')}
        {item('Home', 'home', () => navigate('Home'), 'Home')}
        {item('New', 'grid', () => search('new music releases'))}
      </nav>
      <nav className="reference-group" aria-label="Library"><h2>Library</h2>
        {item('Recently Played', 'clock', () => navigate('Recently played'), 'Recently played')}
        {item('Artists', 'artist', () => navigate('Artists'), 'Artists')}
        {item('Albums', 'album', () => navigate('Albums'), 'Albums')}
        {item('Songs', 'music', () => navigate('Songs'), 'Songs')}
        {item('Made for You', 'person', () => navigate('Made for You'), 'Made for You')}
      </nav>
      <nav className="reference-group" aria-label="Playlists"><h2>Playlists</h2>
        {item('All Playlists', 'grid', () => navigate('All Playlists'), 'All Playlists')}
        {item('Liked Music', 'playlist', () => navigate('Liked Music'), 'Liked Music')}
        {item('Moody', 'playlist', () => search('moody chill music'))}
      </nav>
      <nav className="reference-group" aria-label="Spotify"><h2>Spotify</h2>
        {item('All Spotify Playlists', 'grid', spotify)}
        {item('Liked Songs', 'playlist', spotify)}
        {item('DHH motivation 💪', 'playlist', spotify)}
        {item('IJAZAT Radio', 'playlist', spotify)}
      </nav>
    </div>
    <div className="reference-bottom">
      {item('BitChord Extension', 'extension', () => { reconnect(); notify(connection + '. Enable the BitChord extension in Chrome for YouTube Music search.'); })}
      <button className="reference-profile" onClick={() => notify(connected ? connection : 'Your library is saved on this device. No Mixify account is connected.')}><span className="reference-avatar">M</span><span>Your library</span></button>
      <div className="reference-bottom-row"><button onClick={() => notify('The Mixify Android app is not available yet. You can use this web player on your phone.')}>Get the Android app</button><button aria-label="Connection settings" title="Connection settings" onClick={() => { reconnect(); notify(connection); }}><NavIcon name="settings" /></button></div>
    </div>
  </aside>;
}
