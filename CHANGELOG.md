<!-- SPDX-License-Identifier: Apache-2.0 -->

# Nhật ký thay đổi

## [v0.1.0](https://github.com/SIU-Sirocco-2026/sirocco-core-site/releases/tag/v0.1.0) - 2026-12-05

### Added

- Tách website giới thiệu Sirocco Core (`https://core.salgo.io.vn`) thành repository độc lập để giữ tầng lõi `sirocco-core` thuần headless.
- Đóng gói trình xem sơ đồ kiến trúc độc lập (`diagrams/kien-truc.html`), video chuyển động 35 giây kèm phụ đề tiếng Việt WebVTT và minh họa tương tác kiểm dịch ClamAV / đối soát journal.
- Bổ sung bộ kiểm thử bản dựng tĩnh `npm run build && npm test` (không phụ thuộc gói npm ngoài), GitHub Actions CI, `CITATION.cff`, `REUSE.toml`, biểu mẫu Issue tiếng Việt và tài liệu song ngữ (`README.md`, `README.en.md`).
- Đóng gói bản phát hành mã nguồn định dạng mở `sirocco-core-site-0.1.0-source.tar.gz` kèm `SHA256SUMS`.

### Changed

- Đồng bộ liên kết bản phát hành chính thức của hệ sinh thái sang **Sirocco Core `v0.2.4`**, **Sirocco SchoolOps `v0.2.4`** và **Eco-Track `v2.0.1`**.
- Khôi phục phong cách giao diện bo mềm mại cho trang giới thiệu công khai `core.salgo.io.vn` trong khi giữ liên kết bản phát hành `v0.2.4` và nhận diện logo đồng bộ.
- Làm rõ phạm vi giấy phép trong `THIRD_PARTY_NOTICES.md` (tách biệt website `Apache-2.0` không phụ thuộc npm với thư mục dựng phim ngoại tuyến tùy chọn `tvc/`).
