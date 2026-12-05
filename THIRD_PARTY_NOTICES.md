<!-- SPDX-License-Identifier: Apache-2.0 -->

# Thông báo bên thứ ba

Mã và nội dung gốc của website (`index.html`, `style.css`, `site.js`, `build.mjs`, `test/site.test.mjs`) được phát hành theo giấy phép **Apache-2.0** ([LICENSE](LICENSE)) và **không phụ thuộc bất kỳ gói npm ngoài nào** khi dựng (`npm run build`) hoặc kiểm thử (`npm test`) — chỉ dùng thư viện chuẩn của Node.js 22.

## 1. Thành phần đi kèm bản dựng website

| Thành phần | Giấy phép & ghi nhận |
| --- | --- |
| Be Vietnam Pro | Phông dùng cho website và video. Giấy phép [SIL OFL 1.1](assets/be-vietnam-pro-OFL.txt). |
| Archify 3.3.0 | Trình xem được nhúng trong `diagrams/kien-truc.html`. Xem [thông báo đi kèm](diagrams/ARCHIFY-NOTICE.txt), gồm phần **Apache-2.0** và thông báo **MIT** lịch sử. Giấy phép nhúng cho phông của trình xem nằm trong chính tệp HTML. |

## 2. Công cụ tùy chọn để dựng lại video (`tvc/`)

Thư mục `tvc/` chỉ phục vụ việc kết xuất lại video giới thiệu 35 giây ngoại tuyến và **không cần cài đặt** để dựng, kiểm thử hoặc triển khai website.

| Thành phần | Giấy phép & phạm vi |
| --- | --- |
| Remotion (`remotion@4.0.484`, `@remotion/cli@4.0.484`) | Công cụ kết xuất video tùy chọn trong `tvc/`. Áp dụng **Remotion License** gốc (source-available, miễn phí cho cá nhân, sinh viên và tổ chức tối đa 3 người — không phải giấy phép OSI và được loại trừ khỏi giấy phép `Apache-2.0` của website). |
| React (`19.2.7`), React DOM (`19.2.7`), TypeScript (`6.0.3`), `@types/react` (`19.2.17`) | Phụ thuộc trong `tvc/package-lock.json`, giữ nguyên giấy phép **MIT** / **Apache-2.0** gốc của từng gói. |
| video-shotcraft | Các công thức mở logo, xếp khối và ráp khối ở đoạn kết được tham khảo và điều chỉnh cho Sirocco Core. Xem [dự án video-shotcraft](https://github.com/Vincentwei1021/video-shotcraft). |

Phần hình của công cụ tích hợp lấy từ đoạn ghi hình demo do Team Sirocco cung cấp. Nhạc nền và hiệu ứng âm thanh của video được tạo từ mã trong [prepare-media.mjs](tvc/prepare-media.mjs).
