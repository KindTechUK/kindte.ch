// Tests of the built site, as a browser gets it. Run with: npm test
// The expected values below are written out from .stitch/SITE.md, .stitch/DESIGN.md and the
// page words. They are never worked out by the site's own code.
import { after, before, describe, test } from "node:test";
import assert from "node:assert/strict";
import { AxeBuilder } from "@axe-core/playwright";
import { isBuilt, openBrowser, openPage, serveSite, widths } from "./support.mjs";

/** Each built page: its address and its main heading. */
const pages = [
  { address: "/", heading: "Technology for charities and civil society, built in the open." },
  { address: "/product/evidence/", heading: "Kindtech Evidence" },
  { address: "/open-tools/", heading: "Open tools" },
  { address: "/open-tools/uk-open-data/", heading: "UK open data package" },
  { address: "/open-tools/analects/", heading: "Analects" },
  { address: "/open-tools/open-foi/", heading: "open-foi" },
  { address: "/product/", heading: "Product" },
  { address: "/product/folio/", heading: "Folio" },
  { address: "/research/", heading: "Research" },
  { address: "/research/charity-ai-use-cases/", heading: "Charity AI use cases" },
  { address: "/about/", heading: "About Kindtech" },
  { address: "/contact/", heading: "Get in touch" },
  { address: "/contact/sent/", heading: "Message sent" },
  { address: "/blog/", heading: "Blog" },
  { address: "/blog/stand-in-1/", heading: "Post title to come" },
];

/** Shown for any address with no page. Built, so it follows the page rules too. */
const notFoundPage = { address: "/404.html", heading: "We could not find that page." };

/**
 * Pages the site links to that are not built yet. Remove an address when its page is built.
 * This list must be empty before the new site goes live.
 */
const notBuiltYet = [
  "/privacy/",
];

const smallestText = 14; // px. DESIGN.md: no text under 14px.
const smallTextSize = 16; // px. Body text and smaller: lead text is 18px.
const widestSmallLine = 600; // px. DESIGN.md: small text runs no wider than 37.5rem, about 80 characters.

let site;
let browser;

before(async () => {
  site = await serveSite();
  browser = await openBrowser();
});

after(async () => {
  await browser?.close();
  await site?.close();
});

describe("1. Each page is built at its address", () => {
  for (const { address, heading } of pages) {
    test(address, async () => {
      assert.ok(await isBuilt(address), `no file was built for ${address}`);
      const response = await fetch(site.origin + address);
      assert.equal(response.status, 200);
      const { page, close } = await openPage(browser, site.origin + address, widths.desktop);
      try {
        assert.equal((await page.locator("h1").innerText()).replace(/\s+/g, " ").trim(), heading);
      } finally {
        await close();
      }
    });
  }

  test("an address with no page shows the not-found page", async () => {
    const response = await fetch(site.origin + "/no-such-page/");
    assert.equal(response.status, 404);
    assert.match(await response.text(), /We could not find that page\./);
  });
});

describe("2. Every link and picture inside the site leads to a built file", () => {
  for (const { address } of [...pages, notFoundPage]) {
    test(address, async () => {
      const { page, close } = await openPage(browser, site.origin + address, widths.desktop);
      try {
        const found = await page.evaluate(() => {
          const urls = [];
          const add = (kind, value) => value && urls.push({ kind, value });
          document.querySelectorAll("a[href]").forEach((a) => add("link", a.getAttribute("href")));
          document.querySelectorAll("link[href]").forEach((l) => add("file", l.getAttribute("href")));
          document.querySelectorAll("script[src]").forEach((s) => add("file", s.getAttribute("src")));
          document.querySelectorAll("img[src]").forEach((i) => add("picture", i.getAttribute("src")));
          document.querySelectorAll("img[srcset], source[srcset]").forEach((i) =>
            i
              .getAttribute("srcset")
              .split(",")
              .forEach((part) => add("picture", part.trim().split(/\s+/)[0])),
          );
          const ids = [...document.querySelectorAll("[id]")].map((element) => element.id);
          return { urls, ids };
        });

        const problems = [];
        for (const { kind, value } of found.urls) {
          const url = new URL(value, site.origin + address);
          if (url.origin !== site.origin) continue; // another site: not checked here
          if (kind === "link" && url.pathname === new URL(site.origin + address).pathname && url.hash) {
            if (!found.ids.includes(url.hash.slice(1))) problems.push(`${value}: nothing on the page has that id`);
            continue;
          }
          if (kind !== "file" && notBuiltYet.includes(url.pathname)) continue;
          if (!(await isBuilt(url.pathname))) problems.push(`${value}: no built file`);
        }
        assert.deepEqual(problems, []);
      } finally {
        await close();
      }
    });
  }

  test("the list of pages not built yet holds only pages that are not built", async () => {
    const built = [];
    for (const address of notBuiltYet) if (await isBuilt(address)) built.push(address);
    assert.deepEqual(built, [], "these pages are built now: remove them from notBuiltYet");
  });
});

describe("3. Page rules", () => {
  for (const { address } of [...pages, notFoundPage]) {
    for (const [name, width] of Object.entries(widths)) {
      test(`${address} at ${name} width (${width})`, async () => {
        const { page, close } = await openPage(browser, site.origin + address, width);
        try {
          const facts = await page.evaluate(([minimum, smallSize, widestLine]) => {
            const visible = (element) => {
              if (element.getClientRects().length === 0) return false;
              const style = getComputedStyle(element);
              return style.visibility !== "hidden" && style.display !== "none";
            };
            const headings = [...document.querySelectorAll("h1, h2, h3, h4, h5, h6")].map((h) => ({
              level: Number(h.tagName[1]),
              text: h.textContent.replace(/\s+/g, " ").trim(),
            }));
            const picturesWithoutAlt = [...document.querySelectorAll("img")]
              .filter((img) => !(img.getAttribute("alt") ?? "").trim())
              .map((img) => img.getAttribute("src"));
            const drawingsWithoutName = [...document.querySelectorAll("svg")]
              .filter((svg) => !svg.closest('[aria-hidden="true"]'))
              .filter((svg) => !(svg.getAttribute("aria-label") || svg.querySelector("title")))
              .map((svg) => svg.outerHTML.slice(0, 80));
            const smallText = [];
            for (const element of document.querySelectorAll("body *")) {
              const ownText = [...element.childNodes]
                .filter((node) => node.nodeType === Node.TEXT_NODE)
                .map((node) => node.textContent.trim())
                .join(" ")
                .trim();
              if (!ownText || !visible(element)) continue;
              const size = parseFloat(getComputedStyle(element).fontSize);
              if (size < minimum) smallText.push(`${size}px: "${ownText.slice(0, 40)}"`);
            }
            // Safari stops calling a list a list once its bullets are taken off, unless it is in a nav.
            const listsNotSaidToBeLists = [...document.querySelectorAll("ul, ol")]
              .filter((list) => getComputedStyle(list).listStyleType === "none")
              .filter((list) => !list.closest("nav") && list.getAttribute("role") !== "list")
              .map((list) => list.outerHTML.slice(0, 80));
            // The page's own words, as text and as alt text. Commands and code are shown as typed.
            const words = [];
            const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
            for (let node = walker.nextNode(); node; node = walker.nextNode()) {
              if (node.textContent.trim() && !node.parentElement.closest("pre, code, kbd, samp, script, style")) words.push(node);
            }
            const straightMarks = [
              ...words.map((node) => node.textContent),
              ...[...document.querySelectorAll("img[alt]")].map((img) => img.getAttribute("alt")),
            ]
              .filter((text) => /['"]/.test(text))
              .map((text) => text.replace(/\s+/g, " ").trim().slice(0, 60));
            // Each line of small text, measured as it is drawn: from the start of its first word to the end of its last.
            const lines = new Map();
            for (const node of words) {
              const parent = node.parentElement;
              if (!parent.closest("main") || parseFloat(getComputedStyle(parent).fontSize) > smallSize) continue;
              let block = parent;
              while (/^(inline|contents)/.test(getComputedStyle(block).display)) block = block.parentElement;
              const range = document.createRange();
              range.selectNodeContents(node);
              for (const box of range.getClientRects()) {
                if (box.width < 2) continue; // text kept for screen readers only
                if (!lines.has(block)) lines.set(block, new Map());
                const line = lines.get(block);
                const row = Math.round(box.top / 4);
                const sofar = line.get(row) ?? { left: Infinity, right: -Infinity, text: node.textContent.trim().slice(0, 40) };
                line.set(row, { ...sofar, left: Math.min(sofar.left, box.left), right: Math.max(sofar.right, box.right) });
              }
            }
            const longLines = [...lines.values()]
              .map((rows) => [...rows.values()].reduce((widest, row) => (row.right - row.left > widest.right - widest.left ? row : widest)))
              .filter((row) => row.right - row.left > widestLine + 1)
              .map((row) => `${Math.round(row.right - row.left)}px: "${row.text}"`);
            return {
              language: document.documentElement.getAttribute("lang"),
              headings,
              picturesWithoutAlt,
              drawingsWithoutName,
              smallText,
              listsNotSaidToBeLists,
              straightMarks,
              longLines,
              pageWidth: document.documentElement.scrollWidth,
              windowWidth: document.documentElement.clientWidth,
            };
          }, [smallestText, smallTextSize, widestSmallLine]);

          assert.equal(facts.language, "en-GB", "the language is British English");

          const mainHeadings = facts.headings.filter((heading) => heading.level === 1);
          assert.equal(mainHeadings.length, 1, "one main heading");
          assert.equal(facts.headings[0].level, 1, "the main heading comes first");
          const skips = facts.headings
            .map((heading, index) => ({ heading, before: facts.headings[index - 1] }))
            .filter(({ heading, before }) => before && heading.level > before.level + 1)
            .map(({ heading, before }) => `h${before.level} "${before.text}" is followed by h${heading.level} "${heading.text}"`);
          assert.deepEqual(skips, [], "heading levels never skip");

          assert.deepEqual(facts.picturesWithoutAlt, [], "every picture has alt text");
          assert.deepEqual(facts.drawingsWithoutName, [], "every drawing is named or marked as decoration");
          assert.deepEqual(facts.smallText, [], `no text is smaller than ${smallestText}px`);
          assert.deepEqual(facts.listsNotSaidToBeLists, [], 'a list with its bullets taken off has role="list", unless it is in a nav');
          assert.deepEqual(facts.straightMarks, [], "apostrophes and quote marks in the page's words are curly (’ “ ”), not straight");
          if (width === widths.desktop) {
            assert.deepEqual(facts.longLines, [], `no line of text of ${smallTextSize}px or smaller is wider than ${widestSmallLine}px`);
          }
          assert.ok(facts.pageWidth <= facts.windowWidth, `no sideways scrolling (page ${facts.pageWidth}px, window ${facts.windowWidth}px)`);
        } finally {
          await close();
        }
      });
    }
  }
});

describe("4. Automated WCAG A and AA checks (axe)", () => {
  const rules = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
  const failures = (results) =>
    results.violations.map((violation) => `${violation.id}: ${violation.help} (${violation.nodes.map((node) => node.target.join(" ")).join("; ")})`);

  for (const { address } of [...pages, notFoundPage]) {
    for (const [name, width] of Object.entries(widths)) {
      test(`${address} at ${name} width (${width})`, async () => {
        const { page, close } = await openPage(browser, site.origin + address, width);
        try {
          assert.deepEqual(failures(await new AxeBuilder({ page }).withTags(rules).analyze()), []);

          // On a phone the menu folds behind a button: check the page again with the menu open.
          const menuButton = page.getByRole("button", { name: "Menu" });
          if (await menuButton.isVisible()) {
            await menuButton.click();
            assert.equal(await menuButton.getAttribute("aria-expanded"), "true");
            assert.deepEqual(failures(await new AxeBuilder({ page }).withTags(rules).analyze()), []);
          }
        } finally {
          await close();
        }
      });
    }
  }
});

describe("5. The page holds up under the reader's own settings", () => {
  const everyPage = [...pages, notFoundPage];

  // WCAG 2.2.2: anything that starts moving by itself stops within five seconds.
  for (const { address } of everyPage) {
    test(`${address}: nothing keeps moving for more than five seconds`, async () => {
      const { page, close } = await openPage(browser, site.origin + address, widths.desktop, {});
      try {
        const tooLong = await page.evaluate((limit) =>
          document
            .getAnimations()
            .map((animation) => ({ name: animation.animationName ?? "transition", ends: animation.effect.getComputedTiming().endTime }))
            .filter(({ ends }) => ends > limit)
            .map(({ name, ends }) => `${name} runs for ${ends === Infinity ? "ever" : `${ends}ms`}`), 5000);
        assert.deepEqual(tooLong, []);
      } finally {
        await close();
      }
    });
  }

  // WCAG 1.4.4: text can be made twice as large. 16px is the usual size, so 32px is 200%.
  describe("with the reader's text size at 200%", () => {
    let bigTextBrowser;
    before(async () => {
      bigTextBrowser = await openBrowser({ textSize: 32 });
    });
    after(async () => {
      await bigTextBrowser?.close();
    });

    // 320 is the narrowest window WCAG asks a page to fit (1.4.10), so large text is checked there too.
    const bigTextWidths = { ...widths, "small phone": 320 };

    for (const { address } of everyPage) {
      for (const [name, width] of Object.entries(bigTextWidths)) {
        test(`${address} at ${name} width (${width}): no sideways scrolling`, async () => {
          const { page, close } = await openPage(bigTextBrowser, site.origin + address, width);
          try {
            const facts = await page.evaluate(() => ({
              textSize: getComputedStyle(document.documentElement).fontSize,
              pageWidth: document.documentElement.scrollWidth,
              windowWidth: document.documentElement.clientWidth,
            }));
            assert.equal(facts.textSize, "32px", "the page follows the reader's text size");
            assert.ok(facts.pageWidth <= facts.windowWidth, `no sideways scrolling (page ${facts.pageWidth}px, window ${facts.windowWidth}px)`);
          } finally {
            await close();
          }
        });
      }
    }
  });

  // Windows high-contrast mode swaps the page's colours for the reader's own. Most such themes are dark.
  for (const { address } of everyPage) {
    test(`${address}: in dark high-contrast mode the Kindtech name is drawn in the text colour`, async () => {
      const { page, close } = await openPage(browser, site.origin + address, widths.desktop, { forcedColors: "active", colorScheme: "dark" });
      try {
        const facts = await page.evaluate(() => ({
          highContrast: matchMedia("(forced-colors: active)").matches,
          text: getComputedStyle(document.body).color,
          name: [...new Set([...document.querySelectorAll("header .brand svg path")].map((shape) => getComputedStyle(shape).fill))],
        }));
        assert.ok(facts.highContrast, "the browser is in high-contrast mode");
        assert.deepEqual(facts.name, [facts.text]);
      } finally {
        await close();
      }
    });
  }
});

// The owner agreed these five checks on 11 December 2026.
describe("6. The Contact form", () => {
  const contact = "/contact/";
  /** Each box a reader can fill in: its label, and whether it must be filled in. */
  const boxes = [
    { label: "Your name (needed)", needed: true },
    { label: "Your email address (needed)", needed: true },
    { label: "Your organisation (if you have one)", needed: false },
    { label: "Your message (needed)", needed: true },
  ];
  /** The words under a needed box that is left empty. */
  const errorLines = ["Enter your name.", "Enter an email address, such as name@example.org.", "Enter your message."];

  test("every box has its label, and name, email and message are marked as needed", async () => {
    const { page, close } = await openPage(browser, site.origin + contact, widths.desktop);
    try {
      assert.equal(await page.getByRole("textbox").count(), boxes.length, "the boxes a reader meets");
      for (const { label, needed } of boxes) {
        const box = page.getByRole("textbox", { name: label, exact: true });
        assert.equal(await box.count(), 1, `one box is labelled "${label}"`);
        assert.equal(await box.evaluate((element) => element.required), needed, `"${label}" needed`);
      }
    } finally {
      await close();
    }
  });

  test("pressing Send with the boxes empty shows the three error lines and sends nothing", async () => {
    const { page, close } = await openPage(browser, site.origin + contact, widths.desktop);
    try {
      const sent = [];
      page.on("request", (request) => request.method() !== "GET" && sent.push(`${request.method()} ${request.url()}`));
      for (const line of errorLines) assert.equal(await page.getByText(line).isVisible(), false, `"${line}" is hidden at first`);

      await page.getByRole("button", { name: "Send message" }).click();

      for (const line of errorLines) assert.equal(await page.getByText(line).isVisible(), true, `"${line}" is shown`);
      assert.equal(
        await page.getByRole("textbox", { name: "Your name (needed)", exact: true }).evaluate((box) => box === document.activeElement),
        true,
        "the first box that is wrong is the one the reader lands on",
      );
      assert.deepEqual(sent, [], "nothing is sent");
      assert.equal(new URL(page.url()).pathname, contact, "the reader stays on the page");
    } finally {
      await close();
    }
  });

  // The owner agreed these two checks on 11 December 2026. Messages go to a stand-in here, never to Forminit.
  test("pressing Send twice sends one message", async () => {
    const { page, close } = await openPage(browser, site.origin + contact, widths.desktop);
    try {
      let posts = 0;
      await page.route("https://forminit.com/**", async (route) => {
        posts += 1;
        await new Promise((resolve) => setTimeout(resolve, 1500)); // a slow answer, so there is time to press again
        // A message the browser has dropped for a newer one cannot be answered: that is not this test's failure.
        await route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>Stand-in</title><p>Received.</p>" }).catch(() => {});
      });
      await page.getByRole("textbox", { name: "Your name (needed)", exact: true }).fill("A Tester");
      await page.getByRole("textbox", { name: "Your email address (needed)", exact: true }).fill("tester@example.org");
      await page.getByRole("textbox", { name: "Your message (needed)", exact: true }).fill("A test message.");

      await page.getByRole("button", { name: "Send message" }).click({ noWaitAfter: true });
      // Long enough for the first message to be on its way. A press in the same instant is dropped by the browser itself.
      await page.waitForTimeout(400);
      await page.keyboard.press("Enter"); // the button still has the keyboard, so this presses it again
      await page.waitForURL("https://forminit.com/**");

      assert.equal(posts, 1);
    } finally {
      await close();
    }
  });

  test("spaces alone in a needed box are not an answer", async () => {
    const { page, close } = await openPage(browser, site.origin + contact, widths.desktop);
    try {
      const name = page.getByRole("textbox", { name: "Your name (needed)", exact: true });
      await name.pressSequentially("   ");
      await page.keyboard.press("Tab");
      assert.equal(await page.getByText("Enter your name.").isVisible(), true);
    } finally {
      await close();
    }
  });

  test("the spam trap cannot be reached by keyboard or screen reader", async () => {
    const { page, close } = await openPage(browser, site.origin + contact, widths.desktop);
    try {
      const trap = page.locator('form input[name="_gotcha"]');
      assert.equal(await trap.count(), 1, "the form has its trap");
      assert.equal(await trap.inputValue(), "", "the trap starts empty");

      // Screen readers: only what has a role is read out, and the trap has none.
      assert.equal(await page.getByRole("textbox").count(), boxes.length);
      assert.equal(await page.getByRole("textbox", { name: "Leave this box empty" }).count(), 0);

      // Keyboard: press Tab through the whole page and note every stop.
      const stops = [];
      for (let presses = 0; presses < 60; presses++) {
        await page.keyboard.press("Tab");
        const stop = await page.evaluate(() => {
          const element = document.activeElement;
          return element === document.body ? null : (element.getAttribute("name") ?? element.textContent.replace(/\s+/g, " ").trim());
        });
        if (stop === null) break;
        stops.push(stop);
      }
      assert.ok(stops.includes("fi-text-message"), "Tab does reach the boxes a reader fills in");
      assert.ok(!stops.includes("_gotcha"), "Tab never stops on the trap");
    } finally {
      await close();
    }
  });

  test("the form posts to Forminit under the four names Forminit expects", async () => {
    const { page, close } = await openPage(browser, site.origin + contact, widths.desktop);
    try {
      const form = await page.locator("form").evaluate((element) => ({
        method: element.method,
        action: element.getAttribute("action"),
        // What a browser would send: every box with a name, in order.
        names: [...new FormData(element).keys()],
      }));
      assert.equal(form.method, "post");
      // The id of the owner's Forminit form, given on 11 December 2026.
      assert.equal(form.action, "https://forminit.com/f/tnol643uucy");
      // Forminit's own names for a sender's name, email address and organisation, and for a text block.
      // It turns away a message that carries a name it does not know. "_gotcha" is its spam trap.
      assert.deepEqual(form.names, ["fi-sender-fullName", "fi-sender-email", "fi-sender-company", "fi-text-message", "_gotcha"]);
    } finally {
      await close();
    }
  });

  test("the page loads nothing from another site and sets no cookie", async () => {
    const context = await browser.newContext({ viewport: { width: widths.desktop, height: 900 }, reducedMotion: "reduce" });
    try {
      const page = await context.newPage();
      const fromOtherSites = [];
      page.on("request", (request) => new URL(request.url()).origin !== site.origin && fromOtherSites.push(request.url()));
      await page.goto(site.origin + contact, { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);
      assert.deepEqual(fromOtherSites, []);
      assert.deepEqual(await context.cookies(), []);
    } finally {
      await context.close();
    }
  });
});

// A command on a project page is the one in the project's README (rule 4 in AGENTS.md).
describe("7. Commands on a project page", () => {
  test("the open-foi page installs open-foi the way its README does", async () => {
    const { page, close } = await openPage(browser, site.origin + "/open-tools/open-foi/", widths.desktop);
    try {
      const lines = (await page.getByRole("region", { name: "Try it" }).innerText()).split("\n");
      // The open-foi README, as published on 30 November 2026.
      assert.equal(lines[0], 'uv tool install "git+https://github.com/KindTechUK/open-foi"');
    } finally {
      await close();
    }
  });
});

// The owner agreed these three checks on 11 December 2026.
// Every post is a stand-in until the first real post (.stitch/SITE.md, section 5). When it
// replaces the stand-ins, the expected values here change with it, and so does the post in `pages`.
describe("8. The blog", () => {
  /** The posts, newest first: the files in src/content/blog/. */
  const posts = ["/blog/stand-in-1/", "/blog/stand-in-2/", "/blog/stand-in-3/", "/blog/stand-in-4/"];
  /** Where the title of each card in a list of posts leads. */
  const cardLinks = (within) =>
    within
      .getByRole("article")
      .getByRole("heading")
      .getByRole("link")
      .evaluateAll((links) => links.map((link) => link.getAttribute("href")));

  test("each card on the Blog page opens its post", async () => {
    const { page, close } = await openPage(browser, site.origin + "/blog/", widths.desktop);
    try {
      assert.deepEqual(await cardLinks(page.getByRole("main")), posts);
    } finally {
      await close();
    }
  });

  test("a post links back to the Blog page, and lists the other posts under \"More posts\"", async () => {
    const { page, close } = await openPage(browser, site.origin + "/blog/stand-in-1/", widths.desktop);
    try {
      const path = await page
        .getByRole("navigation", { name: "Breadcrumbs" })
        .getByRole("link")
        .evaluateAll((links) => links.map((link) => link.getAttribute("href")));
      assert.deepEqual(path, ["/blog/", "/blog/stand-in-1/"]);
      assert.deepEqual(await cardLinks(page.getByRole("region", { name: "More posts" })), [
        "/blog/stand-in-2/",
        "/blog/stand-in-3/",
        "/blog/stand-in-4/",
      ]);
    } finally {
      await close();
    }
  });

  test("while every post is a stand-in, Blog is not in the menu or the footer", async () => {
    for (const address of ["/", "/blog/", "/blog/stand-in-1/"]) {
      const { page, close } = await openPage(browser, site.origin + address, widths.desktop);
      try {
        const menu = await page.getByRole("navigation", { name: "Main" }).getByRole("listitem").allInnerTexts();
        assert.deepEqual(menu, ["About", "Open tools", "Product", "Research", "Contact"], `the menu on ${address}`);
        const footer = await page.getByRole("navigation", { name: "Footer" }).getByRole("link").allInnerTexts();
        assert.ok(!footer.includes("Blog"), `the footer on ${address} has no Blog link`);
        assert.ok(footer.includes("Research"), `the footer on ${address} still has its other links`);
      } finally {
        await close();
      }
    }
  });
});

// The owner agreed these six checks on 11 December 2026, when the site was checked against
// Modern Web Guidance (the Chrome team) and the Web Interface Guidelines (Vercel).
describe("9. The menu, links and focus", () => {
  const navy = "rgb(11, 28, 48)"; // #0b1c30, the text colour in DESIGN.md
  const mainMenu = (page) => page.getByRole("navigation", { name: "Main" });

  test("on a phone, tabbing out of the open menu closes it", async () => {
    const { page, close } = await openPage(browser, site.origin + "/", widths.phone);
    try {
      const menuButton = page.getByRole("button", { name: "Menu" });
      await menuButton.click();
      assert.equal(await menuButton.getAttribute("aria-expanded"), "true");

      await mainMenu(page).getByRole("link").last().focus();
      await page.keyboard.press("Tab");

      assert.equal(await mainMenu(page).evaluate((menu) => menu.contains(document.activeElement)), false, "the keyboard has left the menu");
      assert.equal(await menuButton.getAttribute("aria-expanded"), "false");
    } finally {
      await close();
    }
  });

  // A heading reached by a link must be in view, clear of the menu bar, however much room the bar takes.
  describe("a heading reached by a link is not under the menu bar", () => {
    const jump = "/product/evidence/#analyses";
    const clearOfTheBar = async (page) => {
      const facts = await page.evaluate(() => {
        const heading = document.getElementById("analyses").getBoundingClientRect();
        const bar = document.querySelector('nav[aria-label="Main"]').getBoundingClientRect();
        return { headingTop: heading.top, headingBottom: heading.bottom, barBottom: bar.bottom, windowHeight: innerHeight };
      });
      assert.ok(facts.headingBottom > 0 && facts.headingTop < facts.windowHeight, `the heading is in view (top ${facts.headingTop}px)`);
      assert.ok(facts.headingTop >= facts.barBottom, `the heading starts at ${facts.headingTop}px and the bar ends at ${facts.barBottom}px`);
    };

    test("with the reader's text size at 200%, at phone width", async () => {
      const bigTextBrowser = await openBrowser({ textSize: 32 });
      try {
        const { page } = await openPage(bigTextBrowser, site.origin + jump, widths.phone);
        await clearOfTheBar(page);
      } finally {
        await bigTextBrowser.close();
      }
    });

    test("with scripts off, at phone width", async () => {
      const { page, close } = await openPage(browser, site.origin + jump, widths.phone, { reducedMotion: "reduce", javaScriptEnabled: false });
      try {
        await clearOfTheBar(page);
      } finally {
        await close();
      }
    });
  });

  test("the menu says which part of the site a project page is in", async () => {
    const { page, close } = await openPage(browser, site.origin + "/open-tools/analects/", widths.desktop);
    try {
      const marked = await mainMenu(page)
        .getByRole("link")
        .evaluateAll((links) => links.filter((link) => link.hasAttribute("aria-current")).map((link) => `${link.textContent.trim()}: ${link.getAttribute("aria-current")}`));
      assert.deepEqual(marked, ["Open tools: true"]);
    } finally {
      await close();
    }
  });

  test("under the pointer, a menu link turns navy and a card's title is underlined", async () => {
    const { page, close } = await openPage(browser, site.origin + "/blog/", widths.desktop);
    try {
      const about = mainMenu(page).getByRole("link", { name: "About" });
      await about.hover();
      await page.waitForTimeout(400); // the colour changes over 150ms
      assert.equal(await about.evaluate((link) => getComputedStyle(link).color), navy);

      const title = page.getByRole("main").getByRole("article").first().getByRole("heading").getByRole("link");
      assert.equal(await title.evaluate((link) => getComputedStyle(link).textDecorationLine), "none", "not underlined at rest");
      await title.hover();
      await page.waitForTimeout(400);
      assert.equal(await title.evaluate((link) => getComputedStyle(link).textDecorationLine), "underline");
      assert.equal(await title.evaluate((link) => getComputedStyle(link).color), navy);
    } finally {
      await close();
    }
  });

  test("a card that is not a link draws no focus ring of its own", async () => {
    const { page, close } = await openPage(browser, site.origin + "/open-tools/", widths.desktop);
    try {
      // By keyboard, to the first card's own link.
      const link = page.getByRole("main").getByRole("article").first().getByRole("link");
      for (let presses = 0; presses < 40; presses++) {
        await page.keyboard.press("Tab");
        if (await link.evaluate((element) => element === document.activeElement)) break;
      }
      assert.equal(await link.evaluate((element) => element === document.activeElement), true, "Tab reaches the card's link");
      assert.notEqual(await link.evaluate((element) => getComputedStyle(element).outlineStyle), "none", "the link has its ring");
      assert.equal(await link.evaluate((element) => getComputedStyle(element.closest("article")).outlineStyle), "none", "the card has none");
    } finally {
      await close();
    }
  });

  for (const address of ["/open-tools/analects/", "/product/evidence/", "/blog/stand-in-1/"]) {
    test(`${address}: the path ends with the page itself, marked as the current page`, async () => {
      const { page, close } = await openPage(browser, site.origin + address, widths.desktop);
      try {
        const path = page.getByRole("navigation", { name: "Breadcrumbs", exact: true });
        assert.equal(await path.count(), 1, 'one nav named "Breadcrumbs"');
        const steps = await path
          .getByRole("link")
          .evaluateAll((links) => links.map((link) => ({ href: link.getAttribute("href"), current: link.getAttribute("aria-current") })));
        assert.ok(steps.length >= 2, "the path has the page above, then the page");
        assert.deepEqual(steps.at(-1), { href: address, current: "page" });
        assert.deepEqual(steps.slice(0, -1).map((step) => step.current), steps.slice(0, -1).map(() => null), "only the last step is the current page");
        // The mark between the steps is for the eye only.
        assert.ok(!(await path.ariaSnapshot()).includes("›"), "a screen reader is not given the mark between the steps");
      } finally {
        await close();
      }
    });
  }
});
