import { copyFile, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "POSTS.json");
const outputDir = "/output";
const destination = join(outputDir, "POSTS.json");

await mkdir(outputDir, { recursive: true });
await copyFile(source, destination);
console.log(`Copied ${source} to ${destination}`);
