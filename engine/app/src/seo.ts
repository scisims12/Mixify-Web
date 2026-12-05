export const site = 'https://music.mixify.co.in';
export const socialImage = `${site}/mixify-preview.jpg`;
export const publicPages = {
  '/home': { title: 'Mixify – Free Online Music Player', description: 'Listen to your favourite songs, explore playlists and discover new music with Mixify Web Player. Connect supported music services with the Mixify browser extension.' },
  '/new': { title: 'New Music & Releases – Mixify', description: 'Explore new albums, singles, music videos and trending music with Mixify Web Player.' },
  '/extension': { title: 'Mixify Browser Extension – Chrome & Firefox', description: 'Get the Mixify companion extension for Chrome and Firefox to connect supported music services with Mixify Web Player.' },
} as const;
export function pageSeo(path: string) {
  const p = path.replace(/\/+$/, '') || '/home';
  if (Object.hasOwn(publicPages, p)) return { ...publicPages[p as keyof typeof publicPages], canonical: `${site}${p}`, index: true };
  const labels: Record<string, string> = { search: 'Search Music', album: 'Album', artist: 'Artist', playlist: 'Playlist', browse: 'Browse Music', library: 'Your Library', spotify: 'Spotify Playlists', settings: 'Settings', listen: 'Listen Together', invite: 'Listen Together', debug: 'Diagnostics' };
  const special: Record<string, string> = { '/settings/about': 'About Mixify', '/settings/discord': 'Discord Settings', '/settings/listen-together': 'Listen Together' };
  return { title: `${special[p] ?? labels[p.split('/')[1] ?? ''] ?? 'Page Not Found'} – Mixify`, description: 'Mixify Web Player — music discovery and playlists.', canonical: null, index: false };
}
