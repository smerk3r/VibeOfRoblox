const fs = require("node:fs");
const path = require("node:path");
const sharp = require("sharp");
const pngToIco = require("png-to-ico");

async function main() {
  const root = path.resolve(__dirname, "..");
  const svg = path.join(root, "assets", "icon.svg");
  const png = path.join(root, "assets", "icon.png");
  const ico = path.join(root, "assets", "icon.ico");
  await sharp(svg).resize(256, 256).png().toFile(png);
  const buffer = await pngToIco([png]);
  fs.writeFileSync(ico, buffer);
  console.log("Generated Windows app icon:", ico);
}
main().catch((error) => { console.error(error); process.exit(1); });
