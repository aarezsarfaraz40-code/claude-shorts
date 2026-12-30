#!/usr/bin/env node
/**
 * Render an animated story episode (voice it first with scripts/story_voice.py).
 *
 *   node render-story.mjs --id 01-voice-clone --out story.mp4
 *   node render-story.mjs --id 01-voice-clone --stills 1,5.5,12 --out frames/
 */
import { bundle } from "@remotion/bundler";
import { openBrowser, renderMedia, renderStill, selectComposition } from "@remotion/renderer";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const dir = path.dirname(fileURLToPath(import.meta.url));
const args = {};
for (let i = 2; i < process.argv.length; i += 2) args[process.argv[i].replace(/^--/, "")] = process.argv[i + 1];
if (!args.id || !args.out) {
  console.error("usage: node render-story.mjs --id EPISODE --out FILE_OR_DIR [--stills SECONDS,...]");
  process.exit(1);
}

const timeline = JSON.parse(fs.readFileSync(path.join(dir, "public/stories", args.id, "timeline.json"), "utf-8"));
const inputProps = { timeline };
const serveUrl = await bundle({ entryPoint: path.join(dir, "src/index.ts") });
const browserExecutable = process.env.REMOTION_BROWSER || null;
const puppeteerInstance = await openBrowser("chrome", { browserExecutable });
try {
  const common = { serveUrl, inputProps, puppeteerInstance, browserExecutable };
  const composition = await selectComposition({ ...common, id: "Story" });
  if (args.stills) {
    fs.mkdirSync(args.out, { recursive: true });
    for (const s of args.stills.split(",").map(Number)) {
      const frame = Math.min(composition.durationInFrames - 1, Math.round(s * composition.fps));
      await renderStill({ ...common, composition, frame, scale: 0.4, output: path.join(args.out, `${s.toFixed(1).padStart(5, "0")}.png`) });
    }
  } else {
    await renderMedia({ ...common, composition, codec: "h264", crf: 18, outputLocation: args.out, concurrency: 4 });
  }
} finally {
  await puppeteerInstance.close({ silent: true });
}
console.log(`done -> ${args.out}`);
