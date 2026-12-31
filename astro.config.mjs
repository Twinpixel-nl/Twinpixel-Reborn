import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://twinpixel.nl",
  // Match directory-style URLs in Markdown to the rendered site as well.
  markdown: {
    remarkPlugins: [function directoryLinks() {
      return function visit(node) {
        if (node.type === "link" && /^\/(?:[a-z0-9-]+\/)*[a-z0-9-]+(?=[?#]|$)/i.test(node.url)) {
          node.url = node.url.replace(/^([^?#]+)/, "$1/");
        }
        node.children?.forEach(visit);
      };
    }],
  },
  integrations: [
    sitemap({ filter: (url) => !/^\/(contact\/bedankt|404)(?:\/|\.html)?$/.test(new URL(url).pathname) }),
  ],
  build: {
    inlineStylesheets: 'always',
  },
});
