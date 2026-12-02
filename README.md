<!-- SPDX-License-Identifier: Apache-2.0 -->

<div align="center">
  <img src="assets/sirocco-core-logo.svg" alt="Logo Sirocco Core" width="108" height="108">
  <h1>Website Sirocco Core</h1>
  <p>Trang giới thiệu nền tảng Sirocco Core của Team Sirocco, dự thi OLP Phần mềm nguồn mở 2026.</p>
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

- [Sirocco Core](https://github.com/SIU-Sirocco-2026/sirocco-core) cung cấp các dịch vụ dùng chung.
- [Sirocco SchoolOps](https://github.com/SIU-Sirocco-2026/sirocco-schoolops) minh họa quy trình vận hành trường học.
- [Eco-Track](https://github.com/SIU-Sirocco-2025/Eco-Track) tích hợp quy trình xác minh và đối soát dữ liệu chất lượng không khí.

## Đóng góp và giấy phép

Xem [cách đóng góp](CONTRIBUTING.md), [quy tắc ứng xử](CODE_OF_CONDUCT.md) và [cách báo lỗi bảo mật](SECURITY.md). Mã và nội dung gốc của website dùng [Apache-2.0](LICENSE). Phông chữ, trình xem sơ đồ và các thành phần bên thứ ba có thông báo riêng trong [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) và [NOTICE](NOTICE).
