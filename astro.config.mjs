import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://kindte.ch",
  // Every page address ends in a slash, as GitHub Pages serves them.
  trailingSlash: "always",
  // Astro 7's own default ("jsx") drops the space between two inline elements on
  // different lines, which joins words together. true keeps one space.
  compressHTML: true,
  devToolbar: { enabled: false },
});
