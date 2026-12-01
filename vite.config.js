import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "vite";
import { SERVICES } from "./src/services.js";
import { applySite } from "./src/render.js";

const page = (name) => resolve(__dirname, name);

const input = {
  main: page("index.html"),
  services: page("services.html"),
  serviceAreas: page("service-areas.html"),
  about: page("about.html"),
  faq: page("faq.html"),
  quote: page("quote.html"),
  privacy: page("privacy.html"),
  terms: page("terms.html"),
  notFound: page("404.html"),
  contact: page("contact.html"),
};

for (const service of SERVICES) {
  if (!service.on) continue;
  const file = page(`${service.slug}.html`);
  if (existsSync(file)) input[service.slug] = file;
}

export default defineConfig({
  base: "./",
  appType: "mpa",
  plugins: [
    {
      name: "conquest-chrome",
      transformIndexHtml(html) {
        return applySite(html);
      },
    },
  ],
  build: {
    rollupOptions: { input },
  },
});
