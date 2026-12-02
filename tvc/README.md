<!-- SPDX-License-Identifier: Apache-2.0 -->

# TVC chuyển động Sirocco Core

TVC tiếng Việt 35 giây, dựng theo mẫu **Ink Press** của video-shotcraft. Phim dùng các nhịp dựng mở thương hiệu, xếp khối trong không gian, đưa từng dòng vào vị trí và ráp các thành phần quanh logo. Bảng màu tím, mint và xanh đậm lấy từ landing Sirocco Core.

## Phân cảnh

| Thời gian | Hình ảnh |
| --- | --- |
| 0–4 giây | Nét biểu tượng được vẽ dần, chữ ép xuống từng nhịp. Máy quay đi xuyên qua quỹ đạo để vào cảnh sau. |
| 4–10 giây | Máy quay vòng quanh một chồng khối. SchoolOps, Eco-Track và bốn dịch vụ lần lượt bay vào sơ đồ Connector v2. |
| 10–17 giây | Một tệp đi qua vùng cách ly, dừng dưới tia quét ClamAV, vào vùng sạch rồi chuyển thành biên nhận quét. |
| 17–22 giây | Đường phản hồi ngắt. Đường tra trạng thái bằng `operationId` xuất hiện để minh họa việc đối soát kết quả đã ghi. |
| 22–29 giây | Máy quay tiến tới cảnh ghi hình công cụ tích hợp. Ba bước kết nối lần lượt vào vị trí bên cạnh. |
| 29–35 giây | Các khối từ bốn phía tập hợp quanh biểu tượng và tên Sirocco Core. |

Các cảnh về kiến trúc và tệp dựa trên [hợp đồng Connector](https://github.com/SIU-Sirocco-2026/sirocco-core/blob/main/docs/CONNECTOR-CONTRACT.md) và [kiến trúc Core](https://github.com/SIU-Sirocco-2026/sirocco-core/blob/main/docs/KIEN-TRUC.md). [Đoạn ghi hình 7 giây](source/onboarding-motion.mp4) lấy phần thao tác trên trình duyệt từ demo Core, kết thúc ở màn hình xác minh. Bản ghi này đi kèm mã nguồn để trình dựng sử dụng trực tiếp.

Các chuyển động tham khảo từ [video-shotcraft](https://github.com/Vincentwei1021/video-shotcraft) dùng bốn công thức `brand-ink-open`, `deck-deal-flyin`, `row-embed` và `outro-group-photo-launch`. Nhạc 120 BPM và hiệu ứng quét, va chạm, ngắt đường truyền được tổng hợp từ mã trong `prepare-media.mjs`. Phông Be Vietnam Pro có giấy phép SIL OFL trong `public/`.

## Kết xuất

Yêu cầu Node.js 22, npm và FFmpeg trong PATH. Chạy từ thư mục này.

```sh
npm ci
npm run render
```

Quy trình kết xuất hai MP4 H.264/AAC 1920×1080 30 fps, ảnh poster và phụ đề WebVTT vào `../media/`. Hai bản dùng chung luồng hình, một bản có nhạc và một bản giữ hiệu ứng âm thanh. Dùng `npm run render -- --stage-only` để xuất trước vào `out/delivery/`.

Dùng `npm run prepare-media` rồi `npm run studio` để mở dự án Remotion. Thời điểm các cảnh, phụ đề và âm thanh nằm trong `src/timeline.json`.
