// SPDX-License-Identifier: Apache-2.0

import { Film } from "./Film";
import { duration, fps, height, scenes, shots, width } from "./motion-scenes";

export const WORKBENCH = {
  name: "TVC Sirocco Core",
  fps,
  width,
  height,
  total: duration,
  background: "#0d1024",
  original: Film,
  shots: shots.map(shot => ({
    id: shot.id,
    label: shot.title,
    from: shot.start * fps,
    duration: shot.duration * fps,
    component: scenes[shot.id as keyof typeof scenes],
    props: { title: shot.title },
    schema: [{ type: "text", key: "title", label: "Tiêu đề", default: shot.title }],
  })),
  sfx: [{ from: 0, duration, src: "generated/sfx.wav", volume: 2.05 }],
  bgm: [{ from: 0, duration, src: "generated/music.wav", volume: 2.05 }],
};
