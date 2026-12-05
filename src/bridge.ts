const EXT_ID = 'pkddffeebcmhhanjcigilehaeonkkfih';

type ExtensionResponse = { ok?: boolean; result?: unknown; error?: { message?: string } };
type ChromeRuntime = {
  lastError?: { message?: string };
  sendMessage: (id: string, message: unknown, callback: (response?: ExtensionResponse) => void) => void;
};

export function callBridge<T = unknown>(method: string, params: Record<string, unknown> = {}): Promise<T> {
  return new Promise((resolve, reject) => {
    const runtime = (globalThis as typeof globalThis & { chrome?: { runtime?: ChromeRuntime } }).chrome?.runtime;
    if (!runtime?.sendMessage) return reject(new Error('Open Mixify in Chrome with the BitChord extension enabled.'));
    const timeout = setTimeout(() => reject(new Error('Connection timed out. Check the BitChord extension and try again.')), 12000);
    try {
      runtime.sendMessage(EXT_ID, { channel: 'bitchord-bridge', protocol: 1, direction: 'to-extension', id: crypto.randomUUID(), method, params }, (res) => {
        clearTimeout(timeout);
        if (runtime.lastError) return reject(new Error(runtime.lastError.message || 'Extension connection failed.'));
        if (!res?.ok) return reject(new Error(res?.error?.message ?? 'Bridge error'));
        resolve(res.result as T);
      });
    } catch (error) { clearTimeout(timeout); reject(error); }
  });
}
