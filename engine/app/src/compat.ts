// Existing hosting environments can opt into an earlier server namespace during migration.
const previous = import.meta.env.VITE_COMPAT_NAMESPACE?.trim().toLowerCase() ?? '';
export const previousNamespace = /^[a-z][a-z0-9-]{0,39}$/.test(previous) && previous !== 'mixify' ? previous : '';

export function partyProtocols(token: string, namespace = previousNamespace): string[] {
  const protocol = namespace || 'mixify';
  return [`${protocol}.v1`, `${protocol}.token.${token}`];
}

const preferences = [
  'player', 'lyrics', 'video-quality', 'apple', 'spotify', 'discord', 'history',
  'party', 'deviceId', 'party-kicked', 'presence-id', 'debug:clients',
];
const tabSettings = ['install-banner-dismissed', 'party-session'];

export function migrateSettings(storage: Pick<Storage, 'getItem' | 'setItem'>, namespace: string, tab = false) {
  if (!namespace || namespace === 'mixify') return;
  const marker = 'mixify:migrated-v1';
  if (storage.getItem(marker)) return;
  for (const field of tab ? tabSettings : preferences) {
    const key = 'mixify:' + field;
    if (storage.getItem(key) !== null) continue;
    const saved = storage.getItem(namespace + ':' + field);
    if (saved !== null) storage.setItem(key, saved);
  }
  storage.setItem(marker, '1');
}
