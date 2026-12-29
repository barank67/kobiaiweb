import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://kobiai.com.tr",
  integrations: [sitemap({
    filter: (url) => !/^\/cozumler\/[^/]+\/?$/.test(new URL(url).pathname)
  })],
  build: {
    inlineStylesheets: "always"
  },
  output: "static"
});
