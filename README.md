<!-- SPDX-License-Identifier: Apache-2.0 -->

<div align="center">
  <img src="assets/sirocco-core-logo.svg" alt="Logo Sirocco Core" width="108" height="108">
  <h1>Website Sirocco Core</h1>
  <p>Trang giới thiệu nền tảng Sirocco Core của Team Sirocco, dự thi OLP Phần mềm nguồn mở 2026.</p>
  <p>
    <a href="https://core.salgo.io.vn"><img src="https://img.shields.io/badge/Live_Site-core.salgo.io.vn-0F766E?style=flat-square" alt="Live Site core.salgo.io.vn"></a>
    <a href="LICENSE"><img src="https://img.shields.io/badge/License-Apache_2.0-1F6FEB?style=flat-square" alt="Apache-2.0"></a>
  </p>
  <p>
    <a href="https://core.salgo.io.vn">Mở trang trực tuyến (core.salgo.io.vn)</a> ·
    <a href="https://github.com/SIU-Sirocco-2026/sirocco-core">Sirocco Core</a> ·
    <a href="https://schoolops.salgo.io.vn">SchoolOps</a> ·
    <a href="https://ecotrack.salgo.io.vn">Eco-Track</a>
  </p>
</div>

Website trình bày cách SchoolOps và Eco-Track dùng chung Core qua Connector v2. Người xem có thể khám phá các dịch vụ, chạy minh họa kiểm dịch và đối soát, xem sơ đồ kiến trúc chi tiết và phát video giới thiệu 35 giây.

## Chạy trên máy

Cần Node.js 22 và Python 3 để phục vụ trang qua HTTP.

```sh
npm run build
python -m http.server 4317 --bind 127.0.0.1 --directory dist
```

Mở [bản xem ở máy cục bộ](http://127.0.0.1:4317/). Trang dùng HTML, CSS và JavaScript thuần. Bản dựng có thể mở tại đường dẫn con trên một máy chủ tĩnh.

```sh
npm test
```

Các phép kiểm tra đối chiếu tệp trang, đích liên kết nội bộ, poster, video, phụ đề và sơ đồ với bản dựng trong `dist/`.

## Mã nguồn

| Đường dẫn | Nội dung |
| --- | --- |
| [index.html](index.html), [style.css](style.css), [site.js](site.js) | Nội dung, trình bày và hành vi tương tác của landing |
| [assets/](assets/) | Logo sản phẩm và phông chữ dùng trên trang |
| [diagrams/](diagrams/) | Dữ liệu sơ đồ kiến trúc và trình xem độc lập |
| [media/](media/) | Hai bản video, poster và phụ đề tiếng Việt |
| [tvc/](tvc/README.md) | Nguồn Remotion và hướng dẫn kết xuất lại |

## Dự án liên quan

- [Sirocco Core (`v0.2.3`)](https://github.com/SIU-Sirocco-2026/sirocco-core) — nền tảng lõi cung cấp các dịch vụ dùng chung; trang giới thiệu tại [core.salgo.io.vn](https://core.salgo.io.vn).
- [Sirocco SchoolOps (`v0.2.3`)](https://github.com/SIU-Sirocco-2026/sirocco-schoolops) — ứng dụng vận hành trường học trực tiếp tại [schoolops.salgo.io.vn](https://schoolops.salgo.io.vn).
- [Eco-Track (`v2.0.1`)](https://github.com/SIU-Sirocco-2025/Eco-Track) — hệ thống quan trắc và dự báo chất lượng không khí kết nối Core tại [ecotrack.salgo.io.vn](https://ecotrack.salgo.io.vn).

## Đóng góp và giấy phép

Xem [cách đóng góp](CONTRIBUTING.md), [quy tắc ứng xử](CODE_OF_CONDUCT.md), [cách báo lỗi bảo mật](SECURITY.md) và [thông tin trích dẫn](CITATION.cff). Mã và nội dung gốc của website dùng [Apache-2.0](LICENSE). Phông chữ, trình xem sơ đồ và các thành phần bên thứ ba có thông báo riêng trong [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) và [NOTICE](NOTICE).
