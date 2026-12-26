# Himchiii-surprise — Himchi's Little Universe 🐰

A mobile-friendly, original static storybook garden and mini-game collection. No account, backend, tracking or dependency installation is needed. Stars, the virtual bunny, bouquet and wishes persist in local storage (not private from others using the same browser). The site does not collect or send answers to any server.

## Run
```sh
npm test
npm run build
python -m http.server 8000 --directory dist
```

Open http://localhost:8000. Node 20+ is required for building/testing. For full browser tests: install Python Playwright, then use `python -m playwright install chromium` and `python tests/browser_smoke.py`.

## Publish
Create a public GitHub repository and push the contents of this directory to its main branch. In Settings → Pages, select **GitHub Actions** as the Source. The workflow runs unit and browser tests on push/PR and publishes main only after they pass. It builds a separate `dist/` folder with relative links, so project-subpath hosting works.

## Content
Original garden and café art remain bundled. The previous garden-film asset is retained, but Dream Cinema is a placeholder and does not load or play a video. Music links open Spotify search pages; no Arijit Singh recordings are bundled. The mascot is fictional; the name is customizable. A gentle, indirect letter and rotating lantern notes are optional; no response is required. A February 26 birthday countdown switches to a celebratory room on the visitor’s local date. Static birthday content is not a private secret. The page requests that search engines not index it, but this does not restrict access to a public website or repository. No details about past relationships or real pet photos are published.

## Future releases
More quiz packs, illustrated worlds, outfits, and narrative chapters can be added independently of the static foundation.

## Version 1.2
17 explorable rooms, 15 original mini-games, 15 four-result quiz packs, 30 letters, 40 rotating smiles, 12 collectible virtual treasures, an illustrated café, a customizable room, an imaginary chocolate maker, and a locally stored notebook. No network calls are made by activity interactions; the Melody Room opens explicit third-party song-search links. The gift is not a private website, and birthday content is client-side.

## Version 1.3
An optional three-chapter animated welcome, world filters, surprise room picker, daily three-star gift, twenty bunny outfits, and a short original AI-generated garden instrumental. The track starts only on an explicit click and can be paused anytime; the Spotify search links are separate.

## Version 1.3.1
Dream Cinema remains an accessible room, but no video is loaded or played. The original assets are unchanged. Future images may use properly licensed external rabbit photography, with attribution when required.

## Version 1.4 — The Little Gift Collection
Four original, interactive gift journeys inspired by general digital-gift ideas: a six-light trail revealing a letter, a mailbox of 30 individually sealed letters with favorites and open history, a six-page album with an editable local-only keepsake, and a one-time birthday capsule with four sequential reveals. The 26 February 2027 capsule opens at midnight India time, based on the viewer's clock; it is a playful client-side reveal, not a secure lock or secret. The existing storage key and hug count are retained, including on upgrade; no global reset control is exposed. The hug scene and café now show visible animated feedback and the café offers topping selection and serving. Existing media stays unchanged, and no video is loaded.

## Version 1.5 — Moonflower
The first screen is now an original, interactive Three.js garden: a floating moss island, a small sculpted bunny, a seed, a watering vessel and falling droplets, growing leaves, a flower that opens as the visitor holds a button, then a personal letter, illustrated favorite things and a keepsake. No video or copyrighted music is added. A reduced-motion-compatible CSS scene works when WebGL is unavailable. The 3D library is pinned and served locally; the static build uses content-versioned script and stylesheet paths to prevent mixed-release browser caches. Existing gift and hug data remains stored under the original key. Run `npm ci` before `npm run build`.
