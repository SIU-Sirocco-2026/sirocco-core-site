// SPDX-License-Identifier: Apache-2.0

import React from "react";
import { Composition, registerRoot } from "remotion";
import { duration, fps, height, width } from "./motion-scenes";
import { Film } from "./Film";

const Root = () => <Composition id="SiroccoCoreTVC" component={Film} durationInFrames={duration} fps={fps} width={width} height={height} defaultProps={{ bgm: true }} />;

registerRoot(Root);
