// Télécharge les polices (sous-ensemble latin) depuis Google Fonts et les
// enregistre en local dans src/fonts/. But : supprimer le fetch réseau au
// moment du build (next/font/local au lieu de next/font/google), pour des
// builds fiables et reproductibles.
//
// Relancer avec : node scripts/download-fonts.mjs
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const OUT_DIR = path.join(process.cwd(), "src", "fonts");

// UA Firefox : indispensable pour que l'API css2 renvoie des woff2 (et non des ttf).
const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:122.0) Gecko/20100101 Firefox/122.0";

/**
 * families : chaque entrée décrit une requête css2.
 *  - variable: true  → une seule police variable (un fichier latin).
 *  - variable: false → polices statiques, un fichier par poids/style.
 */
const FAMILIES = [
  { slug: "baloo2", query: "Baloo+2:wght@400..700", variable: true },
  { slug: "nunito", query: "Nunito:wght@200..1000", variable: true },
  { slug: "caveat", query: "Caveat:wght@400..700", variable: true },
  { slug: "bangers", query: "Bangers", variable: false },
  { slug: "jost", query: "Jost:wght@100..900", variable: true },
  {
    slug: "cormorant",
    query: "Cormorant+Garamond:ital,wght@0,400;0,500;1,400;1,500",
    variable: false,
  },
];

// Extrait les blocs @font-face du sous-ensemble « latin » (pas « latin-ext »).
const LATIN_BLOCK = /\/\*\s*latin\s*\*\/\s*@font-face\s*{([\s\S]*?)}/g;

function field(body, name) {
  const m = body.match(new RegExp(`${name}:\\s*([^;]+);`));
  return m ? m[1].trim() : "";
}

async function fetchCss(query) {
  const url = `https://fonts.googleapis.com/css2?family=${query}&display=swap`;
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) throw new Error(`CSS ${query} : HTTP ${res.status}`);
  return res.text();
}

async function run() {
  await mkdir(OUT_DIR, { recursive: true });
  const manifest = [];

  for (const fam of FAMILIES) {
    const css = await fetchCss(fam.query);
    let match;
    let count = 0;
    while ((match = LATIN_BLOCK.exec(css)) !== null) {
      const body = match[1];
      const weight = field(body, "font-weight"); // ex "400" ou "400 700"
      const style = field(body, "font-style"); // "normal" | "italic"
      const srcMatch = body.match(/url\((https:[^)]+\.woff2)\)/);
      if (!srcMatch) continue;

      const parts = [fam.slug];
      if (!fam.variable) {
        parts.push(weight.replace(/\s+/g, "-"));
        if (style === "italic") parts.push("italic");
      }
      parts.push("latin");
      const filename = `${parts.join("-")}.woff2`;

      const bin = await fetch(srcMatch[1], { headers: { "User-Agent": UA } });
      if (!bin.ok) throw new Error(`woff2 ${filename} : HTTP ${bin.status}`);
      const buf = Buffer.from(await bin.arrayBuffer());
      await writeFile(path.join(OUT_DIR, filename), buf);
      manifest.push({ slug: fam.slug, weight, style, filename, bytes: buf.length });
      count++;
    }
    if (count === 0) throw new Error(`Aucun bloc latin trouvé pour ${fam.query}`);
  }

  console.log("Polices enregistrées dans src/fonts/ :");
  for (const m of manifest) {
    console.log(`  ${m.filename}  (poids ${m.weight}, ${m.style}, ${m.bytes} o)`);
  }
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
