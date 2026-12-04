# Reichweitenmessung der öffentlichen Website

Stand: 04.12.2026. Löst `docs/plausible.md` ab (Plausible-Konto am 03.12.2026 abgelaufen,
keine Zählung mehr ab 04.12.2026, Löschung der dortigen Daten am 19.01.2027).

## Warum diese Lösung

Nico hat am 04.12.2026 festgelegt: keine Kosten für Analytics. Die Prüfung der kostenlosen
Anbieter ergab, dass keiner alle harten Anforderungen erfüllt (Belege in
`C:\KK\Arbeitsumgebung\04_Vertrieb_Marketing\31_PLAUSIBLE_ANALYTICS_STATUS_2026-10-22.md`).
Gewählt wurde **PostHog Cloud EU** (Auswertung in Frankfurt, kostenloser Tarif bis 1 Mio.
Ereignisse/Monat, Auftragsverarbeitungsvertrag auch im kostenlosen Tarif, keine Kreditkarte
nötig). Ausschlaggebend war der AVV: Jeder Dienst erhält beim Empfang zwangsläufig die
IP-Adresse der Besucher, verarbeitet also personenbezogene Daten im Auftrag.

**Ohne das Anbieterskript.** Die offizielle Bibliothek `posthog-js` ist rund 410 KB groß und
liest von sich aus Referrer, Gerät, Bildschirm, Sprache, Zeitzone, Lesetiefe und Verweildauer
aus dem Endgerät. Beides ist hier unerwünscht. Stattdessen sendet `analytics.js` (rund 9 KB,
davon der größte Teil Seitenliste und Kommentar) die Ereignisse selbst an die öffentliche
Schnittstelle `https://eu.i.posthog.com/i/v0/e/`. Dass ein Browser dort direkt senden darf,
wurde am 04.12.2026 empirisch geprüft: `application/json` und `text/plain` je HTTP 200
`{"status":"Ok"}`, `navigator.sendBeacon` liefert `true`.

## Was gemessen wird

| Ereignisname | Auslöser |
| --- | --- |
| `$pageview` | Laden einer bekannten öffentlichen Seite, echter Pfadwechsel über `pushState`/`replaceState`/`popstate`, Rückkehr aus dem Browser-Zwischenspeicher |
| `Telefon_Klick` | Klick auf einen `tel:`-Link; kein Nachweis eines Gesprächs |
| `Email_Klick` | Klick auf einen `mailto:`-Link; kein Nachweis einer gesendeten E-Mail |
| `Formular_Begonnen` | Erste echte, nicht leere Eingabe je Formular und Dokument; Merkmal `formular` = `kontakt` oder `rueckruf` |
| `Anfrage_Gesendet` | Kontaktformular: HTTP-Erfolg **und** JSON `success === true` von Web3Forms |
| `Rueckruf_Gesendet` | Rückrufformular, gleiche Bedingung |

Mitgesendete Merkmale, und nur diese: `$current_url` (feste Adresse aus der Seitenliste),
`$process_person_profile: false`, `$geoip_disable: true`, `$lib`, bei QR-Codes `kampagne`
(`briefkasten`, `friseur-geschaefte`, `persoenlich`, `multiplikator`), bei Formularbeginn
`formular`.

## Was bewusst nicht gemessen wird

Referrer, Gerät, Browser, Bildschirm, Sprache, Zeitzone, Lesetiefe, Verweildauer, Cookies,
Local Storage, wiedererkennbare Besucher- oder Sitzungskennungen.

Grund: Pfad, Ereignis und Kampagnenkennung stehen in der vom Besucher selbst aufgerufenen
Adresse. Alles andere müsste aus dem Endgerät gelesen werden und wäre nach strenger Auslegung
von § 25 TDDDG (EDSA, DSK) einwilligungsnah; Art. 6 Abs. 1 lit. f DSGVO ersetzt eine
erforderliche Einwilligung nicht. Dieser Befund stammt aus der Codex-Zweitmeinung vom
04.12.2026 und gilt rückblickend auch für die alte Plausible-Einbindung.

**Folge für die Auswertung:** Es gibt Aufrufe, keine Besucherzahlen und keine Sitzungen. Die
Schnittstelle verlangt ein Feld `distinct_id`; dort steht eine Zufallskennung je geladenem
Dokument, die nur im Arbeitsspeicher existiert. In PostHog erscheint deshalb jeder Aufruf als
eigene „Person" – die Personen- und Sitzungsberichte von PostHog sind hier ohne Aussagekraft,
die Ereigniszählung je Seite dagegen korrekt. Herkunft der Besucher: über die Google Search
Console (Suchbegriffe, Klicks je Seite) und Google Ads, nicht über diese Messung.

## Konto und Projekt (Stand 04.12.2026)

- Organisation **Klare Kante Hausverwaltung GmbH**, Anmeldung über Google-SSO mit
  `info@klarekante-hausverwaltung.de`. Dadurch existiert kein zusätzliches Passwort.
- Region **EU**, `eu.posthog.com`, Projekt-ID **382957**, Projektname
  `klarekante-hausverwaltung.de`. Kostenloser Tarif, keine Zahlungsmethode hinterlegt.
- Im Projekt gesetzt und über die Schnittstelle zurückgelesen: `anonymize_ips=true`
  („Discard client IP data" – deckt die Aussage in Abschnitt 9a der Datenschutzerklärung),
  `timezone=Europe/Berlin` (sonst sind die Tageszahlen gegenüber dem Plausible-Bestand
  verschoben), `session_recording_opt_in=false`, `autocapture_opt_out=true`,
  `capture_console_log_opt_in=false`, `capture_performance_opt_in=false`.
- **Bekannter Fremdkörper in den Daten:** ein einzelnes Ereignis
  `Token_Pruefung_vor_Livegang` (distinct_id `pruefung-04-12-2026`, 04.12.2026 13:00 UTC)
  aus der Prüfung vor dem Livegang. Es war zum Zeitpunkt des Livegangs das einzige Ereignis
  im Projekt. Löschen ist nicht nötig, es ist als Prüfung erkennbar benannt.

## Vor dem Livegang zu erledigen

1. **Projekt-Token einsetzen:** erledigt am 04.12.2026. Solange dort
   `phc_PLATZHALTER_BITTE_ERSETZEN` steht, sendet die Datei nichts (Test „Ohne echten Token
   wird nichts gesendet"). Der Token ist ein öffentlicher Clientwert und darf im Quelltext
   stehen. Der Test „Ausgelieferte Datei: EU-Endpunkt und echter Projekt-Token" sichert
   zusätzlich ab, dass weder der Platzhalter noch eine US-Adresse live geht.
2. **Im PostHog-Projekt einstellen:** „Discard client IP data" aktivieren – erledigt und
   zurückgelesen, siehe oben. Offen bleiben: Ausgabengrenze setzen; keine Zahlungsmethode
   hinterlegen (erledigt); nur Product Analytics nutzen, keine weiteren Produkte aktivieren
   (Session Replay, Surveys, Error Tracking, Logs haben eigene Kontingente und eigene Kosten,
   Logs laut Preisseite sogar ohne Ausgabendeckel).
3. **AVV abschließen:** im Konto unter Organisation → Settings → „Data processing agreement"
   erzeugen und unterschreiben, unterschriebene Fassung ablegen unter
   `C:\KK\Arbeitsumgebung\04_Vertrieb_Marketing\31_Reichweitenmessung_PostHog\`.
   Rechtsform und Anschrift des Anbieters aus dem unterzeichneten AVV anschließend in
   `datenschutz.html`, Abschnitt 9a und Auftragsverarbeiterliste, ergänzen.
   Der Vertrag ist nach Art. 28 Abs. 3 DSGVO Pflicht, sobald der Dienst mitläuft – unabhängig
   davon, dass die Messung selbst ohne Einwilligung auskommt. Bis er vorliegt, darf die
   Auftragsverarbeiterliste nicht live gehen, denn sie behauptet seinen Bestand.
4. **Tests laufen lassen:** `npm test` (siehe unten), danach Freigabe durch Nico einholen.
5. **Nach dem Livegang** einmal eine echte Seite aufrufen und im PostHog-Dashboard prüfen, ob
   das Ereignis ankommt.

### Warum „HTTP 200" nichts beweist

Am 04.12.2026 empirisch festgestellt: Der Capture-Endpunkt antwortet mit
`200 {"status":"Ok"}` **auch dann, wenn der Schlüssel in dieser Region unbekannt ist** – der
gleiche Prüf-Ping lieferte auf `eu.i.posthog.com` und auf `us.i.posthog.com` dieselbe Antwort,
gespeichert wurde er nur in der EU. Die Antwort bestätigt also ausschließlich die Annahme in
die Warteschlange, nicht Schlüssel, Projekt oder Region. Wer sich darauf verlässt, prüft
nichts. Der Nachweis muss im Projekt selbst erfolgen, etwa per HogQL
`select count() from events` beziehungsweise
`select event, distinct_id, toString(timestamp) from events order by timestamp desc limit 20`.
So wurde der Schlüssel vor dem Livegang bestätigt.

## Prüfung

`npm test` startet `tests/analytics.test.cjs` (Playwright, Chromium kopflos). Sämtliche
Mess-, Google- und Web3Forms-Anfragen werden lokal abgefangen; es verlässt nichts den Rechner
und es entstehen keine echten E-Mails oder Ereignisse. 13 Testgruppen, Stand 04.12.2026 alle
bestanden, Dauer rund 55 Sekunden. Geprüft werden unter anderem:

- jedes HTML-Dokument: genau eine Einbindung im Head, genau ein Seitenaufruf, **kein einziger
  Fremdaufruf** außer dem Messziel, kein Google-Aufruf vor Einwilligung, keine Cookies, kein
  Local Storage, kein Session Storage;
- **Merkmals-Allowlist:** jedes gesendete Ereignis darf nur die oben genannten Merkmale
  enthalten; jedes weitere Merkmal lässt den Test scheitern;
- keine Adress-, Referrer- oder Formularinhalte in der Messung (Testdaten enthalten
  `PRIVATE`-Markierungen und eine Telefonnummer, die nicht auftauchen dürfen);
- Platzhalter-Token sendet nicht, die Schnittstelle `window.kkAnalytics` existiert trotzdem;
- lokale, Vorschau-, Staging-, Portal- und unbekannte Adressen sowie fremde Ports messen nicht;
- QR-Kennungen werden zu den vier festen Kampagnenwerten, unbekannte Kennungen verschwinden;
- Navigation zählt einmal je Pfad, Anker und freie Parameter zählen nicht erneut;
- beide Formulare: erste echte Eingabe einmal, Erfolg nur nach bestätigter Annahme,
  Doppelabsenden ignoriert, fehlerhafte Antworten melden keinen Erfolg;
- Google-Conversions C3/C4 bleiben unverändert, die Messung läuft unabhängig von der
  Einwilligung;
- ohne `sendBeacon` übernimmt `fetch`, ohne doppelt zu senden;
- blockiertes, fehlendes oder fehlerhaftes Analytics bricht kein Formular.

Nicht geprüft: echte Zustellung an den Anbieter, reale Endgeräte, Safari.

## Rückweg

Die Änderung liegt auf dem Branch `feat/analytics-ersatz` (Worktree
`C:\KK\Arbeitsumgebung\09_PROJEKTE_GIT_CODE\KlareKanteHausverwaltung-umami`) und betrifft
`analytics.js`, `datenschutz.html`, `tests/analytics.test.cjs` und diese Datei. Die
Einbindung `<script src="/analytics.js"></script>` in den 67 HTML-Dokumenten bleibt
unverändert – deshalb ist kein Eingriff in die Seiten selbst nötig und das Konfliktrisiko mit
parallelen Arbeitsständen klein. Rückweg nach dem Livegang: den Merge-Commit revertieren.
