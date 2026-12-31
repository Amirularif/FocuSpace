// Makes web-sized backgrounds from the originals in src/Images.
// Usage:  npm run images -- lofi-cafe
// Creates public/backgrounds/lofi-cafe.webp and lofi-cafe-thumb.webp
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const SOURCE = path.join(__dirname, '../src/Images');
const OUTPUT = path.join(__dirname, '../public/backgrounds');
const EXTENSIONS = ['.webp', '.png', '.jpg', '.jpeg'];

const makeBackground = async (name) => {
  const source = EXTENSIONS.map((ext) => path.join(SOURCE, name + ext)).find((file) => fs.existsSync(file));
  if (!source) throw new Error(`No image called "${name}" in src/Images`);

  const save = async (suffix, width, quality) => {
    const file = path.join(OUTPUT, `${name}${suffix}.webp`);
    const { size } = await sharp(source).resize({ width, withoutEnlargement: true }).webp({ quality }).toFile(file);
    console.log(`${path.basename(file)}  ${Math.round(size / 1024)} KB`);
  };
  await save('', 1920, 80);
  await save('-thumb', 400, 75);
};

const main = async () => {
  const names = process.argv.slice(2).map((name) => path.parse(name).name);
  if (names.length === 0) throw new Error('Add the image name, for example: npm run images -- lofi-cafe');
  fs.mkdirSync(OUTPUT, { recursive: true });
  for (const name of names) await makeBackground(name);
};

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
