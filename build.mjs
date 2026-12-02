// SPDX-License-Identifier: Apache-2.0

import { copyFile, mkdir } from "node:fs/promises";

const files = [
  "LICENSE",
  "NOTICE",
  "THIRD_PARTY_NOTICES.md",
  "index.html",
  "style.css",
  "site.js",
  "assets/be-vietnam-pro-bold.ttf",
  "assets/be-vietnam-pro-OFL.txt",
  "assets/sirocco-core-logo.svg",
  "assets/ket-noi-cau-hinh.webp",
  "assets/ket-noi-ban-giao.webp",
  "assets/ket-noi-kiem-tra.webp",
  "diagrams/ARCHIFY-NOTICE.txt",
  "diagrams/kien-truc.html",
  "media/sirocco-core-tvc.mp4",
  "media/sirocco-core-tvc-khong-nhac.mp4",
  "media/sirocco-core-tvc-poster.webp",
  "media/sirocco-core-tvc.vi.vtt",
];

const output = new URL("./dist/", import.meta.url);
for (const file of files) {
  const destination = new URL(file, output);
  await mkdir(new URL(".", destination), { recursive: true });
  await copyFile(new URL(file, import.meta.url), destination);
}
console.log("Đã dựng trang tĩnh Sirocco Core trong dist.");
