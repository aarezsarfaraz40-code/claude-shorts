import { Composition, Still } from "remotion";
import { ShortVideo } from "./ShortVideo";
import { ShortVideoPropsSchema } from "./types";
import { StoryVideo } from "./stories/StoryVideo";
import { ChannelBanner, ChannelLogo, ChannelWatermark } from "./stories/ChannelArt";
import { StoryPropsSchema } from "./stories/types";

export const Root: React.FC = () => {
  return (
    <>
      <Composition
        id="ShortVideo"
        component={ShortVideo}
        width={1080}
        height={1920}
        fps={30}
        durationInFrames={30 * 30}
        schema={ShortVideoPropsSchema}
        defaultProps={{
          clipSrc: "",
          sourceWidth: 1920,
          sourceHeight: 1080,
          crop: { x: 0, y: 0, w: 607, h: 1080 },
          cropKeyframes: [],
          captions: [],
          captionStyle: "bold" as const,
          hookLine1: "",
          hookLine2: "",
          showProgressBar: true,
          durationInSeconds: 30,
        }}
        calculateMetadata={({ props }) => {
          return {
            durationInFrames: Math.ceil(props.durationInSeconds * 30),
            fps: 30,
            width: 1080,
            height: 1920,
          };
        }}
      />
      <Composition
        id="Story"
        component={StoryVideo}
        width={1080}
        height={1920}
        fps={30}
        durationInFrames={30}
        schema={StoryPropsSchema}
        defaultProps={{ timeline: { id: "", duration: 1, audio: "", lines: [], mouth: [] } }}
        calculateMetadata={({ props }) => ({
          durationInFrames: Math.max(1, Math.ceil(props.timeline.duration * 30)),
        })}
      />
      <Still id="ChannelLogo" component={ChannelLogo} width={800} height={800} />
      <Still id="ChannelWatermark" component={ChannelWatermark} width={150} height={150} />
      <Still id="ChannelBanner" component={ChannelBanner} width={2560} height={1440} />
    </>
  );
};
