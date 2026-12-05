<div align="center">

<a href="https://music.mixify.co.in/home">
  <img src="engine/app/public/icon-512.png" width="112" alt="Mixify logo" />
</a>

# Mixify Web Player

**Your music. Your library. Right in your browser.**

A modern browser music experience, adapted from BitChord and maintained with Mixify branding and integrations.

![Web Player](https://img.shields.io/badge/Platform-Web-0BBF9A?style=for-the-badge)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![GPL-3.0](https://img.shields.io/badge/License-GPL--3.0-0BBF9A?style=for-the-badge)

**[Launch Web Player](https://music.mixify.co.in/home)** · [Mixify Website](https://mixify.co.in/) · [Project Case Study](https://portfolio.mixify.co.in/mixify-web.html)

</div>

---

## The Mixify experience

Mixify brings music discovery, your library and playback controls into one browser-based interface. It builds on the open-source BitChord project, with Mixify-specific branding, extension integration and runtime configuration.

| Experience | What it offers |
| :--- | :--- |
| Music discovery | Search and browse music through supported integrations. |
| Your library | Organise playlists, favourites and recently played tracks. |
| Persistent player | Keep playback controls close while navigating the interface. |
| Listen Together | Connect through the configured shared-listening server. |
| Browser extension | Connect the player to supported browser integrations. |
| Responsive interface | Mixify branding across desktop and mobile layouts. |

## Preview

<div align="center">
  <a href="https://portfolio.mixify.co.in/mixify-web.html">
    <img src="https://portfolio.mixify.co.in/mixify-web-player-preview.png" alt="Original Mixify Web Player promotional preview" width="900" />
  </a>
  <p><em>Mixify Web Player — original project preview hosted on the portfolio.</em></p>
</div>

## Technology stack

| Layer | Tools |
| :--- | :--- |
| Interface | React, TypeScript, Tailwind CSS |
| Build tooling | Vite, npm |
| State and data | Zustand, TanStack Query |
| Playback integrations | YouTube.js, HLS.js, Shaka Player |
| Testing | Vitest |
| Browser integration | Mixify-branded Chrome / Chromium and Firefox extensions |

## Getting started

Use a Node.js version supported by the project's Vite release, with npm installed.

```bash
git clone https://github.com/scisims12/Mixify-Web.git
cd Mixify-Web
npm ci --prefix engine
```

Copy `engine/app/.env.example` to `engine/app/.env.local`. Configure the public runtime values for your deployment.

| Variable | Purpose |
| :--- | :--- |
| `VITE_EXTENSION_ID_CHROMIUM` | Compatible Chromium extension identifier |
| `VITE_PARTY_SERVER_URL` | Listen Together server URL; required for the build |
| `VITE_ANDROID_APP_URL` | Android app download destination |

Vite client-side environment variables are exposed to browsers. Never place private credentials in them.

```bash
npm run dev
```

Open the local URL printed by Vite. For the default development port, visit `http://localhost:5173/home`.

### Browser extension (local testing)

#### Chrome / Chromium

1. Open `chrome://extensions` in Chromium or Chrome.
2. Enable Developer mode and choose **Load unpacked**.
3. Select `engine/extension/mixify-chrome`.
4. Visit the local player's `/extension` page to check detection.
5. Test supported integrations using your own accounts and permissions.

#### Firefox (128 or newer)

1. Download the Firefox ZIP from the [Mixify extension page](https://music.mixify.co.in/extension), or use the [bundled Firefox 0.4.6 ZIP](engine/app/public/downloads/mixify-extension-firefox%20%280.4.6%29.zip).
2. Extract the ZIP to a folder.
3. Open `about:debugging#/runtime/this-firefox` in Firefox.
4. Click **Load Temporary Add-on** and select `manifest.json` inside the extracted extension folder.
5. Open the Mixify `/extension` page to verify detection.

**Note:** Firefox removes temporary add-ons when the browser quits. Repeat the loading step after restarting Firefox. A signed permanent add-on is not included in this setup.

The bundled extension contains adapted compiled code for local testing. Store publication requires a fully source-built, policy-reviewed extension and corresponding-source compliance.

### Development commands

| Command | Purpose |
| :--- | :--- |
| `npm run dev` | Start the development server |
| `npm run typecheck` | Check TypeScript |
| `npm run test` | Run tests |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build |

## Project structure

```text
Mixify-Web/
├── engine/
│   ├── app/          # Running web application
│   ├── shared/       # Shared code
│   ├── extension/    # Browser extension
│   ├── docs/         # Technical documentation
│   ├── fixtures/     # Test fixtures
│   ├── LICENSE
│   └── NOTICE.md
├── src/              # Retained reference, not the running app
├── public/
├── package.json
├── LICENSE
└── NOTICE.md
```

## Mixify-specific work

- Mixify branding across the sidebar, settings, extension page and mobile banner.
- Shared launcher identity across web and extension surfaces.
- Independent extension identity and Mixify bridge protocol.
- Runtime configuration for Listen Together and Android app links.
- Existing music preference keys preserved for compatibility.

## Credits & open-source licences

Mixify Web Player is an adaptation of **[BitChord by kushagrasinghx](https://github.com/kushagrasinghx/BitChord)**, based on upstream commit `21356206de5594ca0bdaf4680ca2db68a2287729`. The original playback engine is not claimed as independently authored by Mixify.

- [GNU GPL-3.0 licence](LICENSE)
- [Original attribution and modification notice](engine/NOTICE.md)
- [AutoMix AGPL-3.0 licence](engine/app/src/playback/automix/LICENSE) and [notice](engine/app/src/playback/automix/NOTICE.md)

Distribution must include the applicable licence notices and exact corresponding source for published modified builds. Third-party services remain subject to their permissions and terms. The bundled extension and release build require further compliance review; no build or compliance certification is claimed here.

---

<div align="center">

**Mixify · Music without boundaries**

[Web Player](https://music.mixify.co.in/home) · [Android App](https://mixify.co.in/) · [Portfolio](https://portfolio.mixify.co.in/)

Maintained and adapted by [Priyanshu Sharma](https://github.com/scisims12).

</div>
