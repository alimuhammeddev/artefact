/**
 * Downloads the object photography used in lib/content from The Metropolitan
 * Museum of Art Open Access programme (CC0) and stores web-ready copies in
 * public/images/objects.
 *
 * The Met's originals are 1–15 MB each. Optimising them on request is slow and
 * can time out, so we prepare them once:
 *
 *   <name>.jpg            1200px JPEG — the canonical `src` (also used for
 *                         Open Graph images, where WebP support is patchy)
 *   <name>-<width>.webp   640 / 1080 / 1600px — picked by the image
 *                         loader in lib/image-loader.ts
 *
 * Run with: pnpm images:objects   (skips files that already exist)
 */
import fs from "node:fs/promises";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
// sharp ships with Next.js; resolve it through next so no extra dependency is needed.
const sharp = require(require.resolve("sharp", { paths: [require.resolve("next")] }));

const ROOT = path.resolve(import.meta.dirname, "..");
const OUT = path.join(ROOT, "public/images/objects");
const WIDTHS = [640, 1080, 1600];
const SOURCE = "https://images.metmuseum.org/CRDImages/";

/** Must match objectImageName() in lib/content/media.ts. */
const nameFor = (metPath) => metPath.replace("/original/", "-").replace(/\.jpe?g$/i, "").toLowerCase();

// Collect every met("...") reference in the content layer, pages and components.
const sources = [];
for (const dir of ["lib", "app", "components"]) {
  for (const file of await fs.readdir(path.join(ROOT, dir), { recursive: true })) {
    if (/\.tsx?$/.test(file)) sources.push(await fs.readFile(path.join(ROOT, dir, file), "utf8"));
  }
}
const paths = [...new Set(sources.flatMap((c) => [...c.matchAll(/met\("([^"]+)"\)/g)].map((m) => m[1])))];
await fs.mkdir(OUT, { recursive: true });

const exists = (f) => fs.access(f).then(() => true, () => false);

async function prepare(metPath) {
  const name = nameFor(metPath);
  const targets = [path.join(OUT, `${name}.jpg`), ...WIDTHS.map((w) => path.join(OUT, `${name}-${w}.webp`))];
  if ((await Promise.all(targets.map(exists))).every(Boolean)) return `skip  ${name}`;

  const res = await fetch(SOURCE + metPath, { signal: AbortSignal.timeout(120_000) });
  if (!res.ok) throw new Error(`${metPath}: HTTP ${res.status}`);
  const input = Buffer.from(await res.arrayBuffer());
  const base = () => sharp(input, { failOn: "none" }).rotate();

  await base()
    .resize({ width: 1200, height: 1200, fit: "inside", withoutEnlargement: true })
    .jpeg({ quality: 82, progressive: true, mozjpeg: true })
    .toFile(targets[0]);
  for (const [i, w] of WIDTHS.entries()) {
    await base()
      .resize({ width: w, withoutEnlargement: true }) // srcset widths describe pixel width
      .webp({ quality: w <= 640 ? 72 : 78 })
      .toFile(targets[i + 1]);
  }
  return `ok    ${name}  (${(input.length / 1048576).toFixed(1)} MB source)`;
}

// A few downloads at a time keeps this quick without hammering the source.
const queue = [...paths];
let failed = 0;
await Promise.all(
  Array.from({ length: 4 }, async () => {
    for (let p = queue.shift(); p; p = queue.shift()) {
      try {
        console.log(await prepare(p));
      } catch (e) {
        failed++;
        console.error(`FAIL  ${p}: ${e.message}`);
      }
    }
  }),
);
console.log(`\n${paths.length - failed}/${paths.length} object images ready in public/images/objects`);
if (failed) process.exit(1);
