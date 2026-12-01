const fs = require("fs");
const path = require("path");

function findPageFiles(dir, fileList = []) {
  if (!fs.existsSync(dir)) return fileList;
  const items = fs.readdirSync(dir);
  for (const item of items) {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      findPageFiles(fullPath, fileList);
    } else if (item === "__PAGE__.txt") {
      fileList.push(fullPath);
    }
  }
  return fileList;
}

const outDir = path.resolve(__dirname, "..", "out");
if (!fs.existsSync(outDir)) {
  console.log("No out/ directory found to flatten.");
  process.exit(0);
}

const pageFiles = findPageFiles(outDir);
console.log(`Found ${pageFiles.length} __PAGE__.txt files in out/`);

let created = 0;
for (const filePath of pageFiles) {
  const rel = path.relative(outDir, filePath);
  const parts = rel.split(path.sep);
  const nextIdx = parts.findIndex((p) => p.startsWith("__next."));
  if (nextIdx !== -1) {
    const pageDir = path.join(outDir, ...parts.slice(0, nextIdx));
    const subParts = parts.slice(nextIdx); // e.g. ["__next.store", "$d$category", "__PAGE__.txt"]
    const flatName = subParts.join("."); // e.g. "__next.store.$d$category.__PAGE__.txt"
    const targetPath = path.join(pageDir, flatName);
    if (targetPath !== filePath) {
      fs.copyFileSync(filePath, targetPath);
      created++;
    }
  }
}

console.log(`Successfully created ${created} flattened dot-notation RSC payload files!`);
