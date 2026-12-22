import { defineConfig } from "astro/config";

export default defineConfig({
  // Wird beim Umzug auf die Hauptdomain nicht mehr geändert: Canonicals zeigen schon jetzt dorthin.
  site: "https://labelthirtyone.com",
  trailingSlash: "never",
  build: { format: "file", inlineStylesheets: "always" },
});
