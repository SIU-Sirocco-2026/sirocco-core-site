// SPDX-License-Identifier: Apache-2.0

import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import { test } from "node:test";

const published = new URL("../dist/", import.meta.url);
const page = new URL("index.html", published);
const html = await readFile(page, "utf8");

test("Trang dẫn tới tài nguyên có trong bản dựng", async () => {
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map(([, id]) => id));
  for (const [, destination] of html.matchAll(/\s(?:href|src|poster)="([^"]+)"/g)) {
    const link = new URL(destination, page);
    if (link.protocol !== "file:") continue;
    if (link.pathname === page.pathname && link.hash) assert.ok(ids.has(link.hash.slice(1)), destination);
    const info = await stat(link);
    assert.ok(info.isFile() && info.size > 0, destination);
  }
});

test("Bản dựng giữ phụ đề, video và sơ đồ", async () => {
  const files = [
    "media/sirocco-core-tvc.mp4",
    "media/sirocco-core-tvc-khong-nhac.mp4",
    "media/sirocco-core-tvc-poster.webp",
    "media/sirocco-core-tvc.vi.vtt",
    "diagrams/kien-truc.html",
    "assets/sirocco-core-logo.svg",
  ];
  for (const file of files) {
    assert.deepEqual(await readFile(new URL(file, published)), await readFile(new URL("../" + file, import.meta.url)), file);
  }
  assert.match(await readFile(new URL("media/sirocco-core-tvc.vi.vtt", published), "utf8"), /^WEBVTT\r?\n/);
});

test("Trang có mục Về chúng tôi với đầy đủ thông tin công khai của đội SIU Sirocco", () => {
  assert.match(html, /id="ve-chung-toi"/);
  assert.match(html, /href="#ve-chung-toi"/);
  assert.match(html, /Thái Hồ Phú Gia/);
  assert.match(html, /Bùi Lê Hồng Tâm/);
  assert.match(html, /Huỳnh Ngọc Như Ý/);
  assert.match(html, /Nguyễn Đặng Thế Vinh/);
  assert.match(html, /SIU-Sirocco-2026\/sirocco-core/);
  assert.doesNotMatch(html, /\bMSSV\b/i);
});
