import { z } from "zod";

export const TimelineSchema = z.object({
  id: z.string(),
  duration: z.number(),
  audio: z.string(),
  lines: z.array(
    z.object({
      speaker: z.string(),
      shot: z.string(),
      start: z.number(),
      end: z.number(),
      words: z.array(z.object({ text: z.string(), start: z.number(), end: z.number() })),
    })
  ),
  mouth: z.array(z.number()),
});

export const StoryPropsSchema = z.object({ timeline: TimelineSchema });

export type Timeline = z.infer<typeof TimelineSchema>;
export type StoryLine = Timeline["lines"][number];

/** What every shot receives. `t` is seconds since the shot began. */
export type ShotProps = {
  t: number;
  dur: number;
  time: number;
  /** Mouth openness (0-1) of `who`; 0 when someone else is talking. */
  talk: (who: string) => number;
  /** Seconds since `word` was spoken in this shot; negative before. */
  since: (word: string) => number;
  timeline: Timeline;
};
