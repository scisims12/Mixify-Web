# Third-party notices

This document is an initial inventory, not a certification or exhaustive dependency licence report.

| Component | Licence or status | Source and notices |
| --- | --- | --- |
| Upstream web engine by Kushagra Singh and contributors | GPL-3.0 | [Upstream project](https://api.github.com/repositories/1330968562), [adaptation notice](engine/NOTICE.md), [licence](engine/LICENSE) |
| AutoMix | AGPL-3.0 | [Upstream](https://github.com/heydavidf/automix), [notice](engine/app/src/playback/automix/NOTICE.md), [licence](engine/app/src/playback/automix/LICENSE) |
| essentia.js | AGPL-3.0, per AutoMix notice | [Component attribution](engine/app/src/playback/automix/NOTICE.md) |
| idb | ISC, per AutoMix notice | [Component attribution](engine/app/src/playback/automix/NOTICE.md) |
| Companion extension | Derived from the upstream GPL-3.0 code | [Extension adaptation notes](engine/extension/README.md); complete corresponding modified source and reproducible build remain to be verified |

Upstream source baseline: commit 21356206de5594ca0bdaf4680ca2db68a2287729, as recorded in the existing adaptation notice.

The root [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) preserve the existing project licence and attribution. Component-specific licences continue to apply. The upstream AutoMix notice describes upstream source availability; it does not establish that the current Mixify deployment satisfies its own obligations.

## Before distribution

- Verify exact corresponding source and build instructions for each distributed web and extension build.
- Inventory all direct and transitive dependencies in engine/package-lock.json, bundled assets, model weights and their applicable licence notices.
- Preserve copyright, attribution and required licence texts in distributed artifacts.
- Review GPLv3 and AGPLv3 obligations, including applicable network source availability, for the combined application.
- Review browser-store policies, privacy disclosures and third-party service permissions separately from copyright licensing.

This inventory does not grant rights to third-party music, artwork, APIs or services.
