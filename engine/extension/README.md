# Mixify companion extension — local preview

Mixify developer: Priyanshu Sharma

Upstream extension by Kushagra Singh and contributors (GPL-3.0), https://api.github.com/repositories/1330968562
This version starts from the upstream 0.4.4 extension bundles,
then patches branding, origin allowlists, public key, Firefox ID and bridge channel.
It retains core playback, YouTube Music and Spotify integrations. Discord is optional.
This is a **rebranded unpacked development build**, not a source-build or audited store submission.
Rebuild from the original extension source (including applicable GPL notices and
corresponding source) before publishing a Chrome Web Store or Mozilla Add-ons release.

Chrome/Edge extension ID (from the public key): `ejgdckkackjkfjgedmdeonnkjmkokeef`
Chrome unpacked directory: `engine/extension/mixify-chrome`
Firefox temporary add-on zip: `engine/app/public/downloads/mixify-extension-firefox (0.4.6).zip`
Trusted site origins: https://mixify.co.in, https://music.mixify.co.in, https://mixify-player.pages.dev and http://localhost:5173.
Make sure the web player uses `http://localhost:5173`, not `http://127.0.0.1:5173`.

For local Chrome installation, go to chrome://extensions, enable Developer Mode,
then Load unpacked and choose `engine/extension/mixify-chrome`.
The extension must show **Mixify** and be allowed on localhost.
After loading it, reload the web player. The /extension page should report Installed.
Keep the unpacked folder in the same location; Chrome may disable the extension
if the folder is moved after installation.

**Security note:** the original extension requests cookie-related permissions for YouTube
Music and Spotify and optional scripting for Discord. Review them and obtain explicit
user consent before production distribution. Never collect users' auth cookies in the web app.

The extension icon matches the Mixify Android launcher. Reload it at chrome://extensions after replacing its files.
