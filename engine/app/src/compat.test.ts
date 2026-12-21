import { describe, expect, it } from 'vitest';
import { migrateSettings, partyProtocols, previousNamespace } from './compat';

describe('Mixify upgrades', () => {
  it('selects the build-time prefix for older deployments and accepts matching invites', async () => {
    const { parseInvite } = await import('./party/invite');
    const prefix = import.meta.env.VITE_COMPAT_NAMESPACE?.trim().toLowerCase() || 'mixify';
    expect(previousNamespace || 'mixify').toBe(prefix);
    expect(partyProtocols('example')).toEqual([prefix + '.v1', prefix + '.token.example']);
    expect(parseInvite(prefix + '://party/Ab12Cd')?.code).toBe('AB12CD');
    expect(parseInvite('mixify://party/AB12CD')?.code).toBe('AB12CD');
  });
  it('uses the specified server protocol and keeps authentication out of the URL', () => {
    expect(partyProtocols('test', '')).toEqual(['mixify.v1', 'mixify.token.test']);
    expect(partyProtocols('test', 'previous')).toEqual(['previous.v1', 'previous.token.test']);
  });
  it('copies known preferences once, preserving both the originals and newer Mixify values', () => {
    const data = new Map([['old:player', 'v1'], ['old:lyrics', 'v1'], ['old:other', 'other'],
      ['mixify:lyrics', 'v2'], ['old:party-session', 'session']]);
    const storage = { getItem: (k: string) => data.get(k) ?? null, setItem: (k: string, v: string) => { data.set(k, v); } };
    migrateSettings(storage, 'old');
    expect(data.get('mixify:player')).toBe('v1');
    expect(data.get('old:player')).toBe('v1');
    expect(data.get('mixify:lyrics')).toBe('v2');
    expect(data.has('mixify:other')).toBe(false);
    expect(data.has('mixify:party-session')).toBe(false);
    data.delete('mixify:player');
    migrateSettings(storage, 'old');
    expect(data.has('mixify:player')).toBe(false);
  });
  it('keeps temporary room state inside its own tab and respects leaving a party', () => {
    const data = new Map([['old:party-session', 'session'], ['old:deviceId', 'device']]);
    const storage = { getItem: (k: string) => data.get(k) ?? null, setItem: (k: string, v: string) => { data.set(k, v); } };
    migrateSettings(storage, 'old', true);
    expect(data.get('mixify:party-session')).toBe('session');
    expect(data.has('mixify:deviceId')).toBe(false);
    data.delete('mixify:party-session');
    migrateSettings(storage, 'old', true);
    expect(data.has('mixify:party-session')).toBe(false);
  });
});
