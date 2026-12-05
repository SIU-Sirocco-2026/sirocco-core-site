// SPDX-License-Identifier: Apache-2.0

import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { fps, scenes, shots } from "./motion-scenes";

export function Film({ bgm = true }: { bgm?: boolean }) {
  return <AbsoluteFill>
    {shots.map((shot) => {
      const Scene = scenes[shot.id as keyof typeof scenes];
      return <Sequence key={shot.id} name={shot.title} from={shot.start * fps} durationInFrames={shot.duration * fps}>
        <Scene title={shot.title} />
      </Sequence>;
    })}
    <Audio src={staticFile("generated/sfx.wav")} volume={bgm ? 2.05 : 1}/>
    {bgm && <Audio src={staticFile("generated/music.wav")} volume={2.05}/>}
  </AbsoluteFill>;
}
