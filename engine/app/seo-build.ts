// Generate crawler-visible metadata for the public routes; keep the SPA bundle intact.
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
export function writeSeoPages(outDir: string, pages: Record<string, {title: string; description: string}>, site: string) {
  const original = readFileSync(join(outDir, 'index.html'), 'utf8');
  const esc = (s: string) => s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
  for (const [route, info] of Object.entries(pages)) {
    const url = site + route;
    const html = original.replace(/<title>[^<]*<\/title>/, `<title>${esc(info.title)}</title>`)
      .replace(/(<meta (?:name|property)="(?:description|og:description|twitter:description)" content=")[^"]*(")/g, `$1${esc(info.description)}$2`)
      .replace(/(<meta (?:name|property)="(?:og:title|twitter:title)" content=")[^"]*(")/g, `$1${esc(info.title)}$2`)
      .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
      .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`);
    writeFileSync(join(outDir, route.slice(1)+'.html'), html);
  }
}
