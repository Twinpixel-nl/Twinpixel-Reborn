import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://twinpixel.nl",
  integrations: [
    sitemap({ filter: (url) => new URL(url).pathname !== "/contact/bedankt/" }),
  ],
  build: {
    inlineStylesheets: 'always',
  },
});
