// Shared by the tests: serves the built site (dist/) and opens it in the Chrome on this computer.
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { extname, join, normalize } from "node:path";
import { chromium } from "playwright-core";

export const dist = fileURLToPath(new URL("../dist/", import.meta.url));

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
};

/** The file in dist/ that an address on the site is served from. Addresses of pages end in a slash. */
export function fileFor(pathname) {
  const path = decodeURIComponent(pathname);
  return join(dist, normalize(path.endsWith("/") ? `${path}index.html` : path));
}

export async function isBuilt(pathname) {
  try {
    return (await stat(fileFor(pathname))).isFile();
  } catch {
    return false;
  }
}

/** Serves dist/ the way GitHub Pages does: index.html for a folder, 404.html for anything missing. */
export async function serveSite() {
  const server = createServer(async (request, response) => {
    const { pathname } = new URL(request.url, "http://localhost");
    try {
      const file = fileFor(pathname);
      const body = await readFile(file);
      response.writeHead(200, { "content-type": types[extname(file)] ?? "application/octet-stream" });
      response.end(body);
    } catch {
      response.writeHead(404, { "content-type": types[".html"] });
      response.end(await readFile(join(dist, "404.html")).catch(() => "Not found"));
    }
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const origin = `http://127.0.0.1:${server.address().port}`;
  return { origin, close: () => new Promise((resolve) => server.close(resolve)) };
}

export const widths = { desktop: 1280, phone: 390 };

/**
 * Opens Chrome. `textSize` is the reader's own text size in px, as set in the browser's settings
 * (the usual size is 16).
 */
export async function openBrowser({ textSize } = {}) {
  const args = textSize ? [`--blink-settings=defaultFontSize=${textSize}`] : [];
  return chromium.launch({ channel: "chrome", headless: true, args });
}

/**
 * Opens one address at one width and waits until the page and its fonts are ready.
 * `settings` are the reader's settings. Without any, motion is off so that pictures of the page hold still.
 */
export async function openPage(browser, url, width, settings = { reducedMotion: "reduce" }) {
  const context = await browser.newContext({ viewport: { width, height: 900 }, ...settings });
  const page = await context.newPage();
  await page.goto(url, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  return { page, close: () => context.close() };
}
