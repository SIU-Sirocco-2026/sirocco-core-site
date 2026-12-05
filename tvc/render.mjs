// SPDX-License-Identifier: Apache-2.0

import { spawnSync } from "node:child_process";
import { copyFile, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const cwd = fileURLToPath(new URL("./", import.meta.url));
const ffmpeg = process.env.FFMPEG_EXE ?? "ffmpeg";

function run(command, args) {
  const result = spawnSync(command, args, { cwd, stdio: "inherit", windowsHide: true });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}

const delivery = new URL("./out/delivery/", import.meta.url);
await mkdir(delivery, { recursive: true });
if (!process.argv.includes("--reuse-picture")) {
  run(process.execPath, ["prepare-media.mjs"]);
  run(process.execPath, [
    "node_modules/@remotion/cli/remotion-cli.js", "render", "src/index.tsx", "SiroccoCoreTVC",
    "out/picture.mp4", "--muted", "--crf=21", "--concurrency=6", "--image-format=jpeg", "--log=warn",
    ...(process.env.REMOTION_BROWSER_EXE ? [`--browser-executable=${process.env.REMOTION_BROWSER_EXE}`] : []),
  ]);
}

for (const [suffix, music] of [["", true], ["-khong-nhac", false]]) {
  const filename = `sirocco-core-tvc${suffix}.mp4`;
  run(ffmpeg, [
    "-hide_banner", "-loglevel", "error", "-y", "-i", "out/picture.mp4", "-i", "public/generated/sfx.wav",
    ...(music ? ["-i", "public/generated/music.wav", "-filter_complex", "[1:a][2:a]amix=inputs=2:normalize=0,volume=2.05[a]", "-map", "[a]"] : ["-map", "1:a:0"]),
    "-map", "0:v:0", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", "-shortest",
    "-metadata", "title=Sirocco Core", "-metadata", "artist=Team Sirocco", fileURLToPath(new URL(filename, delivery)),
  ]);
}

run(ffmpeg, [
  "-hide_banner", "-loglevel", "error", "-y", "-ss", "2.8", "-i", "out/picture.mp4",
  "-vf", "scale=1440:810", "-frames:v", "1", "-c:v", "libwebp", "-quality", "88",
  fileURLToPath(new URL("sirocco-core-tvc-poster.webp", delivery)),
]);
await copyFile(new URL("./public/generated/sirocco-core-tvc.vi.vtt", import.meta.url), new URL("sirocco-core-tvc.vi.vtt", delivery));
if (!process.argv.includes("--stage-only")) {
  const media = new URL("../media/", import.meta.url);
  await mkdir(media, { recursive: true });
  for (const file of ["sirocco-core-tvc.mp4", "sirocco-core-tvc-khong-nhac.mp4", "sirocco-core-tvc-poster.webp", "sirocco-core-tvc.vi.vtt"]) {
    await copyFile(new URL(file, delivery), new URL(file, media));
  }
}
