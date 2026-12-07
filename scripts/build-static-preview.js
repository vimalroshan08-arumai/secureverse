const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const output = path.join(root, "_site");
const files = [
  ["frontend/pages/index.html", "index.html"],
  ["frontend/pages/about.html", "about.html"],
  ["frontend/css/styles.css", "css/styles.css"],
];

fs.rmSync(output, { recursive: true, force: true });

for (const [sourcePath, outputPath] of files) {
  const destination = path.join(output, outputPath);
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.copyFileSync(path.join(root, sourcePath), destination);
}
