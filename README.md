<div align="center">

<a href="https://music.mixify.co.in/home">
  <img src="engine/app/public/icon-512.png" width="112" alt="Mixify logo" />
</a>

# Mixify Web Player

**Your music. Your library. Right in your browser.**

A modern browser music experience with a custom Mixify interface, music discovery, playlists and shared listening.

![Web Player](https://img.shields.io/badge/Platform-Web-0BBF9A?style=for-the-badge)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![GPL-3.0](https://img.shields.io/badge/License-GPL--3.0-0BBF9A?style=for-the-badge)

**[Launch Web Player](https://music.mixify.co.in/home)** · [Mixify Website](https://mixify.co.in/) · [Project Case Study](https://portfolio.mixify.co.in/mixify-web.html)

<p align="center"><a href="#the-mixify-experience">Features</a> · <a href="#preview">Preview</a> · <a href="#getting-started">Setup</a> · <a href="#community--support">Support</a> · <a href="#credits--open-source-licences">Licences</a> · <a href="https://music.mixify.co.in/home">Web Player</a></p>

</div>

> <img src="https://img.shields.io/badge/Important-0BBF9A?style=flat-square&logo=info&logoColor=white" alt="Important" />
>
> Mixify Web Player is an independent third-party music client. It is not affiliated with, endorsed by, or sponsored by Google, YouTube or YouTube Music. Use it in accordance with applicable laws and service terms.

---

## The Mixify experience

Mixify brings music discovery, your library and playback controls into one browser-based interface. Its visual identity, theme and interface design are customised by Priyanshu Sharma, with open-source playback foundations and integrations credited below.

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

## Design & development by Priyanshu Sharma

- Custom Mixify visual identity, theme, interface layouts and styling across the web player.
- Mixify branding across the sidebar, settings, extension page and mobile banner.
- Shared launcher identity across web and extension surfaces.
- Independent extension identity and Mixify bridge protocol.
- Runtime configuration for Listen Together and Android app links.
- Existing music preference keys preserved for compatibility.

<h2 align="center">Community &amp; Support</h2>

<p align="center">
  Connect with the Mixify community and help keep
  the Mixify project growing. 💚
</p>

<p align="center">
  <a href="https://t.me/mixify20">
    <img src="https://img.shields.io/badge/Telegram-Updates-008F75?style=for-the-badge&logo=telegram&logoColor=white" height="30" />
  </a>
  &nbsp;
  <a href="https://t.me/MixifyCommunityy">
    <img src="https://img.shields.io/badge/Telegram-Community-0BBF9A?style=for-the-badge&logo=telegram&logoColor=white" height="30" />
  </a>
  &nbsp;
  <a href="https://discord.gg/qtVYB2wyH3">
    <img src="https://img.shields.io/badge/Discord-Join_us-5865F2?style=for-the-badge&logo=discord&logoColor=white" height="30" />
  </a>
</p>

<p align="center">
  <a href="https://ko-fi.com/mixify">
    <img src="https://storage.ko-fi.com/cdn/kofi3.png?v=6" height="45" alt="Support Mixify on Ko-fi" />
  </a>
  &nbsp;
  <a href="https://github.com/sponsors/scisims12">
    <img src="https://img.shields.io/badge/GitHub-Sponsors-C74C8A?style=for-the-badge&logo=githubsponsors&logoColor=white" height="45" />
  </a>
</p>

<br />

<p align="center">
  <img src="https://raw.githubusercontent.com/MixifyTeam/Mixify/main/assets/paytm-qr.png" width="230" alt="Scan and Support Mixify via UPI" />
</p>

<p align="center">
  <strong>Scan &amp; Support Mixify</strong>
  <br />
  <sub>Support using any compatible UPI app.</sub>
</p>

<p align="center">
  <a href="https://github.com/scisims12/Mixify-Web">
    <img src="https://img.shields.io/github/stars/scisims12/Mixify-Web?style=for-the-badge&logo=github&label=Star%20Mixify%20Web&labelColor=24212B&color=9D8963" height="30" />
  </a>
</p>

<h2 align="center">Help shape Mixify</h2>

Found a bug or have an idea? [Open an issue](https://github.com/scisims12/Mixify-Web/issues). Feedback and bug reports are welcome.

<details>
<summary><strong>Reporting a bug</strong></summary>

Check existing issues first and include your browser version, operating system, extension version, steps to reproduce and relevant screenshots or logs with private information removed. For sensitive issues, follow [SECURITY.md](SECURITY.md).

</details>

<details>
<summary><strong>Building from source</strong></summary>

Follow the [getting started guide](#getting-started) for installation, browser extension setup and development commands.

</details>

## Credits & open-source licences

The Mixify Web Player theme and interface design are customised by Priyanshu Sharma. The repository's existing source notices identify **[BitChord by kushagrasinghx](https://github.com/kushagrasinghx/BitChord)** as an upstream code foundation (commit `21356206de5594ca0bdaf4680ca2db68a2287729`). This attribution is for reused source code and components, not a claim that BitChord designed the current Mixify theme. Original copyright and component licences remain intact.

- [GNU GPL-3.0 licence](LICENSE)
- [Original attribution and modification notice](engine/NOTICE.md)
- [AutoMix AGPL-3.0 licence](engine/app/src/playback/automix/LICENSE) and [notice](engine/app/src/playback/automix/NOTICE.md)

Distribution must include the applicable licence notices and exact corresponding source for published modified builds. Third-party services remain subject to their permissions and terms. The bundled extension and release build require further compliance review; no build or compliance certification is claimed here.

---

<div align="center">

**Mixify · Music without boundaries**

[Web Player](https://music.mixify.co.in/home) · [Android App](https://mixify.co.in/) · [Portfolio](https://portfolio.mixify.co.in/)

Designed and maintained by [Priyanshu Sharma](https://github.com/scisims12).

</div>
