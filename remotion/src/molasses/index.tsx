import React from "react";
import { Composition, registerRoot } from "remotion";
import { Reel } from "./Reel";
import timeline from "./timeline.json";

const Root: React.FC = () => (
  <Composition id="Molasses" component={Reel} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(timeline.duration * 30)} />
);

registerRoot(Root);
