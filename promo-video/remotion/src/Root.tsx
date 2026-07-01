import React from "react";
import { AbsoluteFill, Audio, Composition, Sequence, staticFile } from "remotion";
import { Scene1, Scene2, Scene3, Scene4, Scene5, Scene6, Scene7 } from "./scenes";

const SCENES = [
  { comp: Scene1, from: 0, dur: 450, vo: "scene-01.mp3" },
  { comp: Scene2, from: 450, dur: 510, vo: "scene-02.mp3" },
  { comp: Scene3, from: 960, dur: 510, vo: "scene-03.mp3" },
  { comp: Scene4, from: 1470, dur: 570, vo: "scene-04.mp3" },
  { comp: Scene5, from: 2040, dur: 570, vo: "scene-05.mp3" },
  { comp: Scene6, from: 2610, dur: 600, vo: "scene-06.mp3" },
  { comp: Scene7, from: 3210, dur: 420, vo: "scene-07.mp3" },
];

export const Main: React.FC = () => (
  <AbsoluteFill style={{ background: "#03050C" }}>
    {SCENES.map((s, i) => (
      <Sequence key={i} from={s.from} durationInFrames={s.dur}>
        <s.comp />
        <Audio src={staticFile(`voice/${s.vo}`)} />
      </Sequence>
    ))}
    <Audio src={staticFile("music/music.mp3")} volume={0.16} />
  </AbsoluteFill>
);

export const RemotionRoot: React.FC = () => (
  <Composition
    id="ZoolibotsPromo"
    component={Main}
    durationInFrames={3630}
    fps={60}
    width={1920}
    height={1080}
  />
);
