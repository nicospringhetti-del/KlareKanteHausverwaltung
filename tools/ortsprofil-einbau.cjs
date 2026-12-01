/* Baut Brotkrumenpfad und Ortsprofil in die acht handgeschriebenen
   Stadtteilseiten ein (die erzeugten Seiten bekommen beides ueber die Vorlage).

   Aufruf:  node tools/ortsprofil-einbau.cjs
   Pruefung ohne Schreiben:  node tools/ortsprofil-einbau.cjs --pruefen

   Wiederholbar: Der eingefuegte Text steht zwischen Markern und wird bei
   jedem Lauf ersetzt, nicht doppelt eingefuegt. */
"use strict";

const fs = require("fs");
const path = require("path");
const { breadcrumbHtml, ortsprofilHtml } = require("./stadtteil-template.cjs");

const ROOT = path.join(__dirname, "..");
const NUR_PRUEFEN = process.argv.includes("--pruefen");
const PROFILE = require("./daten-ortsprofile.cjs");

const SEITEN = {
  bornheim: "Bornheim", nordend: "Nordend", ostend: "Ostend", sachsenhausen: "Sachsenhausen",
  westend: "Westend", bockenheim: "Bockenheim", innenstadt: "Innenstadt", oberrad: "Oberrad",
};

const crlf = (s) => s.replace(/\r?\n/g, "\r\n");
const B_START = "<!-- BROTKRUMEN:START -->", B_ENDE = "<!-- BROTKRUMEN:ENDE -->";
const O_START = "<!-- ORTSPROFIL:START -->", O_ENDE = "<!-- ORTSPROFIL:ENDE -->";
const ohneBlock = (t, a, e) => t.replace(new RegExp(`\\r?\\n?[ ]*${a}[\\s\\S]*?${e}`, "g"), "");

const heute = new Date().toISOString().slice(0, 10);
let sitemap = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
const fehler = [];

for (const [slug, ort] of Object.entries(SEITEN)) {
  const o = PROFILE.find((p) => p.slug === slug);
  if (!o) { fehler.push(`${slug}: kein Ortsprofil`); continue; }
  const datei = path.join(ROOT, `weg-verwaltung-frankfurt-${slug}.html`);
  let t = fs.readFileSync(datei, "utf8");
  t = ohneBlock(ohneBlock(t, B_START, B_ENDE), O_START, O_ENDE);

  const mainTag = '<main id="main" tabindex="-1">';
  const iMain = t.indexOf(mainTag);
  if (iMain < 0) { fehler.push(`${slug}: <main> nicht gefunden`); continue; }
  const bc = `\n    ${B_START}\n${breadcrumbHtml(ort)}\n    ${B_ENDE}`;
  t = t.slice(0, iMain + mainTag.length) + crlf(bc) + t.slice(iMain + mainTag.length);

  const iHero = t.indexOf('<section class="hero"');
  const iEnde = iHero < 0 ? -1 : t.indexOf("</section>", iHero);
  if (iEnde < 0) { fehler.push(`${slug}: Hero-Abschnitt nicht gefunden`); continue; }
  const op = `\n    ${O_START}${ortsprofilHtml(ort, o)}    ${O_ENDE}`;
  const pos = iEnde + "</section>".length;
  t = t.slice(0, pos) + crlf(op) + t.slice(pos);

  if (/\$\{|undefined/.test(t)) { fehler.push(`${slug}: offener Platzhalter`); continue; }
  if (!NUR_PRUEFEN) fs.writeFileSync(datei, t, "utf8");
  sitemap = sitemap.replace(
    new RegExp(`(/weg-verwaltung-frankfurt-${slug}</loc>\\s*<lastmod>)[^<]*(</lastmod>)`), `$1${heute}$2`);
  console.log(`${NUR_PRUEFEN ? "geprueft" : "eingebaut"}: ${slug}`);
}

if (!NUR_PRUEFEN) fs.writeFileSync(path.join(ROOT, "sitemap.xml"), sitemap, "utf8");
if (fehler.length) { console.error("FEHLER:\n - " + fehler.join("\n - ")); process.exit(1); }
