import fs from "node:fs";
import path from "node:path";

const DIRS = ["public/guides", "public/gta5"];
const WARN_BYTES = 400 * 1024; // 400 KB threshold

let totalCount = 0;
let totalBytes = 0;
const large = [];

for (const rel of DIRS) {
  const fullDir = path.resolve(rel);
  if (!fs.existsSync(fullDir)) continue;
  for (const name of fs.readdirSync(fullDir)) {
    const fp = path.join(fullDir, name);
    const stat = fs.statSync(fp);
    if (!stat.isFile() || !/\.(jpe?g|png|webp)$/i.test(name)) continue;
    totalCount++;
    totalBytes += stat.size;
    if (stat.size > WARN_BYTES) {
      large.push({ file: `${rel}/${name}`, kb: Math.round(stat.size / 1024) });
    }
  }
}

console.log("=== SAFD STATIC IMAGE OPTIMIZATION AUDIT ===");
console.log(`Files checked: ${totalCount}`);
console.log(`Total size: ${(totalBytes / (1024 * 1024)).toFixed(2)} MB (avg ${totalCount ? Math.round(totalBytes / totalCount / 1024) : 0} KB/file)`);
if (large.length === 0) {
  console.log("All static images are under 400 KB.");
} else {
  console.log(`Files over 400 KB (${large.length}):`);
  for (const l of large.sort((a, b) => b.kb - a.kb)) {
    console.log(`  - ${l.file}: ${l.kb} KB`);
  }
}
