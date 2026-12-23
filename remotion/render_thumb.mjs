#!/usr/bin/env node
// node render_thumb.mjs --comp NikoThumb --out file.jpg [--props '{"v":2}']
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition, openBrowser } from "@remotion/renderer";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const a = Object.fromEntries(process.argv.slice(2).reduce((acc, v, i, arr) => (i % 2 === 0 ? [...acc, [v.replace(/^--/, ""), arr[i + 1]]] : acc), []));
const props = a.props ? JSON.parse(a.props) : {};
const browserExecutable = [process.env.REMOTION_BROWSER_EXECUTABLE, "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell"].filter(Boolean).find((p) => fs.existsSync(p)) || null;
const serveUrl = await bundle({ entryPoint: path.resolve(__dirname, "src/index.ts") });
const browser = await openBrowser("chrome", { browserExecutable });
try {
  const composition = await selectComposition({ serveUrl, id: a.comp, inputProps: props, puppeteerInstance: browser, browserExecutable });
  await renderStill({ composition, serveUrl, frame: 0, output: path.resolve(a.out), imageFormat: "jpeg", jpegQuality: 95, scale: a.scale ? Number(a.scale) : 1, inputProps: props, puppeteerInstance: browser, browserExecutable });
  console.log("thumb ok", a.out);
} finally { await browser.close({ silent: true }); }
