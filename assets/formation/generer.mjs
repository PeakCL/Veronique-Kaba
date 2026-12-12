/**
 * Génère le PDF du support de cours de la Formation Magnétisme, niveau 1.
 *
 *   node assets/formation/generer.mjs
 *
 * Produit private/formation/niveau-1-support-de-cours.pdf (A4), servi aux seuls
 * élèves connectés par la route /formation/espace/niveau-1/support.
 * Texte : document fourni par Véronique (déc. 2026), relu et corrigé.
 * Charte : identique à la carte de visite (crème, noir, or, Cormorant + Jost).
 * Rendu par Google Chrome (mode headless). Variable CHROME pour un autre chemin.
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, unlinkSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..", "..");
const CHROME = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const OUT = join(root, "private", "formation", "niveau-1-support-de-cours.pdf");

// ── Pictogrammes Lucide (mêmes que sur le site et la carte de visite) ──
async function icon(name) {
  const mod = await import(pathToFileURL(join(root, `node_modules/lucide-react/dist/esm/icons/${name}.js`)));
  const inner = mod.__iconNode
    .map(([tag, attrs]) => {
      const a = Object.entries(attrs)
        .filter(([k]) => k !== "key")
        .map(([k, v]) => `${k}="${v}"`)
        .join(" ");
      return `<${tag} ${a}/>`;
    })
    .join("");
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
}

const ic = Object.fromEntries(
  await Promise.all(
    ["sparkles", "hand-heart", "tree-deciduous", "gem", "droplets", "waves", "trees", "leaf", "sun", "repeat-2", "shield-check", "sprout"].map(
      async (n) => [n, await icon(n)],
    ),
  ),
);

// Pictogramme maison : les 7 chakras alignés le long de la colonne
const chakras = (() => {
  const dots = Array.from({ length: 7 }, (_, i) => {
    const y = 4 + i * 16 / 6;
    return `<circle cx="12" cy="${y.toFixed(2)}" r="${i === 0 || i === 6 ? 1.5 : 1.2}" fill="currentColor" stroke="none"/>`;
  }).join("");
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round"><line x1="12" y1="3" x2="12" y2="21" opacity=".45"/>${dots}</svg>`;
})();

// ── Ressources : polices et logos ──
const b64 = (p) => readFileSync(join(root, p)).toString("base64");
const font = (file) => `url(data:font/woff2;base64,${b64(`assets/carte-de-visite/polices/${file}`)}) format("woff2")`;
const logoOr = `data:image/webp;base64,${b64("public/presentation-logo/logo-or-transparent.webp")}`;
const logoNoir = `data:image/webp;base64,${b64("public/presentation-logo/logo-noir-transparent.webp")}`;

// Fines ondes dorées (reprises du verso de la carte de visite)
const ondes = Array.from({ length: 7 }, (_, i) =>
  `<path d="M0 ${250 + i * 9} C 180 ${150 + i * 14}, 260 ${360 - i * 10}, 425 ${265 + i * 4} S 680 ${150 + i * 12}, 850 ${240 + i * 8}" fill="none" stroke="#C9A15B" stroke-width="0.8" opacity="${(0.18 + i * 0.05).toFixed(2)}"/>`,
).join("");

const sectionHead = (num, titre, picto, sous = "") => `
  <header class="sec">
    <span class="pict">${picto}</span>
    <div>
      ${num ? `<p class="num">${num}</p>` : ""}
      <h2>${titre}</h2>
      ${sous ? `<p class="sous">${sous}</p>` : ""}
    </div>
  </header>`;

const item = (picto, titre, texte) => `
  <div class="item">
    <span class="mini">${picto}</span>
    <div><h4>${titre}</h4><p>${texte}</p></div>
  </div>`;

const pied = (n) => `
  <footer class="pied">
    <span>Véronique Kaba · Formation Magnétisme, niveau 1</span>
    <span>${n}</span>
  </footer>`;

const html = `<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><title>Formation Magnétisme, niveau 1 · Support de cours</title>
<style>
@font-face { font-family: "Cormorant"; src: ${font("cormorant-garamond-latin-500-normal.woff2")}; font-weight: 500; }
@font-face { font-family: "Jost"; src: ${font("jost-latin-300-normal.woff2")}; font-weight: 300; }
@font-face { font-family: "Jost"; src: ${font("jost-latin-400-normal.woff2")}; font-weight: 400; }
@page { size: A4; margin: 0; }
* { box-sizing: border-box; margin: 0; padding: 0; }
:root { --or: #c9a15b; --or-fonce: #9c7634; --encre: #1b1815; --creme: #f8f4ec; --creme2: #efe8dc; }
body { font-family: "Jost", sans-serif; font-weight: 300; color: var(--encre); font-size: 10.6pt; line-height: 1.6; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
.page { width: 210mm; height: 297mm; position: relative; overflow: hidden; page-break-after: always; padding: 20mm 22mm 24mm;
  background: radial-gradient(circle at 18% 8%, #fbf8f2, var(--creme) 45%, var(--creme2) 100%); }
.page:last-child { page-break-after: auto; }
h1, h2, h3 { font-family: "Cormorant", serif; font-weight: 500; letter-spacing: .01em; }
strong { font-weight: 400; }

/* Couverture */
.cover { background: radial-gradient(ellipse at 50% 38%, #1d1813, #070605 78%); color: var(--or); display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 0 24mm; }
.cover svg.ondes { position: absolute; left: 0; right: 0; top: 112mm; width: 100%; height: 90mm; }
.cover img { width: 92mm; position: relative; margin-top: -14mm; }
.cover .kicker { font-family: "Jost"; font-weight: 400; letter-spacing: .32em; text-transform: uppercase; font-size: 8.5pt; margin-top: 12mm; color: #b8893f; }
.cover h1 { font-size: 40pt; line-height: 1.08; margin-top: 5mm; color: #e2c58d; }
.cover .niveau { font-family: "Cormorant"; font-size: 20pt; margin-top: 3mm; color: var(--or); }
.cover .trait { width: 14mm; height: .3mm; background: var(--or); margin: 9mm auto; }
.cover .devise { letter-spacing: .3em; font-size: 8pt; text-transform: uppercase; font-weight: 400; }
.cover .auteur { position: absolute; bottom: 20mm; left: 0; right: 0; font-size: 9pt; letter-spacing: .18em; text-transform: uppercase; color: #8f7650; }

/* En-tête de page intérieure */
.bandeau { display: flex; align-items: center; justify-content: space-between; border-bottom: .2mm solid rgba(201,161,91,.55); padding-bottom: 4mm; margin-bottom: 9mm; }
.bandeau img { height: 13mm; }
.bandeau span { font-size: 7.5pt; letter-spacing: .25em; text-transform: uppercase; color: var(--or-fonce); font-weight: 400; }

/* Sections */
.sec { display: flex; gap: 5mm; align-items: center; margin: 0 0 6mm; }
.sec + * { margin-top: 0; }
.pict { flex: none; width: 15mm; height: 15mm; border-radius: 50%; border: .3mm solid var(--or); display: grid; place-items: center; color: var(--or-fonce); background: rgba(255,255,255,.55); }
.pict svg { width: 7.5mm; height: 7.5mm; }
.num { font-size: 7.5pt; letter-spacing: .3em; text-transform: uppercase; color: var(--or-fonce); font-weight: 400; }
h2 { font-size: 24pt; line-height: 1.1; }
.sous { font-size: 9.5pt; color: #6b5f50; margin-top: 1mm; }
h3 { font-size: 16pt; margin: 7mm 0 3mm; display: flex; align-items: baseline; gap: 3mm; }
h3 .lettre { color: var(--or); }
p + p { margin-top: 2.6mm; }
.bloc { margin-bottom: 8mm; }

.encadre { background: rgba(255,255,255,.6); border: .2mm solid rgba(201,161,91,.5); border-left: 1mm solid var(--or); border-radius: 0 3mm 3mm 0; padding: 4.5mm 6mm; margin: 5mm 0; }
.encadre .titre { font-family: "Cormorant"; font-size: 13pt; margin-bottom: 1.5mm; color: var(--or-fonce); }

.item { display: flex; gap: 4mm; margin: 3.6mm 0; page-break-inside: avoid; }
.mini { flex: none; width: 8.5mm; height: 8.5mm; border-radius: 50%; background: var(--encre); color: var(--or); display: grid; place-items: center; margin-top: .5mm; }
.mini svg { width: 4.6mm; height: 4.6mm; }
.item h4 { font-weight: 400; font-size: 10.6pt; letter-spacing: .02em; }

ol.etapes { list-style: none; counter-reset: e; margin: 4mm 0; }
ol.etapes li { counter-increment: e; position: relative; padding-left: 11mm; margin: 3mm 0; }
ol.etapes li::before { content: counter(e); position: absolute; left: 0; top: -.3mm; width: 7mm; height: 7mm; border-radius: 50%; border: .3mm solid var(--or); font-family: "Cormorant"; font-size: 12pt; line-height: 6.6mm; text-align: center; color: var(--or-fonce); }

blockquote { font-family: "Cormorant"; font-size: 15pt; line-height: 1.4; text-align: center; color: var(--encre); padding: 6mm 10mm; margin: 5mm 0; position: relative; }
blockquote::before, blockquote::after { content: ""; display: block; width: 12mm; height: .3mm; background: var(--or); margin: 0 auto 4mm; }
blockquote::after { margin: 4mm auto 0; }

.routine { background: radial-gradient(ellipse at 50% 30%, #1d1813, #0b0907 85%); color: #efe3cc; border-radius: 4mm; padding: 9mm 10mm; margin-top: 8mm; }
.routine h2 { color: #e2c58d; font-size: 21pt; }
.routine .intro { margin: 3mm 0 5mm; }
.routine ol.etapes li::before { color: var(--or); }
.routine .fin { font-family: "Cormorant"; font-size: 14pt; margin-top: 6mm; color: #e2c58d; }

.pied { position: absolute; left: 22mm; right: 22mm; bottom: 11mm; display: flex; justify-content: space-between; font-size: 7.2pt; letter-spacing: .12em; text-transform: uppercase; color: #9b8a72; border-top: .2mm solid rgba(201,161,91,.35); padding-top: 2.5mm; }
.avert { position: absolute; left: 22mm; right: 22mm; bottom: 18mm; font-size: 7.6pt; color: #7d6f5e; text-align: center; }
</style></head>
<body>

<!-- 1. Couverture -->
<section class="page cover">
  <svg class="ondes" viewBox="0 0 850 500" preserveAspectRatio="none">${ondes}</svg>
  <img src="${logoOr}" alt="Logo Véronique Kaba">
  <p class="kicker">Support de cours</p>
  <h1>Formation<br>Magnétisme</h1>
  <p class="niveau">Niveau 1</p>
  <div class="trait"></div>
  <p class="devise">Équilibre · Énergie · Harmonie</p>
  <p class="auteur">Véronique Kaba · Magnétiseuse énergéticienne</p>
</section>

<!-- 2. Essentiels + balle énergétique -->
<section class="page">
  <div class="bandeau"><img src="${logoNoir}" alt=""><span>Formation Magnétisme · Niveau 1</span></div>

  <div class="bloc">
    ${sectionHead("", "Les essentiels à retenir", ic["sparkles"])}
    <p>Si tu doutes encore pendant ou avant un soin, souviens-toi de ton expérience avec le magnétisme : ce que tu as insufflé dans le fruit, la partie positive et la partie négative.</p>
    <p>Que tu en fasses un métier ou que tu souhaites simplement te soigner (ou soigner les membres de ta famille, tes animaux), l'essentiel est ailleurs : ton chemin s'ouvrira tout seul devant toi à force de pratiquer, pratiquer et encore pratiquer !</p>
    <div class="encadre">
      <p class="titre">Conseil forme &amp; vibration</p>
      <p>Prends quelques minutes, une ou plusieurs fois dans ta semaine, pour refaire les exercices de la balle énergétique et remonter les énergies dans tes chakras. De cette façon, tu seras toujours protégée, en bonne forme et avec un taux vibratoire haut !</p>
    </div>
  </div>

  <div class="bloc">
    ${sectionHead("Partie 1", "Exercices pratiques", ic["hand-heart"])}
    <h3><span class="lettre">A.</span> La balle énergétique</h3>
    ${item(ic["sun"], "Le principe", "Dans tes mains, imagine une balle remplie d'une couleur claire : beige, rose, dorée…")}
    ${item(ic["hand-heart"], "Comment faire", "Appuie doucement dessus pour activer ton magnétisme. Reste bien concentrée sur ton exercice et prends quelques respirations profondes pour faciliter son arrivée et fluidifier le passage de l'énergie d'une main à l'autre.")}
    ${item(ic["repeat-2"], "Astuce", "À recommencer autant de fois que tu le souhaites ! Plus tu tentes d'activer ton magnétisme, plus tu le ressentiras à la longue. Amuse-toi !")}
    ${item(ic["sprout"], "Le meilleur entraînement", "La famille, les amis, tes plantes, un enfant, un animal, etc.")}
  </div>
  ${pied(2)}
</section>

<!-- 3. Chakras -->
<section class="page">
  <div class="bandeau"><img src="${logoNoir}" alt=""><span>Formation Magnétisme · Niveau 1</span></div>

  <div class="bloc">
    ${sectionHead("Partie 1", "Exercices pratiques", ic["hand-heart"])}
    <h3><span class="lettre">B.</span> Nettoyer et aligner ses chakras</h3>
    <p>Fini le temps où nos chers guérisseurs sacrifiaient toutes leurs énergies et leur magnétisme à soigner sans se protéger (bien sûr, si tu as une croyance, n'hésite pas à faire appel à lui, elle ou eux !). Nous pouvons commencer par nous nettoyer énergétiquement nous-mêmes pour rester en bonne forme et, surtout, avant un soin.</p>

    <div class="encadre">
      <p class="titre">La méthode</p>
      <p>Assise et relaxée après quelques respirations, tu sais maintenant où se trouvent tes 7 chakras principaux.</p>
      <ol class="etapes">
        <li>Avec deux doigts, tourne tout doucement dans le sens des aiguilles d'une montre en comptant 6 temps.</li>
        <li>Pars de la base, en dessous du sexe (le chakra racine, en bas de l'épine dorsale), et remonte ainsi de suite sur tous les chakras.</li>
        <li>Répète ensuite ces gestes dans l'autre sens, en repartant du chakra racine jusqu'au chakra coronal. Prends bien ton temps, sur 6 temps.</li>
      </ol>
    </div>

    ${item(chakras, "Résultat", "Tu te sentiras plus alignée, les idées plus claires et les émotions plus calmes.")}
    ${item(ic["leaf"], "Info utile", "N'hésite surtout pas à faire cet exercice en cas de forte émotion, de fatigue, ou d'un besoin d'ancrage lorsque l'on est « trop dans le mental ».")}
  </div>
  ${pied(3)}
</section>

<!-- 4. Ancrage et protection -->
<section class="page">
  <div class="bandeau"><img src="${logoNoir}" alt=""><span>Formation Magnétisme · Niveau 1</span></div>

  ${sectionHead("Partie 2", "Ancrage et protection", ic["tree-deciduous"])}
  <h3>L'ancrage</h3>
  <p>Assise, les pieds au sol, prends 3 grandes respirations. Nous allons appeler et remercier les esprits de la terre :</p>
  <blockquote>« Au nom de Je Suis qui Je Suis, je fais appel aux esprits de la terre. Chers esprits de la terre, je vous salue et vous remercie de me relier au cœur de la terre ma mère, maintenant. »</blockquote>
  <p>Respire ensuite 3 fois afin de bien sentir ton ancrage.</p>

  <h3>Pour te nettoyer après un soin</h3>
  ${item(ic["droplets"], "L'eau", "Lave tes mains sous l'eau fraîche ou froide pour couper ton magnétisme, en disant mentalement ou à haute voix : « Que tout reparte en belle lumière. »")}
  ${item(ic["waves"], "Le sel", "Si tu ne te sens pas en forme, prends une bonne douche avec du gros sel de mer mélangé dans ton gel douche et un gant de toilette pour te purifier. Très efficace, et tu gagneras un bon gommage !")}
  ${item(ic["trees"], "La nature", "Va dans un bois et pose tes mains sur un arbre (effet immédiat). N'oublie pas ton intention : demande à l'arbre de te purifier des énergies lourdes, puis respire profondément pendant quelques secondes à 1 minute.")}
  ${item(ic["leaf"], "L'intérieur", "Purifier ses pièces et ses vêtements est également très important ! Utilise de la sauge blanche, ou de la sauge blanche liquide que l'on peut ajouter dans la lessive (5 à 7 gouttes).")}
  ${pied(4)}
</section>

<!-- 5. Pierres + résumé -->
<section class="page">
  <div class="bandeau"><img src="${logoNoir}" alt=""><span>Formation Magnétisme · Niveau 1</span></div>

  ${sectionHead("Partie 3", "À savoir : les pierres de protection", ic["gem"])}
  <p>Beaucoup de guérisseurs portent une pierre pendant un soin. Le choix de la pierre dépend de tes croyances et de tes connaissances en lithothérapie.</p>
  ${item(ic["gem"], "Les plus courantes pour soi", "L'obsidienne ou la labradorite, à passer sur ses mains après un soin pour se nettoyer des énergies basses.")}
  ${item(ic["shield-check"], "Pour protéger un lieu", "Pour protéger une chambre d'enfant par exemple, l'œil du tigre ou l'œil du taureau sont très puissants.")}

  <div class="routine">
    <h2>En résumé, retiens bien ceci</h2>
    <p class="intro">La plus grande des protections sera d'être consciente de qui tu es (corps subtils) et de te trouver une routine pour :</p>
    <ol class="etapes">
      <li>Nettoyer tes chakras.</li>
      <li>Avant un soin : faire ton ancrage et jeter à la terre.</li>
      <li>Après un soin : nettoyer.</li>
    </ol>
    <p>Voilà, tu as toutes les clefs de mes années de recherche et de pratique pour que tu puisses magnétiser sereinement.</p>
    <p class="fin">Bonne pratique ! Et bien sûr, je reste à ton écoute si tu as des questions ou des hésitations.<br>Véronique</p>
  </div>

  <p class="avert">Le magnétisme est une approche complémentaire : il ne remplace ni un avis ni un traitement médical.</p>
  ${pied(5)}
</section>

</body></html>`;

mkdirSync(dirname(OUT), { recursive: true });
const tmp = join(here, ".support.html");
writeFileSync(tmp, html);
try {
  execFileSync(CHROME, [
    "--headless=new",
    "--disable-gpu",
    "--no-sandbox",
    "--no-pdf-header-footer",
    `--print-to-pdf=${OUT}`,
    pathToFileURL(tmp).href,
  ], { stdio: "ignore" });
} finally {
  unlinkSync(tmp);
}
console.log(`PDF généré : ${OUT}`);
