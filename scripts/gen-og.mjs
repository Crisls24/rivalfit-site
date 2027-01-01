// Regenera public/og.png (1200x630) tomando una captura de scripts/og.html
// con el Edge o Chrome que ya está instalado. Necesita haber corrido `npm install`.
// Uso: node scripts/gen-og.mjs   (o define CHROME_PATH con la ruta del navegador)
import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, "..", "public", "og.png");

const browser = [
  process.env.CHROME_PATH,
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].find((path) => path && existsSync(path));

if (!browser) {
  console.error("No encontré Edge ni Chrome. Define CHROME_PATH con la ruta del navegador.");
  process.exit(1);
}

const { status } = spawnSync(
  browser,
  [
    "--headless=new",
    "--hide-scrollbars",
    "--force-device-scale-factor=1",
    "--window-size=1200,630",
    "--virtual-time-budget=3000",
    `--user-data-dir=${mkdtempSync(join(tmpdir(), "retaly-og-"))}`,
    `--screenshot=${out}`,
    pathToFileURL(join(here, "og.html")).href,
  ],
  { stdio: "ignore" },
);

if (status !== 0) {
  console.error("El navegador no pudo generar la imagen.");
  process.exit(1);
}
console.log(`Listo: ${out}`);
