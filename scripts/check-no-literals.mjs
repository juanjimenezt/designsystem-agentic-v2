// Autocomprobación de la Regla 3: busca colores literales (hex, rgb, hsl) en el código de src/.
// Los únicos valores permitidos viven en tokens/. Uso: npm run check:tokens
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const root = new URL("../src", import.meta.url).pathname;
const pattern = /#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(/g;
const files = [];
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(tsx?|css)$/.test(name)) files.push(p);
  }
};
walk(root);

let found = 0;
for (const file of files) {
  readFileSync(file, "utf8").split("\n").forEach((line, i) => {
    if (line.match(pattern)) {
      found++;
      console.log(`${file.replace(root, "src")}:${i + 1}  ${line.trim()}`);
    }
  });
}
if (found) {
  console.error(`\n${found} color(es) literal(es) fuera de tokens/. Usa un token semántico (Regla 3).`);
  process.exit(1);
}
console.log(`Sin colores literales en ${files.length} archivos de src/.`);
