import { chromium } from "playwright";
import { mkdirSync, readFileSync, writeFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = join(root, "public");
const emblem = readFileSync(join(publicDir, "logo.svg"), "utf8");

const pages = [
  { file: "home", kicker: "Lomé · À vos côtés", title: "Vous n’avez pas à traverser cela seul.", image: "hero-care.webp" },
  { file: "activites", kicker: "Nos activités", title: "Agir près de vous", image: "community-walk.webp" },
  { file: "blog", kicker: "Blog", title: "Des repères clairs, pour avancer", image: "women-together.webp" },
  { file: "ressources", kicker: "Ressources", title: "Vous venez d’apprendre un diagnostic", image: "family-studio.webp" },
  { file: "agir", kicker: "Agir", title: "Votre temps peut alléger un chemin", image: "women-together.webp" },
  { file: "legal", kicker: "Confiance", title: "Vos informations restent protégées", image: "hero-care.webp" },
  { file: "contact", kicker: "Contact", title: "Écrire, appeler, être orienté", image: "friends-joy.webp" },
  { file: "don", kicker: "Faire un don", title: "Un geste libre, à votre mesure", image: "family-studio.webp" },
  { file: "404", kicker: "Page introuvable", title: "Cette page n’est pas ici", image: "family-together.webp" },
];

const articlesSource = readFileSync(join(root, "src/data/articles.ts"), "utf8");
const articles = [...articlesSource.matchAll(/slug: "([^"]+)"[\s\S]*?title: "([^"]+)"[\s\S]*?image: "\/images\/([^"]+)"/g)].map((match) => ({
  file: `article-${match[1]}`,
  kicker: "Article",
  title: match[2],
  image: match[3],
}));

function cardHtml({ kicker, title, image }) {
  const photo = `data:image/webp;base64,${readFileSync(join(publicDir, "images", image)).toString("base64")}`;
  return `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8" />
<style>
  @font-face { font-family: Fraunces; src: url("file://${join(root, "node_modules/@fontsource/fraunces/files/fraunces-latin-600-normal.woff2")}") format("woff2"); font-weight: 600; }
  @font-face { font-family: "Source Sans 3"; src: url("file://${join(root, "node_modules/@fontsource/source-sans-3/files/source-sans-3-latin-600-normal.woff2")}") format("woff2"); font-weight: 600; }
  html, body { margin: 0; width: 1200px; height: 630px; overflow: hidden; }
  .card { width: 1200px; height: 630px; display: grid; grid-template-columns: 1.05fr 0.95fr; background: #f4f8fd; position: relative; }
  .copy { padding: 64px 56px; display: flex; flex-direction: column; justify-content: center; background: linear-gradient(160deg, #071e36 0%, #0e4c86 100%); color: white; }
  .brand { display: flex; align-items: center; gap: 14px; margin-bottom: 28px; }
  .brand svg { width: 62px; height: 92px; position: relative; }
  .brand-logo { display: grid; place-items: center; width: 104px; height: 112px; border-radius: 18px; background: #f4f8fd; }
  .brand strong { display: block; font: 700 22px "Source Sans 3", sans-serif; letter-spacing: 0.04em; }
  .brand span { display: block; font: 600 14px "Source Sans 3", sans-serif; color: #f6c5d6; }
  .kicker { margin: 0 0 12px; font: 700 15px "Source Sans 3", sans-serif; letter-spacing: 0.14em; text-transform: uppercase; color: #f6c5d6; }
  h1 { margin: 0; font: 600 48px/1.12 Fraunces, serif; }
  .url { margin-top: 28px; font: 600 18px "Source Sans 3", sans-serif; color: #d6e6f5; }
  .photo { position: relative; }
  .photo img { width: 100%; height: 100%; object-fit: cover; object-position: center 20%; }
  .bar { position: absolute; left: 0; right: 0; bottom: 0; height: 10px; background: #c43d6e; }
</style>
</head>
<body>
  <div class="card">
    <div class="copy">
      <div class="brand"><div class="brand-logo">${emblem}</div><div><strong>LTCC</strong><span>Ligue Togolaise Contre le Cancer</span></div></div>
      <p class="kicker">${kicker}</p>
      <h1>${title}</h1>
      <p class="url">ltcc-us.vercel.app</p>
    </div>
    <div class="photo"><img src="${photo}" alt="" /></div>
    <div class="bar"></div>
  </div>
</body>
</html>`;
}

function iconHtml(size, pad) {
  const inner = Math.round(size * (1 - pad * 2));
  return `<!DOCTYPE html><html><body style="margin:0;width:${size}px;height:${size}px;background:#f4f8fd;display:grid;place-items:center">
    <div style="width:${inner}px;height:${inner}px;display:grid;place-items:center">${emblem.replace("<svg", `<svg height="${inner}"`)}</div>
  </body></html>`;
}

const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
mkdirSync(join(publicDir, "og"), { recursive: true });
mkdirSync(join(publicDir, "icons"), { recursive: true });

const ogPage = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
for (const item of [...pages, ...articles]) {
  await ogPage.setContent(cardHtml(item), { waitUntil: "load" });
  await ogPage.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map((img) => img.decode().catch(() => undefined)));
  });
  await ogPage.screenshot({ path: join(publicDir, "og", `${item.file}.png`), type: "png" });
  console.log("og", item.file);
}

const iconPage = await browser.newPage();
const icons = [
  ["favicon-16.png", 16, 0.04],
  ["favicon-32.png", 32, 0.04],
  ["favicon-48.png", 48, 0.04],
  ["apple-touch-icon.png", 180, 0.08],
  ["icon-192.png", 192, 0.08],
  ["icon-512.png", 512, 0.08],
  ["icon-maskable-512.png", 512, 0.18],
];
for (const [name, size, pad] of icons) {
  await iconPage.setViewportSize({ width: size, height: size });
  await iconPage.setContent(iconHtml(size, pad), { waitUntil: "load" });
  const target = name.startsWith("favicon-") ? join(publicDir, name) : join(publicDir, name === "apple-touch-icon.png" ? "" : "icons", name);
  await iconPage.screenshot({ path: name === "apple-touch-icon.png" ? join(publicDir, name) : target, type: "png" });
  console.log("icon", name);
}
await browser.close();

const py = `
from PIL import Image
from pathlib import Path
root = Path(${JSON.stringify(publicDir)})
sizes = [48, 32, 16]
images = [Image.open(root / f"favicon-{s}.png").convert("RGBA") for s in sizes]
images[0].save(root / "favicon.ico", format="ICO", sizes=[(s, s) for s in sizes], append_images=images[1:])
img_dir = root / "images"
count = 0
for src in sorted(img_dir.glob("*.webp")):
    dest = src.with_suffix(".avif")
    im = Image.open(src).convert("RGB")
    im.save(dest, "AVIF", quality=48)
    count += 1
print("avif", count)
`;
const result = spawnSync("python3", ["-c", py], { encoding: "utf8" });
if (result.status !== 0) {
  console.error(result.stderr);
  process.exit(result.status ?? 1);
}
process.stdout.write(result.stdout);

writeFileSync(
  join(publicDir, "safari-pinned-tab.svg"),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 72"><path fill="#000" d="M24.5 14.5c-7.8 5.2-11.2 14.2-8.4 22.6 1.8 5.4 6 9.2 10.4 13.1l4.2-4.6c-3.6-3.2-6.8-6.2-8.1-10.2-2-6.1.6-12.8 6.4-16.7z"/><path fill="#000" d="M47.5 14.5c7.8 5.2 11.2 14.2 8.4 22.6-1.8 5.4-6 9.2-10.4 13.1l-4.2-4.6c3.6-3.2 6.8-6.2 8.1-10.2 2-6.1-.6-12.8-6.4-16.7z"/><path fill="#000" d="M22.2 51.2c4.6 5.8 9.4 9.2 13.8 11.2 4.4-2 9.2-5.4 13.8-11.2l-4.4-3.6c-3.4 4.2-6.8 6.8-9.4 8.1-2.6-1.3-6-3.9-9.4-8.1z"/><path fill="#000" d="M36 40.4c-1.3-1.8-3.1-2.8-5.2-2.8-3.3 0-5.9 2.5-5.9 5.8 0 5.1 6.3 9.5 11.1 12.3 4.8-2.8 11.1-7.2 11.1-12.3 0-3.3-2.6-5.8-5.9-5.8-2.1 0-3.9 1-5.2 2.8z"/></svg>\n`,
);
console.log("assets ready", readdirSync(join(publicDir, "og")).length);
