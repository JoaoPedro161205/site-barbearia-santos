import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const base = process.env.SITE_URL || "http://localhost:3000";
const outDir = process.argv[2] || "screenshots/before";

const viewports = [
  { name: "mobile", width: 390, height: 844 },
  { name: "desktop", width: 1440, height: 900 },
];

const sections = [
  { id: "topo", label: "01-hero" },
  { id: "sobre", label: "02-sobre" },
  { id: "servicos", label: "03-servicos" },
  { id: "planos", label: "04-clube" },
  { id: "como-agendar", label: "05-como-agendar", optional: true },
  { id: "produtos", label: "06-produtos", optional: true },
  { id: "galeria", label: "07-galeria" },
  { id: "avaliacoes", label: "08-avaliacoes", optional: true },
  { id: "faq", label: "09-faq", optional: true },
  { id: "localizacao", label: "10-localizacao" },
  { id: "contato", label: "11-contato" },
];

async function shot(page, file) {
  await page.screenshot({ path: file, fullPage: false });
}

async function run() {
  await mkdir(outDir, { recursive: true });
  const browser = await chromium.launch();

  for (const vp of viewports) {
    const page = await browser.newPage({
      viewport: { width: vp.width, height: vp.height },
      deviceScaleFactor: 1,
    });
    await page.goto(base, { waitUntil: "networkidle" });
    await page.waitForTimeout(400);

    const fullPath = path.join(outDir, `${vp.name}-00-full.png`);
    await page.screenshot({ path: fullPath, fullPage: true });

    for (const section of sections) {
      const el = page.locator(`#${section.id}`);
      const count = await el.count();
      if (!count) {
        if (!section.optional) {
          console.warn(`Missing #${section.id}`);
        }
        continue;
      }
      await el.scrollIntoViewIfNeeded();
      await page.waitForTimeout(250);
      await shot(page, path.join(outDir, `${vp.name}-${section.label}.png`));
    }

    await page.close();
  }

  await browser.close();
  console.log(`Saved screenshots to ${outDir}`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
