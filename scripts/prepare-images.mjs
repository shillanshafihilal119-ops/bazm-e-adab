import sharp from "sharp";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const imagesDir = path.join(root, "public", "images");
const sourcesDir = path.join(root, "assets", "source-images");

const sources = [
  { src: "src-hero-library.jpg", out: "hero-library.webp", width: 1920, quality: 82 },
  { src: "src-library-admont.jpg", out: "library-admont.webp", width: 1800, quality: 82 },
  {
    src: "src-reading-corot.jpg",
    out: "reading-corot.webp",
    width: 1200,
    quality: 84,
    crop: { left: 0.04, top: 0.015, width: 0.92, height: 0.97 },
  },
  { src: "src-department-poetry.jpg", out: "department-poetry.webp", width: 1200, quality: 82 },
  { src: "src-department-psychology.jpg", out: "department-psychology.webp", width: 1200, quality: 82 },
  {
    src: "src-department-criticism.jpg",
    out: "department-criticism.webp",
    width: 1200,
    quality: 82,
    crop: { left: 0.05, top: 0.03, width: 0.9, height: 0.94 },
  },
  { src: "src-department-writing.jpg", out: "department-writing.webp", width: 1200, quality: 82 },
  { src: "src-department-aesthetics.jpg", out: "department-aesthetics.webp", width: 1100, quality: 82 },
  { src: "src-journal-library.jpg", out: "journal-library.webp", width: 1200, quality: 82 },
];

const placeholders = {};

for (const item of sources) {
  const input = path.join(sourcesDir, item.src);
  const output = path.join(imagesDir, item.out);
  const meta = await sharp(input).metadata();
  const crop = item.crop
    ? {
        left: Math.round((meta.width ?? 0) * item.crop.left),
        top: Math.round((meta.height ?? 0) * item.crop.top),
        width: Math.round((meta.width ?? 0) * item.crop.width),
        height: Math.round((meta.height ?? 0) * item.crop.height),
      }
    : null;
  const width = Math.min(item.width, crop?.width ?? meta.width ?? item.width);

  let pipeline = sharp(input).rotate();
  if (crop) pipeline = pipeline.extract(crop);

  await pipeline
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: item.quality, effort: 5 })
    .toFile(output);

  let tinyPipeline = sharp(input).rotate();
  if (crop) tinyPipeline = tinyPipeline.extract(crop);

  const tiny = await tinyPipeline
    .resize({ width: 24 })
    .blur(1.5)
    .webp({ quality: 40 })
    .toBuffer();

  placeholders[item.out] = `data:image/webp;base64,${tiny.toString("base64")}`;
  const stats = await sharp(output).metadata();
  console.log(
    `${item.out}: ${stats.width}x${stats.height} (${Math.round(
      (await readFile(output)).length / 1024,
    )} KB)`,
  );
}

await writeFile(
  path.join(root, "src", "content", "image-placeholders.json"),
  JSON.stringify(placeholders, null, 2) + "\n",
);

// Open Graph image: the library photograph with an editorial overlay.
const heroBuffer = await sharp(path.join(imagesDir, "hero-library.webp"))
  .resize(1200, 630, { fit: "cover", position: "centre" })
  .modulate({ brightness: 0.55, saturation: 0.8 })
  .toBuffer();

const overlay = Buffer.from(`
<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="scrim" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#24211F" stop-opacity="0.55"/>
      <stop offset="0.55" stop-color="#24211F" stop-opacity="0.35"/>
      <stop offset="1" stop-color="#24211F" stop-opacity="0.82"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#scrim)"/>
  <rect x="38" y="38" width="1124" height="554" fill="none" stroke="#D8C6A5" stroke-opacity="0.55" stroke-width="1"/>
  <rect x="48" y="48" width="1104" height="534" fill="none" stroke="#D8C6A5" stroke-opacity="0.22" stroke-width="1"/>
  <text x="600" y="190" text-anchor="middle" fill="#D8C6A5" font-family="Georgia, 'Times New Roman', serif" font-size="19" letter-spacing="9">THE LITERARY ACADEMY</text>
  <line x1="470" y1="225" x2="530" y2="225" stroke="#B69A65" stroke-width="1"/>
  <path d="M600 216 l9 9 -9 9 -9 -9 z" fill="#B69A65"/>
  <line x1="670" y1="225" x2="730" y2="225" stroke="#B69A65" stroke-width="1"/>
  <text x="600" y="330" text-anchor="middle" fill="#F5F0E6" font-family="Georgia, 'Times New Roman', serif" font-size="76" letter-spacing="5">BAZM-E-ADAB</text>
  <text x="600" y="408" text-anchor="middle" fill="#D8C6A5" font-family="Georgia, 'Times New Roman', serif" font-size="36" letter-spacing="2">بزمِ ادب</text>
  <text x="600" y="485" text-anchor="middle" fill="#F5F0E6" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="28" opacity="0.92">Where Literature Finds Its Voice.</text>
  <text x="600" y="548" text-anchor="middle" fill="#B69A65" font-family="Georgia, 'Times New Roman', serif" font-size="15" letter-spacing="4">LITERATURE · CRITICISM · AESTHETICS · CREATIVE WRITING</text>
</svg>`);

await sharp({
  create: { width: 1200, height: 630, channels: 3, background: "#24211F" },
})
  .composite([
    { input: heroBuffer, top: 0, left: 0 },
    { input: overlay, top: 0, left: 0 },
  ])
  .jpeg({ quality: 88, mozjpeg: true })
  .toFile(path.join(root, "public", "og.jpg"));

console.log("og.jpg created");
