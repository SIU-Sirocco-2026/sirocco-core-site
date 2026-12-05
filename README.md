<!-- SPDX-License-Identifier: Apache-2.0 -->

<div align="center">
  <img src="assets/sirocco-core-logo.svg" alt="Logo Sirocco Core" width="108" height="108">
  <h1>Website Sirocco Core</h1>
  <p>Trang giới thiệu nền tảng Sirocco Core của đội SIU Sirocco, dự thi OLP Phần mềm nguồn mở 2026.</p>
  <p>
    <strong>Tiếng Việt</strong> · <a href="README.en.md">English</a>
  </p>
  <p>
    <a href="https://core.salgo.io.vn"><img src="https://img.shields.io/badge/Live_Site-core.salgo.io.vn-0F766E?style=flat-square" alt="Live Site core.salgo.io.vn"></a>
    <a href="https://github.com/SIU-Sirocco-2026/sirocco-core-site/releases/tag/v0.1.0"><img src="https://img.shields.io/badge/Release-v0.1.0-0B556B?style=flat-square" alt="Release v0.1.0"></a>
    <a href="LICENSE"><img src="https://img.shields.io/badge/License-Apache--2.0-1F6FEB?style=flat-square" alt="Apache-2.0"></a>
    <img src="https://img.shields.io/badge/Node.js-22.16.0-3C873A?style=flat-square" alt="Node.js 22.16.0">
    <img src="https://img.shields.io/badge/Runtime_Deps-0_npm_packages-1F883D?style=flat-square" alt="Zero npm runtime dependencies">
  </p>
  <p>
    <a href="https://core.salgo.io.vn">Mở trang trực tuyến (core.salgo.io.vn)</a> ·
    <a href="https://github.com/SIU-Sirocco-2026/sirocco-core">Sirocco Core</a> ·
    <a href="https://schoolops.salgo.io.vn">SchoolOps</a> ·
    <a href="https://ecotrack.salgo.io.vn">Eco-Track</a>
  </p>
</div>

---

Website trình bày cách **Sirocco SchoolOps** và **Eco-Track** dùng chung tầng lõi headless **Sirocco Core** qua Connector v2. Người xem có thể khám phá các dịch vụ lõi, chạy minh họa kiểm dịch ClamAV và đối soát journal, xem sơ đồ kiến trúc độc lập và phát video giới thiệu 35 giây kèm phụ đề tiếng Việt.

Website được tách riêng khỏi kho [`sirocco-core`](https://github.com/SIU-Sirocco-2026/sirocco-core) để bảo đảm bản thân tầng hạ tầng lõi luôn thuần headless (không chứa giao diện trình bày hay phụ thuộc frontend).

## Cài đặt và dựng từ mã nguồn

Yêu cầu **Node.js `22.16.0`** (ghim tại [`.nvmrc`](.nvmrc)) và một máy chủ HTTP tĩnh (ví dụ Python 3). Bản dựng website **không cần `npm install`** và không có phụ thuộc npm bên ngoài.

### 1. Từ gói phát hành chính thức (`v0.1.0`)

Tải `sirocco-core-site-0.1.0-source.tar.gz` và `SHA256SUMS` tại [Bản phát hành `v0.1.0`](https://github.com/SIU-Sirocco-2026/sirocco-core-site/releases/tag/v0.1.0):

```bash
sha256sum -c SHA256SUMS
tar -xzf sirocco-core-site-0.1.0-source.tar.gz
cd sirocco-core-site-0.1.0
npm run build
npm test
python3 -m http.server 4317 --bind 127.0.0.1 --directory dist
```

### 2. Từ nhánh mã nguồn Git

```bash
git clone https://github.com/SIU-Sirocco-2026/sirocco-core-site.git
cd sirocco-core-site
npm run build
npm test
python3 -m http.server 4317 --bind 127.0.0.1 --directory dist
```

Mở `http://127.0.0.1:4317/` để xem trực tiếp. Bộ kiểm thử `npm test` đối chiếu toàn bộ tệp nguồn, đích liên kết nội bộ, ảnh poster, video, phụ đề WebVTT và sơ đồ tương tác với bản dựng đầu ra trong `dist/`.

## Cấu trúc mã nguồn

| Đường dẫn | Nội dung |
| --- | --- |
| [index.html](index.html), [style.css](style.css), [site.js](site.js) | Nội dung, giao diện và mô phỏng tương tác kiểm dịch/đối soát bằng HTML/CSS/JS thuần |
| [build.mjs](build.mjs), [test/site.test.mjs](test/site.test.mjs) | Script đóng gói `dist/` và kiểm thử tự động chỉ dùng thư viện chuẩn Node.js |
| [assets/](assets/) | Logo Sirocco Core, ảnh minh họa 3 bước tích hợp và phông Be Vietnam Pro (SIL OFL 1.1) |
| [diagrams/](diagrams/) | Dữ liệu sơ đồ kiến trúc và trình xem độc lập Archify (`kien-truc.html`) |
| [media/](media/) | Hai bản video MP4, ảnh poster WebP và phụ đề tiếng Việt WebVTT |
| [tvc/](tvc/README.md) | Dự án kết xuất video ngoại tuyến tùy chọn (không cần cài để dựng hay triển khai website) |

## Hệ sinh thái SIU Sirocco

- [**Sirocco Core (`v0.2.4`)**](https://github.com/SIU-Sirocco-2026/sirocco-core/releases/tag/v0.2.4) (`Apache-2.0`) — nền tảng hạ tầng headless dùng chung; hồ sơ đối chiếu OLP tại [`docs/OLP-2026.md`](https://github.com/SIU-Sirocco-2026/sirocco-core/blob/main/docs/OLP-2026.md).
- [**Sirocco SchoolOps (`v0.2.4`)**](https://github.com/SIU-Sirocco-2026/sirocco-schoolops/releases/tag/v0.2.4) (`Apache-2.0`) — ứng dụng vận hành cơ sở trường học chạy trực tiếp tại [schoolops.salgo.io.vn](https://schoolops.salgo.io.vn).
- [**Eco-Track (`v2.0.1`)**](https://github.com/SIU-Sirocco-2025/Eco-Track/releases/tag/v2.0.1) (`GPL-3.0-or-later`) — ứng dụng quan trắc & dự báo chất lượng không khí TP.HCM kết nối Core tại [ecotrack.salgo.io.vn](https://ecotrack.salgo.io.vn).

## Giấy phép, lịch sử thay đổi và cộng đồng

- Giấy phép & bản quyền: [LICENSE (Apache-2.0)](LICENSE) · [NOTICE](NOTICE) · [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) · [REUSE.toml](REUSE.toml) · [CITATION.cff](CITATION.cff)
- Theo dõi lỗi & phát hành: [GitHub Issues](https://github.com/SIU-Sirocco-2026/sirocco-core-site/issues) · [CHANGELOG.md](CHANGELOG.md) · [Releases](https://github.com/SIU-Sirocco-2026/sirocco-core-site/releases)
- Quy tắc cộng đồng: [CONTRIBUTING.md](CONTRIBUTING.md) · [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) · [SECURITY.md](SECURITY.md)
