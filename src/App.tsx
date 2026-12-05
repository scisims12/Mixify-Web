import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { callBridge } from './bridge';
import { cover, featured, readSongs, searchSongs, time } from './music';
import type { Song } from './music';
import './App.css';
import Sidebar from './Sidebar';

type Player = { loadVideoById: (id: string) => void; playVideo: () => void; pauseVideo: () => void; seekTo: (n: number, allow: boolean) => void; setVolume: (n: number) => void; getCurrentTime: () => number; getDuration: () => number; destroy: () => void };
declare global { interface Window { YT?: { Player: new (el: HTMLElement, options: object) => Player }; onYouTubeIframeAPIReady?: () => void } }
type IconName = 'home' | 'search' | 'clock' | 'music' | 'heart' | 'disc' | 'list' | 'play' | 'pause' | 'next' | 'previous' | 'shuffle' | 'repeat' | 'volume' | 'plus' | 'close' | 'menu' | 'video' | 'check' | 'headphones';
function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    home: <><path d="m3 10 9-7 9 7v10H7V10h10v10" /></>,
    search: <><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 5 5" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    music: <><path d="M9 18V5l11-2v13M9 9l11-2" /><ellipse cx="6" cy="18" rx="3" ry="2.5" /><ellipse cx="17" cy="16" rx="3" ry="2.5" /></>,
    heart: <path d="M20.8 4.8a5.5 5.5 0 0 0-7.8 0L12 5.9l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.4a5.5 5.5 0 0 0 0-7.8Z" />,
    disc: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="2" /><path d="M6 12a6 6 0 0 1 6-6m0 12a6 6 0 0 0 6-6" /></>,
    list: <><path d="M9 6h12M9 12h12M9 18h12M3 6h1M3 12h1M3 18h1" /></>,
    play: <path d="m8 4 12 8-12 8Z" fill="currentColor" stroke="none" />,
    pause: <><path d="M7 5v14M17 5v14" strokeWidth="4" /></>,
    next: <><path d="m5 5 11 7-11 7Z" fill="currentColor" stroke="none" /><path d="M19 5v14" /></>,
    previous: <><path d="m19 5-11 7 11 7Z" fill="currentColor" stroke="none" /><path d="M5 5v14" /></>,
    shuffle: <><path d="M3 6h3c5 0 7 12 12 12h3m-4-4 4 4-4 3M3 18h3c2 0 3-2 4-4m4-4c1-2 2-4 4-4h3m-4-3 4 3-4 4" /></>,
    repeat: <><path d="M4 10V6h15l-3-3m4 11v4H5l3 3M19 6l-3 3M5 18l3-3" /></>,
    volume: <><path d="m11 4-6 5H2v6h3l6 5ZM15 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14" /></>,
    plus: <path d="M12 5v14M5 12h14" />,
    close: <path d="m6 6 12 12M6 18 18 6" />,
    menu: <path d="M4 6h16M4 12h16M4 18h16" />,
    video: <><rect x="2" y="5" width="14" height="14" rx="3" /><path d="m16 10 6-4v12l-6-4" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    headphones: <><path d="M3 14v-3a9 9 0 0 1 18 0v3" /><rect x="3" y="12" width="4" height="8" rx="2" /><rect x="17" y="12" width="4" height="8" rx="2" /></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}
function IconButton({ name, label, onClick, active = false, disabled = false }: { name: IconName; label: string; onClick: () => void; active?: boolean; disabled?: boolean }) {
  return <button className={`icon-button ${active ? 'active' : ''}`} aria-label={label} title={label} aria-pressed={active} disabled={disabled} onClick={onClick}><Icon name={name} /></button>;
}
const artists = [{ name: 'Karan Aujla', song: featured[0] }, { name: 'Shubh', song: featured[1] }, { name: 'Diljit Dosanjh', song: featured[2] }, { name: 'AP Dhillon', song: featured[4] }];
const mixes = [{ name: 'Punjabi essentials', caption: 'Big hooks. Bigger energy.', query: 'Punjabi hits', color: 'green', icon: 'ਪੰ' }, { name: 'Late night drives', caption: 'Just you and the open road.', query: 'Punjabi chill', color: 'purple', icon: '☾' }, { name: 'Desi hip-hop', caption: 'Bars that hit different.', query: 'Seedhe Maut Divine', color: 'orange', icon: 'द' }, { name: 'On repeat', caption: 'Find your next favourite.', query: 'Hindi hits', color: 'blue', icon: '∞' }];

export default function App() {
  const [view, setView] = useState('Home');
  const [query, setQuery] = useState('');
  const [searched, setSearched] = useState('');
  const [songs, setSongs] = useState<Song[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [connection, setConnection] = useState('Checking connection');
  const [connected, setConnected] = useState(false);
  const [liked, setLiked] = useState<Song[]>(() => readSongs('mixify-liked'));
  const [recent, setRecent] = useState<Song[]>(() => readSongs('mixify-recent'));
  const [current, setCurrent] = useState<Song | null>(null);
  const [queue, setQueue] = useState<Song[]>(featured);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState(false);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(70);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [notice, setNotice] = useState('');
  const player = useRef<Player | null>(null);
  const playerContainer = useRef<HTMLDivElement>(null);
  const searchInput = useRef<HTMLInputElement>(null);
  const request = useRef(0);
  const state = useRef({ queue, current, shuffle, repeat, volume });
  state.current = { queue, current, shuffle, repeat, volume };

  const connect = () => {
    setConnection('Checking connection');
    callBridge('yt.setConnected', { connected: true }).then(() => callBridge<{ signedIn: boolean }>('yt.authState', { refresh: true })).then(s => {
      setConnected(s.signedIn); setConnection(s.signedIn ? 'YouTube Music connected' : 'Sign in to YouTube Music');
    }).catch(() => { setConnected(false); setConnection('Connect music extension'); });
  };
  useEffect(() => { connect(); }, []);
  useEffect(() => {
    try { localStorage.setItem('mixify-liked', JSON.stringify(liked)); localStorage.setItem('mixify-recent', JSON.stringify(recent)); }
    catch { setNotice('Browser storage is unavailable. Your library will last for this session.'); }
  }, [liked, recent]);
  useEffect(() => { if (!notice) return; const timer = setTimeout(() => setNotice(''), 5000); return () => clearTimeout(timer); }, [notice]);

  function selectSong(song: Song, list?: Song[]) {
    if (list) setQueue(list);
    setCurrent(song); setPosition(0); setDuration(0); setPlaying(false);
    setRecent(prev => [song, ...prev.filter(s => s.videoId !== song.videoId)].slice(0, 50));
    if (player.current && ready) player.current.loadVideoById(song.videoId);
  }
  function next(direction = 1) {
    const s = state.current;
    if (!s.queue.length) return;
    const index = s.queue.findIndex(song => song.videoId === s.current?.videoId);
    const offset = s.shuffle && direction === 1 && s.queue.length > 1 ? 1 + Math.floor(Math.random() * (s.queue.length - 1)) : direction;
    selectSong(s.queue[(Math.max(index, 0) + offset + s.queue.length) % s.queue.length]);
  }
  const nextRef = useRef(next); nextRef.current = next;

  useEffect(() => {
    let disposed = false;
    const init = () => {
      if (disposed || !window.YT || !playerContainer.current) return;
      const mount = document.createElement('div'); playerContainer.current.replaceChildren(mount);
      player.current = new window.YT.Player(mount, {
        width: '100%', height: '220', playerVars: { playsinline: 1, origin: location.origin },
        events: {
          onReady: () => { if (disposed) return; setReady(true); player.current?.setVolume(state.current.volume); if (state.current.current) player.current?.loadVideoById(state.current.current.videoId); },
          onStateChange: (event: { data: number }) => {
            if (disposed) return;
            setPlaying(event.data === 1);
            if (event.data === 0) {
              if (state.current.repeat) { player.current?.seekTo(0, true); player.current?.playVideo(); }
              else nextRef.current();
            }
          },
          onError: () => { if (!disposed) { setPlaying(false); setNotice('This video cannot play here. Use “Open on YouTube” in the player.'); } },
        },
      });
    };
    if (window.YT?.Player) init();
    else {
      window.onYouTubeIframeAPIReady = init;
      if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
        const script = document.createElement('script'); script.src = 'https://www.youtube.com/iframe_api'; script.onerror = () => setNotice('YouTube could not load. Check your connection and reload.'); document.head.append(script);
      }
    }
    const timer = setInterval(() => { if (player.current?.getCurrentTime) { setPosition(player.current.getCurrentTime() || 0); setDuration(player.current.getDuration() || 0); } }, 500);
    return () => { disposed = true; clearInterval(timer); player.current?.destroy(); player.current = null; if (window.onYouTubeIframeAPIReady === init) delete window.onYouTubeIframeAPIReady; };
  }, []);

  const togglePlay = () => { if (!current) selectSong(featured[0], featured); else if (!ready) setNotice('YouTube player is loading. Please try again shortly.'); else if (playing) player.current?.pauseVideo(); else player.current?.playVideo(); };
  const toggleLike = (song: Song) => setLiked(prev => prev.some(s => s.videoId === song.videoId) ? prev.filter(s => s.videoId !== song.videoId) : [song, ...prev]);
  const navigate = (page: string) => { setView(page); setMobileMenu(false); if (page === 'Search') searchInput.current?.focus(); window.scrollTo({ top: 0 }); };
  async function search(value: string) {
    const term = value.trim(); if (!term) return;
    const id = ++request.current; setQuery(term); setSearched(term); setLoading(true); setError(''); setSongs([]); navigate('Search');
    try { const results = await searchSongs(term); if (id === request.current) setSongs(results); }
    catch (e) { if (id === request.current) setError(e instanceof Error ? e.message : 'Search failed. Please try again.'); }
    finally { if (id === request.current) setLoading(false); }
  }
  const card = (song: Song, list: Song[]) => <article className="song-card" key={song.videoId}>
    <button className="artwork" onClick={() => selectSong(song, list)} aria-label={`Play ${song.title}`}>
      <img src={cover(song)} alt="" loading="lazy" /><span className="artwork-shade" /><span className="card-play"><Icon name="play" size={24} /></span>
      {current?.videoId === song.videoId && <span className="now-badge">{playing ? 'PLAYING' : 'SELECTED'}</span>}
    </button>
    <div className="card-meta"><button className="song-title" onClick={() => selectSong(song, list)}>{song.title}</button><IconButton name="heart" label={`${liked.some(s => s.videoId === song.videoId) ? 'Unlike' : 'Like'} ${song.title}`} active={liked.some(s => s.videoId === song.videoId)} onClick={() => toggleLike(song)} /></div>
    <p title={song.artist}>{song.artist}</p>
  </article>;
  const heading = (title: string, subtitle?: string, action?: () => void) => <div className="section-heading"><div><h2>{title}</h2>{subtitle && <p>{subtitle}</p>}</div>{action && <button className="text-button" onClick={action}>View all</button>}</div>;
  const library = view === 'Liked Music' ? liked : view === 'Recently played' ? recent : view === 'Songs' ? [...new Map([...liked, ...recent, ...featured].map(song => [song.videoId, song])).values()] : queue;

  return <div className="app-shell">
    {mobileMenu && <button className="nav-backdrop" aria-label="Close navigation" onClick={() => setMobileMenu(false)} />}
    <Sidebar open={mobileMenu} view={view} connection={connection} connected={connected} navigate={navigate} search={search} notify={setNotice} reconnect={connect} />
    <main>
      <header className="topbar"><div className="mobile-toggle"><IconButton name="menu" label="Open navigation" onClick={() => setMobileMenu(true)} /></div><span className="breadcrumb">Discover <span>/</span> <strong>{view}</strong></span><form className="search-box" onSubmit={e => { e.preventDefault(); search(query); }}><Icon name="search" size={19} /><input ref={searchInput} aria-label="Search songs, artists or albums" placeholder="Search songs, artists, albums..." value={query} onChange={e => setQuery(e.target.value)} /><button type="submit" aria-label="Search"><Icon name="search" size={17} /></button></form><div className="avatar" title="Local library">M</div></header>
      <div className="page-content">
        {view === 'Home' || view === 'Made for You' ? <>
          <div className="page-heading"><div><p className="eyebrow">A LITTLE MUSIC. A BETTER DAY.</p><h1>Your daily soundtrack<span>.</span></h1><p>Old favourites. New discoveries. All your vibes.</p></div><span className="music-tag"><Icon name="headphones" size={17} /> Made for your mood</span></div>
          <div className="chips"><button className="chip selected" onClick={() => navigate('Home')}>For you</button>{['Punjabi', 'Hindi', 'Hip-hop', 'Chill', 'Workout'].map(chip => <button className="chip" key={chip} onClick={() => search(`${chip} music`)}>{chip}</button>)}</div>
          <section className="feature-banner" aria-label="Featured mix"><div className="feature-copy"><span className="feature-label"><span className="mini-wave">▥</span> THE MIXIFY EDIT</span><h2>Turn it up.<br />Make it yours.</h2><p>Punjabi favourites for your everyday rotation.</p><button className="primary-button" onClick={() => selectSong(featured[0], featured)}><Icon name="play" size={18} />Play the mix</button><span className="feature-count">6 tracks · Handpicked for you</span></div><div className="feature-art" aria-hidden="true"><img className="record-back" src={cover(featured[2])} alt="" /><div className="vinyl"><span /></div><img className="record-front" src={cover(featured[0])} alt="" /><span className="record-label">IN YOUR ROTATION</span></div></section>
          <section>{heading('On your radar', 'A few favourites to get you started.', () => { setQueue(featured); navigate('Queue'); })}<div className="song-grid">{featured.map(song => card(song, featured))}</div></section>
          <section>{heading('Find your frequency', 'There’s a mix for every version of you.')}<div className="mix-grid">{mixes.map(mix => <button className={`mix-card ${mix.color}`} key={mix.name} onClick={() => search(mix.query)}><span className="mix-word">{mix.icon}</span><span className="mix-brand">MIXIFY SELECTS</span><strong>{mix.name}</strong><small>{mix.caption}</small><span className="mix-play"><Icon name="play" /></span></button>)}</div></section>
          <section>{heading('Artists you might love', 'Go deeper into their sound.')}<div className="artist-grid">{artists.map(artist => <button className="artist-card" key={artist.name} onClick={() => search(artist.name)}><img src={cover(artist.song)} alt="" /><div><strong>{artist.name}</strong><small>Explore artist</small></div><Icon name="search" size={17} /></button>)}</div></section>
          {recent.length > 0 && <section>{heading('Pick up where you left off', undefined, () => navigate('Recently played'))}<div className="song-grid">{recent.slice(0, 6).map(song => card(song, recent))}</div></section>}
        </> : view === 'Artists' ? <section>{heading('Artists', 'Explore your favourite sounds.')}<div className="artist-grid">{artists.map(artist => <button className="artist-card" key={artist.name} onClick={() => search(artist.name)}><img src={cover(artist.song)} alt="" /><div><strong>{artist.name}</strong><small>Explore artist</small></div><Icon name="search" size={17} /></button>)}</div></section> : view === 'Albums' ? <section>{heading('Albums')}<div className="empty-state"><Icon name="disc" size={40} /><h2>Your album collection</h2><p>Album library sync is not connected yet. You can search for an album to find its songs.</p><button className="primary-button" onClick={() => navigate('Search')}>Search music</button></div></section> : view === 'All Playlists' ? <section>{heading('All Playlists', 'Your collections, in one place.')}<div className="mix-grid"><button className="mix-card purple" onClick={() => navigate('Liked Music')}><span className="mix-brand">YOUR COLLECTION</span><strong>Liked Music</strong><small>{liked.length} songs</small></button><button className="mix-card blue" onClick={() => navigate('Queue')}><span className="mix-brand">UP NEXT</span><strong>Play queue</strong><small>{queue.length} songs</small></button><button className="mix-card green" onClick={() => search('moody chill music')}><span className="mix-brand">DISCOVER</span><strong>Moody</strong><small>Find your next chill mix</small></button></div></section> : view === 'Search' ? <><div className="page-heading"><div><p className="eyebrow">FIND YOUR NEXT FAVOURITE</p><h1>{searched ? `Results for “${searched}”` : 'What’s your mood?'}</h1><p>{loading ? 'Searching YouTube Music…' : searched && !error ? `${songs.length} songs found` : 'Search your favourite songs and artists.'}</p></div></div>{error ? <div className="empty-state" role="alert"><Icon name="headphones" size={40} /><h2>Let’s connect your music</h2><p>{error}</p><p>Open this app in Chrome with the BitChord extension enabled, and sign in to YouTube Music.</p><div className="empty-actions"><button className="primary-button" onClick={() => search(searched)}>Try again</button><a href="https://music.youtube.com" target="_blank" rel="noreferrer">Open YouTube Music</a></div></div> : loading ? <div className="song-grid" aria-label="Loading songs">{Array.from({ length: 6 }, (_, i) => <div key={i} className="skeleton" />)}</div> : songs.length ? <div className="song-grid">{songs.map(song => card(song, songs))}</div> : <div className="empty-state"><Icon name="search" size={40} /><h2>{searched ? 'No songs found' : 'A whole world of music'}</h2><p>{searched ? 'Try a different song name or artist.' : 'Use the search bar above, or start with an artist below.'}</p><div className="chips">{artists.map(a => <button className="chip" key={a.name} onClick={() => search(a.name)}>{a.name}</button>)}</div></div>}</> : <><div className="library-hero"><span className="library-cover"><Icon name={view === 'Liked Music' ? 'heart' : view === 'Recently played' ? 'clock' : 'list'} size={52} /></span><div><p className="eyebrow">YOUR COLLECTION</p><h1>{view}</h1><p>{library.length} songs · On this device</p>{library.length > 0 && <button className="primary-button" onClick={() => selectSong(library[0], library)}><Icon name="play" size={18} />Play all</button>}</div></div>{library.length ? <div className="track-list">{library.map((song, index) => <div className={`track-row ${current?.videoId === song.videoId ? 'current-track' : ''}`} key={song.videoId}><span className="track-number">{index + 1}</span><button className="track-main" onClick={() => selectSong(song, library)}><img src={cover(song)} alt="" /><span><strong>{song.title}</strong><small>{song.artist}</small></span></button><IconButton name="heart" label={`Like ${song.title}`} active={liked.some(s => s.videoId === song.videoId)} onClick={() => toggleLike(song)} /><IconButton name="play" label={`Play ${song.title}`} onClick={() => selectSong(song, library)} />{view === 'Queue' && <IconButton name="close" label={`Remove ${song.title} from queue`} onClick={() => setQueue(prev => prev.filter(s => s.videoId !== song.videoId))} />}</div>)}</div> : <div className="empty-state"><Icon name="music" size={40} /><h2>{view === 'Liked Music' ? 'Your favourites belong here' : 'Your next listen is waiting'}</h2><p>{view === 'Liked Music' ? 'Tap the heart on a song to save it to your collection.' : 'Play a song from Home or search for something you love.'}</p><button className="primary-button" onClick={() => navigate('Home')}>Explore music</button></div>}</>}
        <footer className="page-footer"><span>Mixify<span className="brand-dot">.</span></span><p>Good music. Your space.</p><small>Playback via YouTube</small></footer>
      </div>
    </main>
    <aside className={`video-panel ${current ? 'visible' : ''}`} aria-label="YouTube player"><div className="video-heading"><span><Icon name="video" size={16} /> NOW PLAYING</span><button className="text-button" onClick={() => { player.current?.pauseVideo(); setCurrent(null); setPlaying(false); }}>Close</button></div><div ref={playerContainer} className="youtube-container" /><div className="video-caption"><strong>{current?.title}</strong>{current && <a href={`https://www.youtube.com/watch?v=${current.videoId}`} target="_blank" rel="noreferrer">Open on YouTube</a>}</div></aside>
    <div className="player-bar" aria-label="Playback controls"><div className="playing-track">{current ? <img src={cover(current)} alt="" /> : <span className="empty-cover"><Icon name="music" size={25} /></span>}<div><strong>{current?.title ?? 'Your next favourite awaits'}</strong><small>{current?.artist ?? 'Pick a song. Find your rhythm.'}</small></div><IconButton name="heart" label="Like current song" disabled={!current} active={!!current && liked.some(s => s.videoId === current.videoId)} onClick={() => current && toggleLike(current)} /></div><div className="center-controls"><div className="transport"><IconButton name="shuffle" label="Shuffle" active={shuffle} onClick={() => setShuffle(!shuffle)} /><IconButton name="previous" label="Previous song" disabled={!current} onClick={() => position > 3 ? player.current?.seekTo(0, true) : next(-1)} /><button className="main-play" aria-label={playing ? 'Pause' : 'Play'} onClick={togglePlay}><Icon name={playing ? 'pause' : 'play'} size={23} /></button><IconButton name="next" label="Next song" disabled={!current || !queue.length} onClick={() => next()} /><IconButton name="repeat" label="Repeat current song" active={repeat} onClick={() => setRepeat(!repeat)} /></div><div className="progress"><span>{time(position)}</span><input aria-label="Seek playback" type="range" min="0" max={duration || 1} step="0.1" value={Math.min(position, duration || 1)} disabled={!duration} onChange={e => { const value = Number(e.target.value); player.current?.seekTo(value, true); setPosition(value); }} /><span>{time(duration)}</span></div></div><div className="extra-controls"><IconButton name="list" label="Open queue" active={view === 'Queue'} onClick={() => navigate('Queue')} /><IconButton name="volume" label={volume === 0 ? 'Unmute' : 'Mute'} active={volume === 0} onClick={() => { const value = volume === 0 ? 70 : 0; setVolume(value); player.current?.setVolume(value); }} /><input type="range" aria-label="Volume" min="0" max="100" value={volume} onChange={e => { setVolume(Number(e.target.value)); player.current?.setVolume(Number(e.target.value)); }} /><span className="quality">YT</span></div></div>
    {notice && <div className="toast" role="status">{notice}<IconButton name="close" label="Dismiss notification" onClick={() => setNotice('')} /></div>}
  </div>;
}
