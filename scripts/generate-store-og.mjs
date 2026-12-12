import sharp from "sharp";

const sourceDirectory = "public/images/products";
const outputDirectory = "public/images/og";
const wordmarkPath = "public/images/khodrochare-brand-wordmark-dark.webp";
const cards = [
  ["store-motor-oil-branded.webp", "store-motor-oil.jpg"],
  ["store-car-battery-branded.webp", "store-car-battery.jpg"],
  ["store-consumables-branded.webp", "store-consumables.jpg"],
];
const badge = Buffer.from('<svg width="350" height="94" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="348" height="92" rx="18" fill="#f3f6f4" stroke="#fff" stroke-opacity=".5"/></svg>');
const wordmark = await sharp(wordmarkPath).resize({ width: 290, height: 79, fit: "inside" }).png().toBuffer();
for (const [source, output] of cards) {
  const product = await sharp(`${sourceDirectory}/${source}`).resize({ width: 610, height: 610, fit: "contain" }).png().toBuffer();
  await sharp({ create: { width: 1200, height: 630, channels: 3, background: "#091321" } })
    .composite([{ input: product, left: 20, top: 10 }, { input: badge, left: 820, top: 500 }, { input: wordmark, left: 850, top: 508 }])
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(`${outputDirectory}/${output}`);
}
console.log("Created 3 branded store social preview images.");
