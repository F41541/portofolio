import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "astro/config";
import react from "@astrojs/react";

const root = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  site: "https://laxstudio.my.id",
  output: "static",
  integrations: [react()],
  vite: {
    resolve: {
      alias: {
        "@/layouts": path.join(root, "src/layouts"),
        "@": root,
      },
    },
  },
});
