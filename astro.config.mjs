// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

// GitHub Pages sert le site depuis https://<user>.github.io/<repo>/ :
// `base` doit donc porter le nom du dépôt. Si un nom de domaine propre est
// branché plus tard, remettre `base: "/"` et changer `site`.
const SITE =
  "https://site-hommage-professeure-ngo-balepa.ndoum0701.workers.dev";

export default defineConfig({
  site: SITE,
  trailingSlash: "always",
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: "fr",
        locales: { fr: "fr", en: "en" },
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
