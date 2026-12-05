<!-- SPDX-License-Identifier: Apache-2.0 -->

<div align="center">
  <img src="assets/sirocco-core-logo.svg" alt="Sirocco Core Logo" width="108" height="108">
  <h1>Sirocco Core Website</h1>
  <p>Official product showcase and interactive architecture landing site for Sirocco Core (Team SIU Sirocco, OLP Open-Source Software 2026).</p>
  <p>
    <a href="README.md">Tiếng Việt</a> · <strong>English</strong>
  </p>
  <p>
    <a href="https://core.salgo.io.vn"><img src="https://img.shields.io/badge/Live_Site-core.salgo.io.vn-0F766E?style=flat-square" alt="Live Site core.salgo.io.vn"></a>
    <a href="https://github.com/SIU-Sirocco-2026/sirocco-core-site/releases/tag/v0.1.0"><img src="https://img.shields.io/badge/Release-v0.1.0-0B556B?style=flat-square" alt="Release v0.1.0"></a>
    <a href="LICENSE"><img src="https://img.shields.io/badge/License-Apache--2.0-1F6FEB?style=flat-square" alt="Apache-2.0"></a>
    <img src="https://img.shields.io/badge/Node.js-22.16.0-3C873A?style=flat-square" alt="Node.js 22.16.0">
    <img src="https://img.shields.io/badge/Runtime_Deps-0_npm_packages-1F883D?style=flat-square" alt="Zero npm runtime dependencies">
  </p>
  <p>
    <a href="https://core.salgo.io.vn">Live Website (core.salgo.io.vn)</a> ·
    <a href="https://github.com/SIU-Sirocco-2026/sirocco-core">Sirocco Core</a> ·
    <a href="https://schoolops.salgo.io.vn">SchoolOps</a> ·
    <a href="https://ecotrack.salgo.io.vn">Eco-Track</a>
  </p>
</div>

---

This repository hosts the standalone showcase website for **Sirocco Core** (`https://core.salgo.io.vn`), kept strictly separate from [`sirocco-core`](https://github.com/SIU-Sirocco-2026/sirocco-core) so the Tier-1 infrastructure core remains 100% headless with zero presentation or frontend dependencies.

Visitors can explore shared Core services, run interactive simulations of ClamAV file quarantine and idempotent journal reconciliation, inspect the standalone architecture diagram, and watch the 35-second product video with Vietnamese WebVTT captions.

## Build & Verify From Source

Requires **Node.js `22.16.0`** (pinned in [`.nvmrc`](.nvmrc)) and any static HTTP server (such as Python 3). Building and testing the website requires **zero external npm packages** (no `npm install` needed).

### 1. From Official Release (`v0.1.0`)

Download `sirocco-core-site-0.1.0-source.tar.gz` and `SHA256SUMS` from [Release `v0.1.0`](https://github.com/SIU-Sirocco-2026/sirocco-core-site/releases/tag/v0.1.0):

```bash
sha256sum -c SHA256SUMS
tar -xzf sirocco-core-site-0.1.0-source.tar.gz
cd sirocco-core-site-0.1.0
npm run build
npm test
python3 -m http.server 4317 --bind 127.0.0.1 --directory dist
```

### 2. From Git Repository

```bash
git clone https://github.com/SIU-Sirocco-2026/sirocco-core-site.git
cd sirocco-core-site
npm run build
npm test
python3 -m http.server 4317 --bind 127.0.0.1 --directory dist
```

Open `http://127.0.0.1:4317/`. Running `npm test` verifies all internal links, assets, poster image, videos, WebVTT captions, and architecture diagram inside `dist/`.

## Repository Structure

| Path | Description |
| --- | --- |
| [index.html](index.html), [style.css](style.css), [site.js](site.js) | Pure HTML/CSS/JavaScript landing site and interactive flow simulations |
| [build.mjs](build.mjs), [test/site.test.mjs](test/site.test.mjs) | Zero-dependency Node.js static builder and test suite |
| [assets/](assets/) | Sirocco Core SVG logo, onboarding visuals, and Be Vietnam Pro font (SIL OFL 1.1) |
| [diagrams/](diagrams/) | Architecture JSON model and standalone Archify viewer (`kien-truc.html`) |
| [media/](media/) | Pre-rendered MP4 product videos, WebP poster, and Vietnamese WebVTT subtitles |
| [tvc/](tvc/README.md) | Optional offline video rendering project (not required to build, test, or deploy the site) |

## SIU Sirocco Ecosystem

- [**Sirocco Core (`v0.2.4`)**](https://github.com/SIU-Sirocco-2026/sirocco-core/releases/tag/v0.2.4) (`Apache-2.0`) — shared headless DX-OS infrastructure layer.
- [**Sirocco SchoolOps (`v0.2.4`)**](https://github.com/SIU-Sirocco-2026/sirocco-schoolops/releases/tag/v0.2.4) (`Apache-2.0`) — campus facility operations & safety application at [schoolops.salgo.io.vn](https://schoolops.salgo.io.vn).
- [**Eco-Track (`v2.0.1`)**](https://github.com/SIU-Sirocco-2025/Eco-Track/releases/tag/v2.0.1) (`GPL-3.0-or-later`) — Ho Chi Minh City air quality monitoring & 24h LSTM forecasting connected to Core at [ecotrack.salgo.io.vn](https://ecotrack.salgo.io.vn).

## License & Governance

- Licensing & notices: [LICENSE (Apache-2.0)](LICENSE) · [NOTICE](NOTICE) · [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) · [REUSE.toml](REUSE.toml) · [CITATION.cff](CITATION.cff)
- Issue tracker & releases: [GitHub Issues](https://github.com/SIU-Sirocco-2026/sirocco-core-site/issues) · [CHANGELOG.md](CHANGELOG.md) · [Releases](https://github.com/SIU-Sirocco-2026/sirocco-core-site/releases)
- Community policies: [CONTRIBUTING.md](CONTRIBUTING.md) · [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) · [SECURITY.md](SECURITY.md)
