import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const html = `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <style>
    html, body { margin: 0; width: 1200px; height: 630px; }
    body {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 72px;
      background: linear-gradient(145deg, #0b0b0b 0%, #1a120e 55%, #0b0b0b 100%);
      color: #fff;
      font-family: Arial, sans-serif;
    }
    .bar { width: 96px; height: 8px; background: #F26B1D; border-radius: 999px; }
    .brand { font-size: 34px; letter-spacing: 8px; color: #F26B1D; font-weight: 700; text-transform: uppercase; }
    .title { font-size: 72px; font-weight: 800; line-height: 1.05; max-width: 900px; margin-top: 18px; }
    .motto { font-size: 28px; color: #d6d3d1; letter-spacing: 2px; margin-top: 18px; }
    .foot { color: #a8a29e; font-size: 22px; }
  </style>
</head>
<body>
  <div class="bar"></div>
  <div>
    <div class="brand">Claudio Design Black</div>
    <div class="title">Barbearia em Santos</div>
    <div class="motto">Respeito, estilo e confiança</div>
  </div>
  <div class="foot">Mais de 300 avaliações no Google · Agende pelo CashBarber</div>
</body>
</html>`;

const out = path.resolve("public/og.png");
await mkdir("public", { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html, { waitUntil: "load" });
await page.screenshot({ path: out, type: "png" });
await browser.close();
console.log("Wrote", out);
