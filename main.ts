// Boost X entry: publish the quote-post list for grading.
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const manifest = join(sourceDir, "POSTS.json");

if (!existsSync(manifest)) {
  throw new Error(`Missing POSTS.json in ${sourceDir}`);
}

mkdirSync(targetDir, { recursive: true });
copyFileSync(manifest, join(targetDir, "POSTS.json"));
console.log(`Done: POSTS.json is ready in ${targetDir}`);
