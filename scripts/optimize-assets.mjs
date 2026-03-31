import path from "node:path";
import { fileURLToPath } from "node:url";
import { stat } from "node:fs/promises";
import sharp from "sharp";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const assetsDir = path.resolve(__dirname, "../src/assets");

const jobs = [
  {
    input: "LUXARA.png",
    output: "luxara-hero-opt.webp",
    width: 2400,
    quality: 72
  },
  {
    input: "bracelet show banner.png",
    output: "bracelet-show-banner-opt.webp",
    width: 2200,
    quality: 72
  },
  {
    input: "sale banner.png",
    output: "sale-banner-opt.webp",
    width: 2200,
    quality: 72
  },
  {
    input: "new arrival.png",
    output: "new-arrival-opt.webp",
    width: 1080,
    quality: 80
  },
  {
    input: "Page 1.jpeg",
    output: "page-1-opt.webp",
    width: 900,
    quality: 80
  },
  {
    input: "Page 2.jpeg",
    output: "page-2-opt.webp",
    width: 900,
    quality: 80
  },
  {
    input: "Page 3.jpeg",
    output: "page-3-opt.webp",
    width: 900,
    quality: 80
  },
  {
    input: "Page 4.jpeg",
    output: "page-4-opt.webp",
    width: 900,
    quality: 80
  },
  {
    input: "small width banner.jpg",
    output: "small-width-banner-opt.webp",
    width: 1200,
    quality: 78
  }
];

const toMb = (bytes) => (bytes / (1024 * 1024)).toFixed(2);

for (const job of jobs) {
  const inputPath = path.join(assetsDir, job.input);
  const outputPath = path.join(assetsDir, job.output);

  const inputStats = await stat(inputPath);

  await sharp(inputPath)
    .rotate()
    .resize({
      width: job.width,
      withoutEnlargement: true
    })
    .webp({
      quality: job.quality,
      effort: 6
    })
    .toFile(outputPath);

  const outputStats = await stat(outputPath);
  const reduction = ((1 - outputStats.size / inputStats.size) * 100).toFixed(1);

  console.log(
    `${job.input} -> ${job.output} | ${toMb(inputStats.size)}MB -> ${toMb(outputStats.size)}MB (${reduction}% smaller)`
  );
}
