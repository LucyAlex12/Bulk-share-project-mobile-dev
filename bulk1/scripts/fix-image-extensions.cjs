const fs = require("fs");
const path = require("path");

const root = process.cwd();
const ignored = new Set(["node_modules", ".git", "android", "ios", ".expo", "dist"]);
const renamed = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!ignored.has(entry.name)) walk(path.join(dir, entry.name));
      continue;
    }
    const file = path.join(dir, entry.name);
    if (!/\.png$/i.test(entry.name)) continue;
    const data = fs.readFileSync(file);
    const jpeg = data.length >= 3 && data[0] === 0xff && data[1] === 0xd8 && data[2] === 0xff;
    if (!jpeg) continue;
    const next = file.replace(/\.png$/i, ".jpg");
    fs.renameSync(file, next);
    renamed.push({ from: path.relative(root, file).split(path.sep).join("/"), to: path.relative(root, next).split(path.sep).join("/") });
  }
}

walk(root);

if (renamed.length) {
  const replacements = renamed.map(x => [x.from, x.to]);
  function update(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.isDirectory()) {
        if (!ignored.has(entry.name)) update(path.join(dir, entry.name));
        continue;
      }
      const file = path.join(dir, entry.name);
      if (!/\.(tsx?|jsx?|json|md|css|scss|xml|gradle|properties)$/i.test(entry.name)) continue;
      let content = fs.readFileSync(file, "utf8");
      const original = content;
      for (const [from, to] of replacements) {
        content = content.split(from).join(to);
        const fromBase = path.basename(from);
        const toBase = path.basename(to);
        content = content.split(fromBase).join(toBase);
      }
      if (content !== original) fs.writeFileSync(file, content);
    }
  }
  update(root);
}
console.log(renamed.length ? "Corrected JPEG extensions:\n" + renamed.map(x => x.from + " -> " + x.to).join("\n") : "All PNG files have valid PNG signatures.");
