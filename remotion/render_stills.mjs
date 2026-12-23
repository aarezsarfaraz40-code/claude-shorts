#!/usr/bin/env node
// Quick checks: node render_stills.mjs --comp ID --times 1.5,10,22 --dir outdir  → outdir/t_<sec>.jpg
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition, openBrowser } from "@remotion/renderer";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const a = Object.fromEntries(process.argv.slice(2).reduce((acc, v, i, arr) => (i % 2 === 0 ? [...acc, [v.replace(/^--/, ""), arr[i + 1]]] : acc), []));
const browserExecutable = [process.env.REMOTION_BROWSER_EXECUTABLE, "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell"].filter(Boolean).find((p) => fs.existsSync(p)) || null;
const serveUrl = await bundle({ entryPoint: path.resolve(__dirname, "src/index.ts") });
const browser = await openBrowser("chrome", { browserExecutable });
fs.mkdirSync(a.dir, { recursive: true });
try {
  const composition = await selectComposition({ serveUrl, id: a.comp, inputProps: {}, puppeteerInstance: browser, browserExecutable });
  for (const s of a.times.split(",").map(Number)) {
    await renderStill({ composition, serveUrl, frame: Math.round(s * composition.fps), output: path.join(a.dir, `t_${s}.jpg`), imageFormat: "jpeg", jpegQuality: 70, puppeteerInstance: browser, browserExecutable, scale: Number(a.scale ?? 0.25) });
  }
  console.log("stills ok");
} finally {
  await browser.close({ silent: true });
}
