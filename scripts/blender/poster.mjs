// Run from the repository root with the local production server running.
// Resolve playwright-core from the optional QA directory via NODE_PATH.
import { createRequire } from "node:module";
import sharp from "sharp";

const { chromium } = createRequire(import.meta.url)("playwright-core");
const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  const page = await browser.newPage({
    viewport: { width: 1600, height: 1040 },
    deviceScaleFactor: 1.5,
  });
  await page.addInitScript(() => {
    // Capture alpha without changing the renderer in the app.
    const getContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, options) {
      return getContext.call(
        this,
        type,
        type === "webgl2" ? { ...options, preserveDrawingBuffer: true } : options,
      );
    };
  });
  await page.goto("http://127.0.0.1:3197/lab/hero");
  const canvas = page.locator("[data-stage] canvas");
  await canvas.waitFor();
  await page.waitForTimeout(2600); // Sample the settled pose after assembly.
  const png = await canvas.evaluate((element) => element.toDataURL());
  if (png.length < 40000) throw new Error("Empty canvas");
  await sharp(Buffer.from(png.split(",")[1], "base64"))
    .webp({ quality: 94 })
    .toFile("public/images/reino-logo-poster.webp");
} finally {
  await browser.close();
}
