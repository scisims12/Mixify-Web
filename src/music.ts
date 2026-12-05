import { callBridge } from './bridge.ts';

export type Song = { videoId: string; title: string; artist: string; artwork?: string };
export const featured: Song[] = [
  { videoId: 'cWMxCE2HTag', title: 'Softly', artist: 'Karan Aujla · Ikky' },
  { videoId: '4tywp83zkmk', title: 'Cheques', artist: 'Shubh' },
  { videoId: 'cl0a3i2wFcc', title: 'G.O.A.T.', artist: 'Diljit Dosanjh' },
  { videoId: 'K9R7KcaettM', title: 'I Really Do...', artist: 'Karan Aujla · Ikky' },
  { videoId: 'VNs_cCtdbPc', title: 'Brown Munde', artist: 'AP Dhillon · Gurinder Gill' },
  { videoId: 'drEgWONDeBE', title: 'Elevated', artist: 'Shubh' },
];
export const cover = (song: Song) => song.artwork || `https://i.ytimg.com/vi/${song.videoId}/hqdefault.jpg`;
export const time = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;

// YouTube's bridge response is not a stable public schema; tolerate missing shelves.
export function parseSongs(data: any): Song[] {
  const sections = data?.contents?.tabbedSearchResultsRenderer?.tabs?.[0]?.tabRenderer?.content?.sectionListRenderer?.contents
    ?? data?.contents?.sectionListRenderer?.contents ?? [];
  const songs: Song[] = [];
  const seen = new Set<string>();
  for (const section of sections) {
    for (const item of section?.musicShelfRenderer?.contents ?? []) {
      const row = item?.musicResponsiveListItemRenderer;
      const cols = row?.flexColumns ?? [];
      const titleRuns = cols[0]?.musicResponsiveListItemFlexColumnRenderer?.text?.runs ?? [];
      const videoId = row?.playlistItemData?.videoId ?? titleRuns[0]?.navigationEndpoint?.watchEndpoint?.videoId;
      const title = titleRuns.map((run: any) => run.text ?? '').join('');
      if (typeof videoId !== 'string' || !/^[\w-]{11}$/.test(videoId) || !title || seen.has(videoId)) continue;
      seen.add(videoId);
      const artist = (cols[1]?.musicResponsiveListItemFlexColumnRenderer?.text?.runs ?? []).map((run: any) => run.text ?? '').join('');
      const artwork = row?.thumbnail?.musicThumbnailRenderer?.thumbnail?.thumbnails?.at(-1)?.url;
      songs.push({ videoId, title, artist, artwork: typeof artwork === 'string' && artwork.startsWith('https://') ? artwork : undefined });
    }
  }
  return songs;
}

export async function searchSongs(query: string): Promise<Song[]> {
  const res = await callBridge<{ body: string }>('yt.fetch', {
    auth: true,
    url: 'https://music.youtube.com/youtubei/v1/search?prettyPrint=false',
    method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ context: { client: { clientName: 'WEB_REMIX', clientVersion: '1.20250101.01.00', hl: 'en', gl: 'IN' } }, query }),
  });
  return parseSongs(JSON.parse(res.body));
}

export function readSongs(key: string): Song[] {
  try {
    const data: unknown = JSON.parse(localStorage.getItem(key) ?? '[]');
    return Array.isArray(data) ? data.filter((s): s is Song => s && typeof s.title === 'string' && typeof s.artist === 'string' && /^[\w-]{11}$/.test(s.videoId)).slice(0, 200) : [];
  } catch { return []; }
}
