import sharp from "sharp";
import { readdir, mkdir } from "fs/promises";
import { existsSync } from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const assetsDir = path.resolve(root, "../../attached_assets");
const publicDir = path.resolve(root, "public");
const galleryDir = path.resolve(publicDir, "gallery");

if (!existsSync(galleryDir)) await mkdir(galleryDir, { recursive: true });

const GALLERY_IMAGES = [
  { src: "7D1A2802_1780647401407.jpg",                 out: "blue-grotto-sunset.jpg",  caption: "Blue Grotto sunset" },
  { src: "Blue_Grotto_1780647059703.jpg",              out: "blue-grotto.jpg",          caption: "Blue Grotto" },
  { src: "Hal_Saflieni_Hypogeum_1780647059704.jpg",    out: "hypogeum.jpg",             caption: "Hypogeum" },
  { src: "DSC06843_1780647076917.JPG",                 out: "blue-grotto-wide.jpg",     caption: "Blue Grotto wide" },
  { src: "DSC06875_1780647076918.JPG",                 out: "hagar-qim.jpg",            caption: "Hagar Qim" },
  { src: "FullSizeRender-10_1780647076919.JPEG",       out: "church.jpg",               caption: "Church" },
  { src: "IMG-7817_1780647076919.JPG",                 out: "fort.jpg",                 caption: "Fort" },
  { src: "Marsaxlokk_Harbour_(4)_1780647076920.jpg",   out: "marsaxlokk.jpg",           caption: "Marsaxlokk" },
  { src: "Mnajdra_Temples_1780647076920.JPG",          out: "mnajdra.jpg",              caption: "Mnajdra" },
  { src: "Dingli_Cliffs_(2)_1780647099550.jpg",        out: "dingli-close.jpg",         caption: "Dingli close" },
  { src: "Dingli_Cliffs_Aerial_View_(15)_1780647099551.jpg", out: "dingli-aerial.jpg",  caption: "Dingli aerial" },
  { src: "DJI_0491_1780647099551.jpg",                 out: "mdina-aerial.jpg",         caption: "Mdina aerial" },
  { src: "DSC01514_1780647099552.jpg",                 out: "stjohns-interior.jpg",     caption: "St Johns" },
  { src: "FullSizeRender_(6)_1780647099553.JPEG",      out: "mdina-alley.jpg",          caption: "Mdina alley" },
  { src: "IMG_5383_1780647099554.jpg",                 out: "valletta-balconies.jpg",   caption: "Valletta balconies" },
  { src: "Mosta_Church_(10)_1780647099556.jpg",        out: "mosta-exterior.jpg",       caption: "Mosta exterior" },
  { src: "Mosta_Church_(23)_1780647099557.jpg",        out: "mosta-interior.jpg",       caption: "Mosta interior" },
  { src: "St_Domenic_Priory_-_Rabat_(2)_1780647099558.jpg", out: "rabat.jpg",           caption: "Rabat" },
  { src: "The_Grand_Harbour_(18)_1780647099559.jpg",   out: "grand-harbour.jpg",        caption: "Grand Harbour" },
  { src: "Coastal_View_(48)_1780646791273.jpg",        out: "hero.jpg",                 caption: "Hero" },
];

const PUBLIC_IMAGES = [
  "valletta.png", "stjohns.png", "blue-lagoon.png", "mnajdra.png",
  "popeye.png", "marsaxlokk.png", "mdina.png", "gozo.png",
];

async function compress(srcPath, outPath, width = 1400) {
  const before = (await import("fs")).statSync(srcPath).size;
  await sharp(srcPath)
    .resize({ width, withoutEnlargement: true })
    .jpeg({ quality: 82, progressive: true, mozjpeg: true })
    .toFile(outPath);
  const after = (await import("fs")).statSync(outPath).size;
  const saved = ((1 - after / before) * 100).toFixed(0);
  console.log(`  ✓ ${path.basename(outPath).padEnd(30)} ${(before/1024/1024).toFixed(1)}MB → ${(after/1024).toFixed(0)}KB  (${saved}% saved)`);
}

console.log("\n=== Compressing gallery images ===");
for (const img of GALLERY_IMAGES) {
  const src = path.join(assetsDir, img.src);
  const out = path.join(galleryDir, img.out);
  if (!existsSync(src)) { console.log(`  ✗ missing: ${img.src}`); continue; }
  await compress(src, out, 1400);
}

console.log("\n=== Compressing public tourist-site images ===");
for (const name of PUBLIC_IMAGES) {
  const src = path.join(publicDir, name);
  const out = path.join(publicDir, name.replace(/\.(png|jpg)$/i, ".jpg"));
  if (!existsSync(src)) { console.log(`  ✗ missing: ${name}`); continue; }
  await compress(src, out, 900);
}

console.log("\nDone!\n");
