/* Erzeugt die Umlandseiten (weg-verwaltung-<stadt>.html) aus
   tools/daten-umland.cjs und tools/daten-umland-ortsprofile.cjs
   und traegt sie in sitemap.xml ein.

   Aufruf:  node tools/umlandseiten.cjs   (danach node tools/stadtteilseiten.cjs fuer analytics.js)
   Pruefung ohne Schreiben:  node tools/umlandseiten.cjs --pruefen */
"use strict";

const fs = require("fs");
const path = require("path");
const { render } = require("./stadtteil-template.cjs");

const ROOT = path.join(__dirname, "..");
const NUR_PRUEFEN = process.argv.includes("--pruefen");
const DATEN = require("./daten-umland.cjs");
const PROFILE = require("./daten-umland-ortsprofile.cjs");
const crlf = (s) => s.replace(/\r?\n/g, "\r\n");
const heute = new Date().toISOString().slice(0, 10);

const fehler = [];
let sitemap = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");

for (const d0 of DATEN) {
  const o = PROFILE.find((p) => p.slug === d0.slug);
  if (!o) { fehler.push(`${d0.slug}: kein Ortsprofil`); continue; }
  for (const f of ["wohnbestand", "schutz", "weg_themen", "faqNeu", "quellen", "stadtteile"]) {
    if (o[f] != null && !Array.isArray(o[f])) o[f] = [o[f]];
  }
  if (!o.faqNeu || o.faqNeu.length < 3) fehler.push(`${d0.slug}: weniger als 3 FAQ`);
  if (d0.metaDesc.length > 165) fehler.push(`${d0.slug}: metaDesc ${d0.metaDesc.length} Zeichen`);
  const d = { ...d0, orte: o, faq: [...o.faqNeu.slice(0, 3), d0.extraFaq] };

  const html = crlf(render(d));
  const m = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  try { JSON.parse(m[1]); } catch (e) { fehler.push(`${d.slug}: JSON-LD ungueltig – ${e.message}`); continue; }
  if (/\$\{|undefined/.test(html)) { fehler.push(`${d.slug}: offener Platzhalter`); continue; }
  if (/Frankfurt-(Offenbach|Bad|Oberursel|Eschborn|Neu-Isenburg|Maintal|Dreieich)/.test(html)) {
    fehler.push(`${d.slug}: falscher Ortsbezug „Frankfurt-…“`);
  }

  /* Nur schreiben und lastmod fortschreiben, wenn sich die Seite wirklich
     aendert. Sonst datiert jeder Lauf den gesamten Bestand um. */
  const ziel = path.join(ROOT, `${d.pfad}.html`);
  const alt = fs.existsSync(ziel) ? fs.readFileSync(ziel, "utf8") : null;
  const seiteGeaendert = alt !== html;
  if (!NUR_PRUEFEN && seiteGeaendert) fs.writeFileSync(ziel, html, "utf8");

  const loc = `https://klarekante-hausverwaltung.de/${d.pfad}`;
  if (sitemap.includes(`${loc}<`)) {
    if (seiteGeaendert) {
      sitemap = sitemap.replace(new RegExp(`(${loc}</loc>\\s*<lastmod>)[^<]*(</lastmod>)`), `$1${heute}$2`);
    }
  } else {
    sitemap = sitemap.replace(/\r?\n?<\/urlset>\s*$/, "\r\n" + [
      "  <url>", `    <loc>${loc}</loc>`, `    <lastmod>${heute}</lastmod>`,
      "    <changefreq>monthly</changefreq>", "    <priority>0.7</priority>", "  </url>",
    ].join("\r\n") + "\r\n</urlset>\r\n");
  }
  console.log(`${NUR_PRUEFEN ? "geprueft" : seiteGeaendert ? "geschrieben" : "unveraendert"}: ${d.pfad}.html (${Buffer.byteLength(html)} Bytes)`);
}

if (fehler.length) { console.error("FEHLER:\n - " + fehler.join("\n - ")); process.exit(1); }
if (!NUR_PRUEFEN) fs.writeFileSync(path.join(ROOT, "sitemap.xml"), sitemap, "utf8");
