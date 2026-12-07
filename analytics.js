/* Reichweitenmessung der oeffentlichen Website. Ziel: PostHog Cloud EU, Region Frankfurt.
   Konfiguration zentral, Einbindung einmal pro statischem HTML-Dokument im Head.

   Bewusst OHNE das PostHog-Skript (rund 410 KB). Gesendet wird direkt an die oeffentliche
   Schnittstelle, mit einem selbst zusammengestellten Rumpf. Vorteile: nichts wird aus dem
   Endgeraet gelesen, die Seite bleibt schnell, und es kann nur das uebertragen werden,
   was unten ausdruecklich aufgebaut wird.

   Erfasst: bekannte oeffentliche Pfade, feste Ereignisnamen, die vier festen
   Kampagnenwerte gedruckter QR-Codes.
   Nicht erfasst: Referrer, Geraet, Browser, Bildschirm, Sprache, Zeitzone, Lesetiefe,
   Verweildauer, Cookies, Local Storage, wiedererkennbare Besucher- oder Sitzungskennungen.
   Grund: Pfad, Ereignis und Kampagnenkennung stehen in der vom Besucher selbst
   aufgerufenen Adresse. Alles andere muesste aus dem Endgeraet gelesen werden und waere
   nach strenger Auslegung von Paragraf 25 TDDDG einwilligungsnah. */
(function () {
  "use strict";
  if (window.kkAnalytics) return;

  /* Oeffentlicher Projekt-Token aus dem PostHog-Konto; steht ohnehin im Quelltext.
     Projekt 382957 "klarekante-hausverwaltung.de", Organisation Klare Kante
     Hausverwaltung GmbH, Region EU (Frankfurt am Main), eingetragen am 04.12.2026. */
  var TOKEN = window.KK_ANALYTICS_TOKEN || "phc_sWxxQRPQQiNTXuxTcKQHNPNjVXeVnEdduBS493KQYBef";
  var ZIEL = "https://eu.i.posthog.com/i/v0/e/";

  var DOMAIN = "klarekante-hausverwaltung.de";
  var PAGES = ["/", "/404", "/datenschutz", "/impressum", "/support/", "/rueckruf",
    "/hausverwaltung-wechseln", "/mietverwaltung-frankfurt", "/verwaltungsbeirat-weg",
    "/weg-jahresabrechnung", "/weg-verwaltung-kosten", "/weg-verwaltung-frankfurt",
    "/hausverwaltung-nachfolge", "/ratgeber/", "/ratgeber/hausverwaltung-reagiert-nicht",
    "/ratgeber/weg-verwalter-abberufen", "/weg-verwaltung-offenbach",
    "/weg-verwaltung-bad-vilbel", "/weg-verwaltung-bad-homburg", "/weg-verwaltung-oberursel",
    "/weg-verwaltung-eschborn", "/weg-verwaltung-neu-isenburg", "/weg-verwaltung-maintal",
    "/weg-verwaltung-dreieich", "/weg-verwaltung-wiesbaden",
    "/weg-verwaltung-frankfurt-bornheim", "/weg-verwaltung-frankfurt-nordend",
    "/weg-verwaltung-frankfurt-ostend", "/weg-verwaltung-frankfurt-sachsenhausen",
    "/weg-verwaltung-frankfurt-westend", "/weg-verwaltung-frankfurt-bockenheim",
    "/weg-verwaltung-frankfurt-innenstadt", "/weg-verwaltung-frankfurt-oberrad",
    "/weg-verwaltung-frankfurt-altstadt", "/weg-verwaltung-frankfurt-bahnhofsviertel",
    "/weg-verwaltung-frankfurt-gutleutviertel", "/weg-verwaltung-frankfurt-gallus",
    "/weg-verwaltung-frankfurt-niederrad", "/weg-verwaltung-frankfurt-hoechst",
    "/weg-verwaltung-frankfurt-nied", "/weg-verwaltung-frankfurt-sindlingen",
    "/weg-verwaltung-frankfurt-zeilsheim", "/weg-verwaltung-frankfurt-unterliederbach",
    "/weg-verwaltung-frankfurt-sossenheim", "/weg-verwaltung-frankfurt-schwanheim",
    "/weg-verwaltung-frankfurt-griesheim", "/weg-verwaltung-frankfurt-roedelheim",
    "/weg-verwaltung-frankfurt-hausen", "/weg-verwaltung-frankfurt-praunheim",
    "/weg-verwaltung-frankfurt-heddernheim", "/weg-verwaltung-frankfurt-niederursel",
    "/weg-verwaltung-frankfurt-ginnheim", "/weg-verwaltung-frankfurt-dornbusch",
    "/weg-verwaltung-frankfurt-eschersheim", "/weg-verwaltung-frankfurt-eckenheim",
    "/weg-verwaltung-frankfurt-preungesheim", "/weg-verwaltung-frankfurt-bonames",
    "/weg-verwaltung-frankfurt-berkersheim", "/weg-verwaltung-frankfurt-frankfurter-berg",
    "/weg-verwaltung-frankfurt-riederwald", "/weg-verwaltung-frankfurt-seckbach",
    "/weg-verwaltung-frankfurt-fechenheim", "/weg-verwaltung-frankfurt-riedberg",
    "/weg-verwaltung-frankfurt-kalbach", "/weg-verwaltung-frankfurt-nieder-eschbach",
    "/weg-verwaltung-frankfurt-harheim", "/weg-verwaltung-frankfurt-nieder-erlenbach",
    "/weg-verwaltung-frankfurt-bergen-enkheim"];
  var CHANNELS = { f: "friseur-geschaefte", b: "briefkasten", p: "persoenlich", m: "multiplikator" };
  var EVENTS = ["Telefon_Klick", "Email_Klick", "Formular_Begonnen", "Anfrage_Gesendet", "Rueckruf_Gesendet"];

  function sauberesZiel(value) {
    try {
      var url = new URL(value);
      if (url.protocol !== "https:" || url.port ||
          (url.hostname !== DOMAIN && url.hostname !== "www." + DOMAIN)) return null;
      var path = url.pathname.replace(/\/index\.html$/, "/").replace(/\.html$/, "");
      if (path !== "/" && path !== "/support/") path = path.replace(/\/$/, "");
      if (path === "/support") path = "/support/";
      if (PAGES.indexOf(path) === -1) return null;
      return "https://" + DOMAIN + path;
    } catch (e) { return null; }
  }

  function kampagne(value) {
    try {
      var key = (new URL(value).searchParams.get("k") || "").toLowerCase();
      return Object.prototype.hasOwnProperty.call(CHANNELS, key) ? CHANNELS[key] : null;
    } catch (e) { return null; }
  }

  /* Eine Zufallskennung je geladenem Dokument, nur im Arbeitsspeicher. Die Schnittstelle
     verlangt ein Feld "distinct_id"; ein fester Wert ist laut Anbieter unerwuenscht.
     Die Kennung wird nirgends gespeichert und ueberlebt den Seitenwechsel nicht, es
     entsteht also keine Wiedererkennung ueber Seiten oder Besuche hinweg. */
  function kennung() {
    try {
      if (window.crypto && typeof window.crypto.randomUUID === "function") return window.crypto.randomUUID();
      if (window.crypto && window.crypto.getRandomValues) {
        var puffer = new Uint8Array(16);
        window.crypto.getRandomValues(puffer);
        return Array.prototype.map.call(puffer, function (b) {
          return ("0" + b.toString(16)).slice(-2);
        }).join("");
      }
    } catch (e) { /* weiter mit Rueckfallwert */ }
    return "zz" + String(Math.random()).slice(2, 14) + String(Math.random()).slice(2, 8);
  }
  var KENNUNG = kennung();

  function senden(name) {
    var ziel = sauberesZiel(window.location.href);
    if (!ziel) return;
    var merkmale = {
      $current_url: ziel,
      /* Kein Personenprofil, keine Standortermittlung aus der IP-Adresse. */
      $process_person_profile: false,
      $geoip_disable: true,
      $lib: "klare-kante-eigen"
    };
    var label = kampagne(window.location.href);
    if (label) merkmale.kampagne = label;
    if (arguments.length > 1 && (arguments[1] === "kontakt" || arguments[1] === "rueckruf")) {
      merkmale.formular = arguments[1];
    }
    var rumpf;
    try {
      rumpf = JSON.stringify({
        api_key: TOKEN,
        event: name,
        distinct_id: KENNUNG,
        properties: merkmale,
        timestamp: new Date().toISOString()
      });
    } catch (e) { return; }
    try {
      if (navigator.sendBeacon && navigator.sendBeacon(ZIEL, new Blob([rumpf], { type: "text/plain" }))) return;
    } catch (e) { /* weiter mit fetch */ }
    try {
      fetch(ZIEL, { method: "POST", headers: { "Content-Type": "text/plain" }, body: rumpf,
        keepalive: true, mode: "cors", credentials: "omit", referrerPolicy: "no-referrer" })
        .catch(function () {});
    } catch (e) { /* Messung darf nichts unterbrechen. */ }
  }

  /* Oeffentliche Schnittstelle fuer script.js. Sie existiert immer, damit Kontaktlinks und
     Formulare auch dann funktionieren, wenn gar nicht gemessen wird. */
  var aktiv = false;
  window.kkAnalytics = function (name, kind) {
    if (!aktiv || EVENTS.indexOf(name) === -1) return;
    try { senden(name, kind); } catch (e) { /* niemals weiterwerfen */ }
  };

  aktiv = !!sauberesZiel(window.location.href) &&
    /^phc_[A-Za-z0-9_-]{10,}$/.test(TOKEN) && TOKEN.indexOf("PLATZHALTER") === -1;
  if (!aktiv) return;

  document.addEventListener("click", function (event) {
    var link = event.target.closest && event.target.closest("a[href]");
    if (!link) return;
    var href = link.getAttribute("href");
    if (/^tel:/i.test(href)) window.kkAnalytics("Telefon_Klick");
    if (/^mailto:/i.test(href)) window.kkAnalytics("Email_Klick");
  });

  var begonnen = [];
  function formularBegonnen(event) {
    var field = event.target;
    var form = field.form;
    if (!event.isTrusted || !form || field.disabled || field.readOnly ||
        !/^(INPUT|TEXTAREA|SELECT)$/.test(field.tagName) ||
        /^(hidden|submit|button|reset)$/.test(field.type) || field.name === "botcheck" ||
        !String(field.value || "").trim() || begonnen.indexOf(form) !== -1) return;
    var kind = form.id === "kontaktformular" ? "kontakt" : form.id === "rueckrufformular" ? "rueckruf" : null;
    if (!kind) return;
    begonnen.push(form);
    window.kkAnalytics("Formular_Begonnen", kind);
  }
  document.addEventListener("input", formularBegonnen);
  document.addEventListener("change", formularBegonnen);

  /* Eine gemeinsame Zaehlung fuer Laden, push/pop/replaceState und Rueckkehr aus dem
     Browser-Zwischenspeicher. Anker- und Parameteraenderungen zaehlen nicht neu. */
  var letzterPfad;
  function seitenaufruf(erzwingen) {
    var ziel = sauberesZiel(window.location.href);
    var pfad = ziel ? new URL(ziel).pathname : null;
    if (pfad && (erzwingen || pfad !== letzterPfad)) senden("$pageview");
    letzterPfad = pfad;
  }
  ["pushState", "replaceState"].forEach(function (method) {
    var original = window.history[method];
    window.history[method] = function () {
      var result = original.apply(this, arguments);
      seitenaufruf(false);
      return result;
    };
  });
  window.addEventListener("popstate", function () { seitenaufruf(false); });
  window.addEventListener("pageshow", function (event) { if (event.persisted) seitenaufruf(true); });
  seitenaufruf(false);
})();
