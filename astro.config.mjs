// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://retaly.iscx.site",
  vite: {
    plugins: [tailwindcss()],
  },
});