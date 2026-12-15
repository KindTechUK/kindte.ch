// Save one of the package's SVG maps as a picture, cut to a box.
//
//   node .stitch/maps/picture.mjs <in.svg> <out.png> <times> <left> <top> <right> <bottom>
//
// <times> is how many times its own size the map is saved at. The box is in
// pixels of that saved picture. The map is opened in Google Chrome with light
// colours: an SVG map follows the reader's dark mode, and this site is light
// only. sharp, which cuts the picture, comes with Astro.
import { readFile } from "node:fs/promises";
import { chromium } from "playwright-core";
import sharp from "sharp";

const [input, output, ...numbers] = process.argv.slice(2);
const [times, left, top, right, bottom] = numbers.map(Number);
if (numbers.length !== 5 || numbers.some((number) => !Number.isInteger(Number(number)))) {
  console.error("Use: picture.mjs <in.svg> <out.png> <times> <left> <top> <right> <bottom>");
  process.exit(1);
}

const svg = await readFile(input, "utf8");
const size = svg.match(/<svg[^>]*\swidth="(\d+)"\s+height="(\d+)"/);
if (!size) {
  console.error(`${input} does not give its width and height, so it cannot be saved at a set size.`);
  process.exit(1);
}
const [width, height] = [Number(size[1]), Number(size[2])];

const browser = await chromium.launch({ channel: "chrome", headless: true });
let whole;
try {
  const page = await browser.newPage({
    viewport: { width, height },
    deviceScaleFactor: times,
    colorScheme: "light",
  });
  await page.setContent(`<!doctype html><body style="margin:0;background:#fff">${svg}</body>`);
  whole = await page.screenshot({ clip: { x: 0, y: 0, width, height } });
} finally {
  await browser.close();
}

const cut = await sharp(whole)
  .extract({ left, top, width: right - left, height: bottom - top })
  .png({ compressionLevel: 9 })
  .toFile(output);
console.log(`${output}: ${cut.width} by ${cut.height}, cut from ${width * times} by ${height * times}`);
