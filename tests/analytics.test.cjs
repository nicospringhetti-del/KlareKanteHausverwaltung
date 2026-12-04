/* Produktionsadressen werden von Playwright aus diesem Arbeitsstand bedient.
   JEDE Mess-, Google- und Web3Forms-Anfrage wird lokal abgefangen; es verlaesst
   nichts den Rechner. Geprueft wird die eigene Messung ohne Fremdskript. */
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium, devices } = require('playwright');
const ROOT = path.resolve(__dirname, '..');
const ORIGIN = 'https://klarekante-hausverwaltung.de';
const MESSZIEL = 'https://eu.i.posthog.com/i/v0/e/';
const TESTTOKEN = 'phc_TESTTOKEN0000TESTTOKEN0000TESTTOKEN';
/* Unersetzter Platzhalter: wird im Test aktiv gesetzt, damit die Pruefung
   unabhaengig davon ist, was in der ausgelieferten Datei steht. */
const PLATZHALTER = 'phc_PLATZHALTER_BITTE_ERSETZEN';
/* Nur diese Merkmale darf ein Ereignis enthalten. Alles andere ist ein Fehler. */
const ERLAUBTE_MERKMALE = ['$current_url', '$process_person_profile', '$geoip_disable', '$lib', 'kampagne', 'formular'];
const pages = fs.readdirSync(ROOT).filter(f => f.endsWith('.html')).concat('support/index.html');
let browser;

before(async () => {
  browser = await chromium.launch({ headless: true, ...(process.env.TEST_BROWSER_CHANNEL ? { channel: process.env.TEST_BROWSER_CHANNEL } : {}) });
});
after(async () => { if (browser) await browser.close(); });

async function open(url = ORIGIN + '/', opts = {}) {
  const context = await browser.newContext(opts.mobile ? devices['Pixel 7'] : {});
  const state = { events: [], forms: [], google: [], fremd: [], errors: [], mode: 'success' };
  await context.addInitScript(token => { window.KK_ANALYTICS_TOKEN = token; },
    opts.ohneToken ? PLATZHALTER : TESTTOKEN);
  if (opts.ohneBeacon) await context.addInitScript(() => { navigator.sendBeacon = undefined; });
  await context.route('**/*', async route => {
    const req = route.request(), u = new URL(req.url());
    if (req.url() === MESSZIEL) {
      if (opts.messzielBlockiert) return route.abort();
      let rumpf = null;
      try { rumpf = JSON.parse(req.postData()); } catch (e) { rumpf = { unlesbar: req.postData() }; }
      state.events.push({ ...rumpf, requestHeaders: req.headers() });
      return route.fulfill({ status: 200, contentType: 'application/json', body: '{"status":"Ok"}' });
    }
    if (u.hostname === 'api.web3forms.com') {
      state.forms.push(JSON.parse(req.postData()));
      if (state.formGate) await state.formGate;
      if (state.mode === 'network') return route.abort();
      return route.fulfill({ status: state.mode === 'http' ? 500 : 200, contentType: 'application/json',
        body: state.mode === 'json' ? '{' : JSON.stringify({ success: state.mode === 'string' ? 'true' : state.mode !== 'failure' }) });
    }
    if (/google|doubleclick|gstatic/.test(u.hostname)) {
      state.google.push(req.url());
      return route.fulfill({ contentType: 'text/javascript', body: '' });
    }
    if (['klarekante-hausverwaltung.de', 'www.klarekante-hausverwaltung.de', 'localhost', '127.0.0.1',
      'preview.example.com', 'staging.klarekante-hausverwaltung.de', 'portal.klarekante-hausverwaltung.de',
      'nicospringhetti-del.github.io', 'klarekante-hausverwaltung.de.evil.example'].includes(u.hostname)) {
      let file = path.join(ROOT, decodeURIComponent(u.pathname));
      if (u.pathname.endsWith('/')) file = path.join(file, 'index.html');
      if (!fs.existsSync(file) && fs.existsSync(file + '.html')) file += '.html';
      if (!file.startsWith(ROOT + path.sep) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) file = path.join(ROOT, '404.html');
      const ext = path.extname(file);
      return route.fulfill({ contentType: ({ '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml' })[ext] || 'application/octet-stream', body: fs.readFileSync(file) });
    }
    /* Alles Uebrige waere ein unerwuenschter Fremdaufruf. */
    state.fremd.push(req.url());
    return route.abort();
  });
  const page = await context.newPage();
  page.on('pageerror', e => state.errors.push(e.message));
  await page.goto(url, { waitUntil: 'load',
    referer: 'https://www.google.com/search?q=PRIVATE_EMAIL%40example.com#PRIVATE' });
  state.page = page; state.close = () => context.close();
  state.count = name => state.events.filter(e => e.event === name).length;
  state.wait = async (name, count = 1) => { await waitFor(() => state.count(name) >= count); };
  return state;
}
async function waitFor(predicate) {
  const until = Date.now() + 5000;
  while (!predicate()) { if (Date.now() > until) throw new Error('Zeitueberschreitung beim Warten auf ein Ereignis'); await new Promise(r => setTimeout(r, 10)); }
}
async function fill(state, kind) {
  const p = state.page;
  if (kind === 'kontakt') {
    await p.locator('#leistungsart').selectOption('WEG-Verwaltung');
    await p.locator('#name').fill('PRIVATE_NAME');
    await p.locator('#email').fill('PRIVATE_EMAIL@example.com');
    await p.locator('#plz').fill('PRIVATE_ADDRESS');
    await p.locator('#einheiten').selectOption({ index: 1 });
  } else {
    await p.locator('#rr-name').fill('PRIVATE_NAME');
    await p.locator('#rr-telefon').fill('069123456789');
  }
}
function privateSafe(state) {
  assert.ok(!JSON.stringify(state.events).includes('PRIVATE'), 'Keine Adress-, Referrer- oder Formularinhalte in der Messung');
  assert.ok(!JSON.stringify(state.events).includes('069123456789'), 'Keine uebermittelte Telefonnummer in der Messung');
  const kennungen = new Set();
  for (const event of state.events) {
    assert.equal(event.api_key, TESTTOKEN);
    assert.ok(typeof event.distinct_id === 'string' && event.distinct_id.length >= 10, 'Kennung vorhanden');
    kennungen.add(event.distinct_id);
    const p = event.properties || {};
    assert.equal(p.$process_person_profile, false, 'Kein Personenprofil');
    assert.equal(p.$geoip_disable, true, 'Keine Standortermittlung');
    assert.equal(new URL(p.$current_url).hostname, 'klarekante-hausverwaltung.de');
    assert.equal(new URL(p.$current_url).search, '', 'Keine freien Parameter in der Adresse');
    assert.ok(!p.$current_url.includes('#'));
    for (const key of Object.keys(p)) {
      assert.ok(ERLAUBTE_MERKMALE.includes(key), 'Unerwartetes Merkmal: ' + key);
    }
  }
  assert.ok(kennungen.size <= 1, 'Je geladenem Dokument nur eine Kennung');
}

test('Jedes HTML-Dokument: eine Einbindung im Head, ein Seitenaufruf, kein Fremdskript, kein Google vor Einwilligung', async () => {
  for (const file of pages) {
    const html = fs.readFileSync(path.join(ROOT, file), 'utf8');
    assert.equal((html.match(/src="\/analytics\.js"/g) || []).length, 1, file);
    assert.ok(html.indexOf('src="/analytics.js"') < html.indexOf('</head>'));
    const s = await open(ORIGIN + '/' + file + '?email=PRIVATE_EMAIL&ref=PRIVATE_SOURCE&utm_source=PRIVATE_SOURCE#PRIVATE');
    try {
      await s.wait('$pageview');
      assert.equal(s.count('$pageview'), 1, file);
      assert.deepEqual(s.fremd, [], 'Kein Fremdaufruf ausser dem Messziel: ' + file);
      assert.equal(s.google.length, 0);
      assert.deepEqual(s.errors, []);
      assert.equal(await s.page.evaluate(() => localStorage.length), 0);
      assert.equal(await s.page.evaluate(() => sessionStorage.length), 0);
      assert.equal((await s.page.context().cookies()).length, 0);
      privateSafe(s);
    } finally { await s.close(); }
  }
});

test('Ausgelieferte Datei: EU-Endpunkt und echter Projekt-Token', () => {
  const quelle = fs.readFileSync(path.join(ROOT, 'analytics.js'), 'utf8');
  assert.ok(quelle.includes('var ZIEL = "' + MESSZIEL + '";'),
    'Messziel muss die EU-Adresse sein, nicht die US-Adresse');
  assert.ok(!/(us\.i\.posthog|app\.posthog|us\.posthog)/.test(quelle),
    'Keine US-Adresse im Quelltext');
  const treffer = quelle.match(/var TOKEN = window\.KK_ANALYTICS_TOKEN \|\| "(phc_[A-Za-z0-9_-]{10,})";/);
  assert.ok(treffer, 'Projekt-Token fehlt oder hat ein unerwartetes Format');
  assert.ok(treffer[1].indexOf('PLATZHALTER') === -1,
    'Platzhalter darf nicht live gehen – echten Projekt-Token eintragen');
});

test('Ohne echten Token wird nichts gesendet', async () => {
  const s = await open(ORIGIN + '/', { ohneToken: true });
  try {
    await new Promise(r => setTimeout(r, 400));
    assert.equal(s.events.length, 0, 'Platzhalter-Token darf nicht senden');
    assert.deepEqual(s.fremd, []);
    assert.equal(await s.page.evaluate(() => typeof window.kkAnalytics), 'function', 'Schnittstelle bleibt vorhanden');
  } finally { await s.close(); }
});

test('Lokale, Vorschau-, Staging-, Portal- und unbekannte Adressen sowie fremde Ports messen nicht', async () => {
  for (const url of ['http://localhost/', 'http://127.0.0.1/', 'https://preview.example.com/',
    'https://staging.klarekante-hausverwaltung.de/', 'https://portal.klarekante-hausverwaltung.de/',
    'https://nicospringhetti-del.github.io/', 'https://klarekante-hausverwaltung.de.evil.example/',
    ORIGIN + ':8443/', ORIGIN + '/portal', ORIGIN + '/PRIVATE_NAME', 'http://klarekante-hausverwaltung.de/']) {
    const s = await open(url);
    try { assert.equal(s.events.length, 0, url); assert.deepEqual(s.fremd, [], url); }
    finally { await s.close(); }
  }
});

test('www zaehlt mit; QR-Kennungen werden zu festen Kampagnenwerten, unbekannte verschwinden', async () => {
  for (const [key, label] of [['b', 'briefkasten'], ['f', 'friseur-geschaefte'], ['p', 'persoenlich'], ['m', 'multiplikator'], ['PRIVATE', null]]) {
    const s = await open('https://www.klarekante-hausverwaltung.de/rueckruf?k=' + key + '&utm_campaign=PRIVATE');
    try {
      await s.wait('$pageview');
      const p = s.events.find(e => e.event === '$pageview').properties;
      assert.equal(p.kampagne || null, label);
      assert.equal(p.$current_url, ORIGIN + '/rueckruf');
      privateSafe(s);
    } finally { await s.close(); }
  }
});

test('Navigation zaehlt einmal je Pfad; Anker und freie Parameter zaehlen nicht erneut', async () => {
  const s = await open();
  try {
    await s.wait('$pageview');
    await s.page.evaluate(() => { history.pushState({}, '', '/weg-verwaltung-frankfurt?email=PRIVATE'); });
    await s.wait('$pageview', 2);
    await s.page.evaluate(() => { history.pushState({}, '', '#PRIVATE'); });
    assert.equal(s.count('$pageview'), 2);
    await s.page.evaluate(() => { history.replaceState({}, '', '/mietverwaltung-frankfurt?utm_source=PRIVATE'); });
    await s.wait('$pageview', 3);
    await s.page.evaluate(() => history.back());
    await s.wait('$pageview', 4);
    assert.equal(s.count('$pageview'), 4);
    assert.deepEqual(s.events.filter(e => e.event === '$pageview').map(e => new URL(e.properties.$current_url).pathname),
      ['/', '/weg-verwaltung-frankfurt', '/mietverwaltung-frankfurt', '/weg-verwaltung-frankfurt']);
    privateSafe(s);
  } finally { await s.close(); }
});

for (const kind of ['kontakt', 'rueckruf']) {
  const formId = kind === 'kontakt' ? 'kontaktformular' : 'rueckrufformular';
  const event = kind === 'kontakt' ? 'Anfrage_Gesendet' : 'Rueckruf_Gesendet';
  const url = ORIGIN + (kind === 'kontakt' ? '/' : '/rueckruf?k=b');
  test(`${kind}: erste echte Eingabe einmal, bestaetigter Erfolg einmal, Doppelabsenden ignoriert`, async () => {
    const s = await open(url, { mobile: true });
    try {
      await s.wait('$pageview');
      await s.page.locator('#consent-decline').click();
      await s.page.locator('#' + formId + ' button[type=submit]').click();
      assert.equal(s.forms.length, 0);
      assert.equal(s.count('Formular_Begonnen'), 0);
      await s.page.evaluate(id => { const f = document.querySelector('#' + id + ' input:not([type=hidden])'); f.dispatchEvent(new Event('input', { bubbles: true })); }, formId);
      assert.equal(s.count('Formular_Begonnen'), 0, 'Nachgeahmte Eingaben zaehlen nicht');
      await fill(s, kind);
      await s.wait('Formular_Begonnen');
      s.formGate = new Promise(resolve => { s.releaseForm = resolve; });
      await s.page.evaluate(id => { const form = document.getElementById(id); form.requestSubmit(); form.requestSubmit(); }, formId);
      await waitFor(() => s.forms.length === 1);
      assert.equal(s.count(event), 0, 'Kein Erfolg vor der Antwort des Formulardienstes');
      s.releaseForm();
      await s.wait(event);
      assert.equal(s.count(event), 1);
      assert.equal(s.count('Formular_Begonnen'), 1);
      assert.equal(s.events.find(e => e.event === 'Formular_Begonnen').properties.formular, kind);
      assert.equal(s.google.length, 0);
      if (kind === 'rueckruf') {
        assert.equal(s.forms[0].kanal, 'Visitenkarte Briefkasten');
        assert.ok(s.forms[0].subject.includes('Visitenkarte Briefkasten'));
        assert.ok((await s.page.locator('.brand').getAttribute('href')).includes('k=b'));
        assert.equal(s.events.find(e => e.event === event).properties.kampagne, 'briefkasten');
      }
      privateSafe(s); assert.deepEqual(s.errors, []);
    } finally { await s.close(); }
  });

  test(`${kind}: abgelehnte, fehlerhafte und unvollstaendige Antworten melden keinen Erfolg; Wiederholung geht`, async () => {
    const s = await open(url);
    try {
      await s.wait('$pageview'); await s.page.locator('#consent-decline').click(); await fill(s, kind);
      for (const mode of ['failure', 'http', 'network', 'json', 'string']) {
        s.mode = mode;
        await s.page.locator('#' + formId + ' button[type=submit]').click();
        await s.page.locator(kind === 'kontakt' ? '#form-note.err' : '#rr-note.err').waitFor();
        assert.equal(s.count(event), 0, mode);
      }
      assert.equal(s.forms.length, 5);
      s.mode = 'success';
      await s.page.locator('#' + formId + ' button[type=submit]').click(); await s.wait(event);
      assert.equal(s.count(event), 1); assert.equal(s.count('Formular_Begonnen'), 1);
      privateSafe(s);
    } finally { await s.close(); }
  });
}

test('Kontaktlinks behalten Google C3/C4 nach Einwilligung; die eigene Messung laeuft unabhaengig davon', async () => {
  const s = await open();
  try {
    await s.wait('$pageview'); await s.page.locator('#consent-accept').click();
    // Verhindert die Protokollauswahl des Systems, laesst DOM-, Google- und Messhandler unberuehrt.
    await s.page.evaluate(() => document.addEventListener('click', e => {
      if (e.target.closest('a[href^="tel:"],a[href^="mailto:"]')) e.preventDefault();
    }, true));
    await s.page.locator('a[href^="tel:"]').first().click();
    await s.wait('Telefon_Klick');
    await s.page.locator('a[href^="mailto:"]').first().click();
    await s.wait('Email_Klick');
    assert.equal(s.count('Telefon_Klick'), 1); assert.equal(s.count('Email_Klick'), 1);
    await fill(s, 'kontakt'); await s.page.locator('#kontaktformular button[type=submit]').click(); await s.wait('Anfrage_Gesendet');
    const conversions = await s.page.evaluate(() => dataLayer.filter(x => x[0] === 'event' && x[1] === 'conversion').map(x => x[2].send_to));
    assert.deepEqual(conversions.sort(), ['AW-18440139228/L2H3CIXQ8IodENzj-NhE', 'AW-18440139228/PcSQCIjQ8IodENzj-NhE', 'AW-18440139228/EWX_CP_P8IodENzj-NhE'].sort());
    assert.equal(s.google.length, 1); privateSafe(s);
  } finally { await s.close(); }
});

test('Ohne sendBeacon uebernimmt fetch; beides sendet genau einmal', async () => {
  const s = await open(ORIGIN + '/rueckruf?k=b', { ohneBeacon: true });
  try {
    await s.wait('$pageview');
    await s.page.locator('#consent-decline').click();
    await fill(s, 'rueckruf');
    await s.wait('Formular_Begonnen');
    await s.page.locator('#rueckrufformular button[type=submit]').click();
    await s.wait('Rueckruf_Gesendet');
    assert.equal(s.count('$pageview'), 1);
    assert.equal(s.count('Rueckruf_Gesendet'), 1);
    privateSafe(s);
  } finally { await s.close(); }
});

test('Blockiertes, fehlendes oder fehlerhaftes Analytics bricht kein Formular', async () => {
  for (const kind of ['kontakt', 'rueckruf']) for (const mode of ['blockiert', 'fehlt', 'wirft']) {
    const s = await open(ORIGIN + (kind === 'kontakt' ? '/' : '/rueckruf?k=b'), { messzielBlockiert: true });
    try {
      await s.page.locator('#consent-decline').click(); await fill(s, kind);
      if (mode !== 'blockiert') await s.page.evaluate(mode => { window.kkAnalytics = mode === 'fehlt' ? undefined : () => { throw new Error('Messung gestoert'); }; }, mode);
      await s.page.locator('#' + (kind === 'kontakt' ? 'kontaktformular' : 'rueckrufformular') + ' button[type=submit]').click();
      await s.page.locator(kind === 'kontakt' ? '#form-note.ok' : '#rr-note.ok').waitFor();
      assert.equal(s.forms.length, 1); assert.equal(s.events.length, 0); assert.deepEqual(s.errors, []);
    } finally { await s.close(); }
  }
});
