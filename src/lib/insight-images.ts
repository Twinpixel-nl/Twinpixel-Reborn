import sharp from "sharp";
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve, sep } from "node:path";

// Decap and the publishing job both write to public/uploads. Astro copies
// those files as-is. Keep the originals and generate variants only on demand.
const uploads = resolve("public/uploads");
const output = resolve("dist/_astro");

async function generate(file: string) {
  const input = await readFile(file);
  const meta = await sharp(input).metadata();
  const landscapeRotated = (meta.orientation ?? 1) >= 5;
  const max = landscapeRotated ? meta.height : meta.width;
  const widths = [...new Set([400, 800, 1200, 1680].map(w => Math.min(w, max)))];
  const variants = [];
  await mkdir(output, { recursive: true });

  for (const width of widths) {
    const { data, info } = await sharp(input).rotate().resize({ width })
      .webp({ quality: 81 }).toBuffer({ resolveWithObject: true });
    const hash = createHash("sha256").update(data).digest("hex").slice(0, 16);
    const name = `insight-${hash}.webp`;
    await writeFile(resolve(output, name), data);
    variants.push({ src: "/_astro/" + name, width: info.width, height: info.height });
  }

  return {
    ...variants[Math.min(1, variants.length - 1)],
    srcset: variants.map(v => `${v.src} ${v.width}w`).join(", "),
    social: variants[Math.min(2, variants.length - 1)].src,
  };
}

// Limit concurrent decodes when the entire archive renders at once.
let queue = Promise.resolve();
const cache = new Map<string, ReturnType<typeof generate>>();

export function insightImage(src?: string) {
  if (!import.meta.env.PROD || !src?.startsWith("/uploads/") || !/\.(png|jpe?g|webp)$/i.test(src)) return;
  const file = resolve("public", decodeURIComponent(src.slice(1)));
  if (!file.startsWith(uploads + sep)) return;
  if (!cache.has(file)) {
    const job = queue.then(() => generate(file));
    queue = job.then(() => {}, () => {});
    cache.set(file, job);
  }
  return cache.get(file);
}
