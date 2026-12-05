import { ListMusic, ThumbsUp } from 'lucide-react';
import { usePlaylist } from '@/data/music/queries';
import { Artwork } from './Artwork';
export function CollectionCover({ fallback, tracks = [], large = false }: { fallback: string | null; tracks?: readonly { thumbnail: string | null }[]; large?: boolean }) {
  const images = [...new Set(tracks.map(t => t.thumbnail).filter((url): url is string => !!url))].slice(0,4);
  return <div className={large ? 'w-full overflow-hidden rounded-artwork-lg' : 'mixify-collection-cover'}>
    {images.length === 4 ? <div className="grid aspect-square grid-cols-2 grid-rows-2 overflow-hidden">{images.map(url => <Artwork key={url} src={url} displayWidth={large ? 135 : 24} radius={0}/>)}</div> : fallback || images[0] ? <Artwork src={fallback || images[0] || null} displayWidth={large ? 270 : 160} radius={0}/> : <div className="grid aspect-square place-items-center bg-quinary text-secondary"><ListMusic size={large ? 64 : 20}/></div>}
  </div>;
}
export function LibraryPlaylistCover({ id, fallback }: { id: string; fallback: string | null }) {
  const playlist = usePlaylist(id);
  return <CollectionCover fallback={fallback} tracks={playlist.data?.pages[0]?.tracks}/>;
}

export function LikedMusicCover({ large = false, src = null }: { large?: boolean; src?: string | null }) { return <div className={`mixify-liked-cover ${large ? "mixify-liked-large" : "mixify-collection-cover"}`}>{src ? <Artwork src={src} displayWidth={large ? 270 : 160} radius={0} /> : <ThumbsUp aria-hidden="true" fill="currentColor" strokeWidth={1.5}/>}</div>; }
