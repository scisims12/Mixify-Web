# Mixify web player

A local Mixify adaptation of the original BitChord web engine. See NOTICE.md and LICENSE.

## Run

Node 22+ is required.

```sh
npm install
npm run dev
```

Open **http://localhost:5173/home** in Chrome with the supplied Mixify 0.4.5
extension enabled. The extension allows exactly localhost:5173; 127.0.0.1 and
other ports are not equivalent. Use Settings / Mixify Extension to view the
actual account and connection status. Sign in to YouTube Music and Spotify in
the same Chrome profile. No passwords or tokens belong in this project.

```sh
npm run typecheck
npm test
npm run build
```

The production output is app/dist. The source is app/src; shared contains the
original bridge contract. Home, New, search, albums, artists, authenticated
library, playlist actions, Spotify matching, playback queue, lyrics, crossfade,
autoplay, Discord and Listen Together retain the upstream implementation.
External playback and account features depend on the connected services and
extension permissions. Built-in browser previews do not have the Chrome extension.

The initial small Mixify app is kept separately in the backup ZIP; the old
mixify-liked and mixify-recent browser keys are not deleted or uploaded.
The new library uses your real YouTube Music account, as BitChord does.

Configuration is in app/.env (and app/.env.production for production builds).
Listen Together defaults to the same Mixify server as the Android app:
https://listen.mixify.co.in. The production URL is injected at Vite build time.
The backend must explicitly allow https://mixify.co.in (and http://localhost:5173
for development) in JAM_ALLOWED_ORIGINS for both REST/CORS and WebSocket.
The /listen?code=... route handles Android invitations, while /invite/:code
remains supported for older links. A new hosting origin also needs an extension build that
explicitly allows that origin. The current local extension is rebuilt from bundled BitChord 0.4.4 code for development; see extension/README.md.
