# Mixify Web Player

A browser-based music experience adapted from BitChord, with Mixify branding, music discovery, playlists, persistent playback and Listen Together.

**Live player:** https://music.mixify.co.in/home

## Development

Install a Node.js version supported by the installed Vite release, then run:

```bash
npm ci --prefix engine
npm run dev
```

Copy `engine/app/.env.example` to `engine/app/.env.local` and configure the public runtime settings for your deployment. Do not commit credentials or local environment files.

```bash
npm run typecheck
npm run test
npm run build
```

The running application is under `engine/app/src`; the top-level `src` directory is retained as a reference.

## Attribution and licensing

Mixify is an adaptation of [BitChord](https://github.com/kushagrasinghx/BitChord), not an independently authored playback engine. Original credits, GPL-3.0 license and component notices are preserved in `engine/NOTICE.md`, `engine/LICENSE` and the relevant source directories. AutoMix retains its AGPL-3.0 notices.

The bundled browser extension requires corresponding-source and publication-policy review before public distribution. Third-party integrations depend on their respective permissions and terms. This preparation does not certify license compliance or a successful build.

## Existing setup and adaptation notes

# Mixify web player — branded local version

This source ZIP updates the **actual running project** (the npm script uses `engine/app/src`).
The top-level `src/` remains an unused reference and is not the running web app.

## Install on Windows
1. **Stop** the running dev server (`Ctrl+C`). Back up your existing `mixify-web` folder.
2. Extract these files into that folder, **overwriting when asked**. Do not delete your
   existing `node_modules` folder: it is deliberately excluded from this ZIP.
3. Install the included Chrome extension: open `chrome://extensions`, turn on
   Developer mode, click **Load unpacked** and select
   `Desktop\mixify-web\engine\extension\mixify-chrome`.
4. Restart the dev server from `Desktop\mixify-web`:

   ```powershell
   npm run dev
   ```

5. Open `http://localhost:5173/extension` in the same Chrome profile.
   It should detect the independent Mixify extension (ID `ejgdckkackjkfjgedmdeonnkjmkokeef`).
6. From `http://localhost:5173/home` test search, play/pause, YouTube Music login,
   Spotify, and optional Discord integration.

To rebuild the web site: `npm run typecheck` then `npm run build`.
Original developer information and license notices remain under `engine/NOTICE.md`
and `engine/LICENSE`. The upstream public Listen Together server URL is **unchanged**;
replace `VITE_PARTY_SERVER_URL` only after deploying your compatible backend.

## What's different?
- Sidebar, Settings, Extension page, mobile banner and playback error messages say Mixify.
- Player favicon and logo mark use the official Mixify Android launcher M logo.
- Mixify-branded extension packages are available on the site at `/extension`.
- Web and extension use the `mixify-bridge` protocol channel and `mixify-events` port.
- Extension ID is separate from BitChord. Old BitChord extension won't satisfy Mixify.
- The `VITE_EXTENSION_ID_CHROMIUM` value in `engine/app/.env` is set to Mixify's key.
- Existing music settings/data keys are deliberately preserved to avoid lost preferences.

**Important:** this includes an adapted compiled extension for local testing, based on
bundles from your upload. Store publication requires a fresh, fully source-built and
policy-reviewed extension. Playback still depends on supported upstream integrations.

## Original Android Mixify app icon

The web favicon, desktop/mobile player logo and browser extension toolbar use the
same official Mixify Android launcher vector (dark navy rounded tile, teal M,
orange play wedge). If the old favicon persists, hard-refresh the webpage;
Chrome extension icon changes need the extension Reload button at
`chrome://extensions`.

## Settings / legal notices
The long About Mixify attribution paragraph was removed from the Settings UI.
A small Open-source licences link at the bottom opens /legal/. The corresponding
source license and original attribution notices remain under engine/ and are
also copied to engine/app/public/legal/ for deployed visibility.

Provide users the exact corresponding source for the published modified build
under GPL-3.0 and applicable component licenses.
