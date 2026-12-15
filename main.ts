// Entry for make.fun Boost X bounty round boost-x-daily-20261214-2000. Copies POSTS.json to output for grader.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
copyFileSync(join(botDir, "POSTS.json"), join(outputDir, "POSTS.json"));
console.log("POSTS.json copied to", outputDir);
