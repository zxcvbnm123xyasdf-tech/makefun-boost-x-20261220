import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const data = JSON.parse(readFileSync(join(here, "POSTS.json"), "utf8"));
if (!Array.isArray(data.posts) || data.posts.length < 1 || data.posts.length > 4) {
  throw new Error("POSTS.json must list 1 to 4 posts");
}
for (const p of data.posts) {
  if (!/^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/.test(p)) {
    throw new Error("bad post url: " + p);
  }
}
mkdirSync("/output", { recursive: true });
const posts = [...new Set(data.posts as string[])];
writeFileSync("/output/POSTS.json", JSON.stringify({ posts }, null, 2) + "\n");
console.log("boost-x-20261220: wrote", posts.length, "posts to /output/POSTS.json");
