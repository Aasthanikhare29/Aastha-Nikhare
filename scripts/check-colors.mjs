import { globSync, readFileSync } from "node:fs";

const definitions = new Set(["src/styles/colors.js", "src/styles/palette.css"]);
const literal = /#[\da-f]{3,4}(?:[\da-f]{2}){0,2}\b|\b(?:rgba?|hsla?|hwb|oklch|oklab|lab|lch)\(\s*[.\d]|(?<![\w-])(?:white|black|red|yellow|blue|green|purple|orange|gold|gray|grey)(?=\s*[;,)])/i;
const palette = readFileSync("src/styles/palette.css", "utf8");
for (const path of ["index.html", ...globSync("src/**/*.{js,jsx,ts,tsx,css,svg}")]) {
  const file = path.replaceAll("\\", "/");
  if (definitions.has(file) || file.includes("/__tests__/")) continue;
  const source = readFileSync(file, "utf8");
  const content = file === "src/styles/global.css"
    ? source.replace(/^:root(?:\[data-theme="light"\])?\s*\{[^}]*\}/gm, block => block.replace(/[^\n]/g, " "))
    : source;
  content.split("\n").forEach((line, i) => {
    const code = line.replace(/\/\*.*?\*\//g, "");
    const match = code.match(literal);
    if (match && (file.endsWith(".css") || !/^[a-z]+$/i.test(match[0]))) {
      console.error(file + ":" + (i + 1), "Use a shared color token for", match[0]);
      process.exitCode = 1;
    }
    for (const [, name] of line.matchAll(/var\((--palette-[\w-]+)/g)) {
      if (!palette.includes(name + ":")) {
        console.error(file + ":" + (i + 1), "Unknown palette token", name);
        process.exitCode = 1;
      }
    }
  });
}
