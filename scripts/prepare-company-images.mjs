import sharp from "sharp";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

// The built-in image generator creates the artwork and embedded logo. This step
// only resizes/encodes its selected results and records provenance for the project.
const inputDirectory = process.argv[2];
if (!inputDirectory) throw new Error("Pass the generated_images directory containing the selected PNG files.");
const assets = [
  ["carwash", "exec-8be5123a-ae32-45de-80b9-89efa2a1d991.png", "Mobile car wash in an ordinary courtyard; worker wiping a sedan window with microfiber, practical wash kit and natural daylight."],
  ["mechanic", "exec-8cc7e2f3-8412-4889-97df-5b070fec5554.png", "Mobile mechanic seen over the shoulder using a socket wrench in a plausible engine bay, safe private parking area and ordinary daylight."],
  ["automotive-electronics", "exec-bcc4af40-55a6-46de-a399-8859b396ca14.png", "Natural daylight electronics workbench; diagnostic interfaces, GPS module and technician hands, no fabricated specifications."],
  ["car-market", "exec-d3348a44-8d65-4859-ad34-47296954b040.png", "Silver sedan inspected with a paint thickness gauge in an ordinary inspection bay; natural editorial photograph."],
  ["imports", "exec-5b9c6d03-7190-4f0f-9c83-092a18abe940.png", "Parts warehouse loading bay, unlabelled cardboard boxes and two cars outside; natural overcast daylight."],
  ["parts-store", "exec-85278ec8-1d71-4ef8-b012-1962f61e9a99.png", "Parts shop counter, brake pads, air filter and spark plugs; realistic cardboard and metal textures."],
  ["parts-market", "exec-1442617a-8f14-491f-a15c-ab9451b1b37b.png", "Parts distributor checks a box with a scanner, with stocked shelves in the background; no invented prices."],
  ["vehicle-inquiries", "exec-d6a282ea-05dc-42ce-bfc0-4154c3dddaf0.png", "Parked driver's hand holding a dark phone beside a key with toll plaza in background; no invented UI or personal data."],
  ["roadside", "exec-2393cb52-60d4-4d7f-9a6e-5c5bfeb85a5e.png", "Assistance van, technician carrying a toolbox and silver sedan safely parked beside forested northern Iranian hills."],
];
const target = path.resolve("public/images/company");
const ogTarget = path.resolve("public/images/og");
await mkdir(target, { recursive: true }); await mkdir(ogTarget, { recursive: true });
const manifest = [];
for (const [name, file, prompt] of assets) {
  const source = path.join(inputDirectory, file);
  const xmp = `<x:xmpmeta xmlns:x="adobe:ns:meta/"><rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"><rdf:Description xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:xmpRights="http://ns.adobe.com/xap/1.0/rights/"><dc:creator><rdf:Seq><rdf:li>خودرو چاره</rdf:li></rdf:Seq></dc:creator><dc:rights><rdf:Alt><rdf:li xml:lang="x-default">خودرو چاره — brand attribution; conceptual AI-generated artwork</rdf:li></rdf:Alt></dc:rights><xmpRights:WebStatement>https://khodrochare.ir/image-rights</xmpRights:WebStatement></rdf:Description></rdf:RDF></x:xmpmeta>`;
  await sharp(source).resize({ width: 1600, withoutEnlargement: true }).withXmp(xmp).webp({ quality: 80 }).toFile(path.join(target, `${name}.webp`));
  await sharp(source).resize(1200, 630, { fit: "cover" }).withXmp(xmp).jpeg({ quality: 80, mozjpeg: true }).toFile(path.join(ogTarget, `${name}.jpg`));
  manifest.push({ asset: `/images/company/${name}.webp`, socialImage: `/images/og/${name}.jpg`, generator: "built-in image_gen", createdAt: "2026-12-07", reference: "/images/khodrochare-brand-wordmark-dark.webp", prompt, sharedConstraints: "16:9 natural editorial commercial photography, plausible proportions, ordinary Iranian setting; exact supplied logo watermark; no other text, fabricated UI, prices or certificates. Conceptual artwork, not evidence of actual staff or premises." });
}
await writeFile(path.join(target, "SOURCES.json"), JSON.stringify(manifest, null, 2) + "\n");
console.log(`Prepared ${assets.length} branded WebP images and social previews.`);
