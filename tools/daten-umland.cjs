/* Umlandseiten. Ring 1 sind die acht Orte bis etwa 20 km um Frankfurt;
   Wiesbaden (07.12.2026) liegt bewusst weiter draußen – rund 40 km – und
   argumentiert deshalb nicht mit kurzen Wegen, sondern mit festen Terminen.
   Ortsangaben stehen belegt in
   tools/daten-umland-ortsprofile.cjs; hier nur die Texte der Seite.
   Keine Referenzen, keine Fahrzeit-Versprechen, keine erfundenen Zahlen.

   Ausbau 04.12.2026: Jede Umlandseite hat jetzt – wie die Frankfurter
   Stadtteilseiten – einen Baubestands-Abschnitt (s1) und einen fachlichen
   Schwerpunkt (s2). Jeder Ort bekommt einen eigenen Schwerpunkt, damit die
   Seiten sich nicht gegenseitig kopieren. Alle Ortsangaben stammen aus den
   Ortsprofilen mit Quellen; Rechtsangaben nur mit Norm. */
"use strict";

const fa = (ort, wo) => ({
  q: `Betreuen Sie Eigentümergemeinschaften ${wo} von Frankfurt aus?`,
  a: `Ja. Unser Büro liegt in der Rhönstraße im Frankfurter Ostend. Eigentümerversammlungen, Objektbegehungen und Termine mit Handwerkern ${wo} finden vor Ort statt; Unterlagen, Abrechnungen und Vorgänge stehen allen Eigentümern im digitalen Eigentümerportal zur Verfügung.`,
});

const basis = (o) => ({
  umland: true,
  pfad: `weg-verwaltung-${o.slug}`,
  tagNum: "§ 26a",
  tagLabel: "zertifiziert<br />nach WEG",
  ...o,
});

module.exports = [
  basis({
    slug: "offenbach", ort: "Offenbach", ortVoll: "Offenbach am Main", h1Ort: "Offenbach am Main", stadt: "Offenbach am Main",
    eigenwert: "Gründerzeit, Denkmal-Gesamtanlagen und Gestaltungssatzungen in Bürgel und Bieber.",
    metaDesc: "WEG-Verwaltung in Offenbach am Main: zertifizierter Verwalter (§ 26a WEG) – Gründerzeithäuser, Denkmal-Gesamtanlagen, Satzungen in Bürgel und Bieber.",
    heroLead: "Offenbach grenzt direkt an Frankfurt – vom Mathildenviertel und dem Westend mit Bauten des Historismus bis zum neuen Hafenquartier.",
    heroSupport: "Viele Häuser liegen in einer Denkmal-Gesamtanlage oder im Geltungsbereich einer Gestaltungssatzung. Wer Fassade, Fenster oder Dach erneuern will, klärt die Genehmigung am besten vor dem Beschluss.",
    s1Kicker: "Baubestand",
    s1Title: "Vom Mathildenviertel<br />bis zum Hafen.",
    s1P1:
      "Im Mathildenviertel und in der südlichen Innenstadt stehen gründerzeitliche Mietshäuser, überwiegend Späthistorismus mit Jugendstil-Einflüssen; im Westend ein weitgehend geschlossen erhaltenes Villenviertel. Tempelsee entstand ab 1922, die Carl-Ulrich-Siedlung ab 1953, das Wohnquartier am Hafen seit 2009. Der Bestand reicht damit über mehr als ein Jahrhundert.",
    s1P2:
      "Für eine Eigentümergemeinschaft folgt daraus vor allem eines: Pauschalen helfen nicht. Ein Haus von 1900 und eine Anlage am Hafen haben weder denselben Instandhaltungsbedarf noch dieselbe sinnvolle Rücklage. Wir planen entlang von Baualter und Zustand des konkreten Gebäudes – nicht entlang eines Richtwerts je Quadratmeter.",
    s1Bullets: [
      "Baualter, Bauweise und Zustand der Anlage zu Beginn erfassen und schriftlich festhalten.",
      "Instandhaltungsbedarf mit Zeithorizont statt als lose Mängelliste.",
      "Erhaltungsrücklage an diesem Bedarf ausrichten, nicht an einer Faustformel.",
      "Im Altbau Dach, Fassade, Fenster, Stränge und Feuchtigkeit getrennt betrachten.",
      "Bei jungen Anlagen am Hafen Gewährleistungsfristen und Mängelrechte im Blick behalten.",
    ],
    s2Kicker: "Denkmal-Gesamtanlagen",
    s2Title: "Die Genehmigung gehört<br />vor den Beschluss.",
    s2Intro:
      "Offenbach führt 29 Denkmal-Gesamtanlagen – darunter der Anlagenring, die Südliche und die Östliche Stadterweiterung und mehrere Bereiche im Nordend. Entscheidend ist ein Punkt, den viele Gemeinschaften nicht auf dem Schirm haben: Ein Haus kann zu einer Gesamtanlage gehören, ohne selbst als Einzeldenkmal gelistet zu sein. Dazu kommen die Gestaltungssatzungen für die Ortskerne von Bürgel und Bieber.",
    s2Cards: [
      {
        h: "Erst klären, dann abstimmen",
        p: "Vor einem Beschluss über Fassade, Fenster oder Dach klären wir, ob das Gebäude in einer Gesamtanlage oder im Geltungsbereich einer Gestaltungssatzung liegt und ob eine denkmalrechtliche Genehmigung nötig ist. Zuständig ist die Denkmalschutzbehörde der Stadt.",
      },
      {
        h: "Angebote, die zur Auflage passen",
        p: "Wer Fenster ausschreibt, bevor die Auflagen bekannt sind, bekommt Preise für eine Ausführung, die am Ende nicht genehmigt wird. Wir übernehmen die abgestimmten Anforderungen in die Ausschreibung – dann sind die Angebote vergleichbar.",
      },
      {
        h: "Beschluss und Genehmigung zusammenbringen",
        p: "Ein Beschluss über eine Maßnahme, die so nicht genehmigungsfähig ist, nützt niemandem: Er muss wiederholt werden, und bis dahin passiert nichts. Wir bereiten den Beschluss passend zur abgestimmten Variante vor. Die Genehmigung selbst erteilt die zuständige Behörde.",
      },
    ],
    kostenSatz: "Gemeinschaften in Denkmal-Gesamtanlagen haben oft mehr Abstimmungsaufwand mit den Behörden – das sprechen wir vor dem Angebot offen an.",
    wechselSatz: "Ein Wechsel nach Offenbach funktioniert wie überall: Beschluss in der Versammlung, dann geordnete Übergabe von Unterlagen, Konten und laufenden Vorgängen.",
    leistungenSatz: "In Offenbach gehört dazu, Sanierungen in Gesamtanlagen frühzeitig mit der Denkmalbehörde abzustimmen.",
    nachbarn: [
      { slug: "oberrad", label: "in Frankfurt-Oberrad" },
      { slug: "fechenheim", label: "in Frankfurt-Fechenheim" },
      { pfad: "weg-verwaltung-neu-isenburg", slug: "neu-isenburg", label: "in Neu-Isenburg" },
    ],
    extraFaq: fa("Offenbach", "in Offenbach"),
  }),

  basis({
    slug: "bad-vilbel", ort: "Bad Vilbel", ortVoll: "Bad Vilbel", h1Ort: "Bad Vilbel", stadt: "Bad Vilbel",
    eigenwert: "Fachwerkkern, Nachkriegssiedlung Heilsberg und Neubaugebiete wie Dortelweil-West.",
    metaDesc: "WEG-Verwaltung in Bad Vilbel: zertifizierter Verwalter (§ 26a WEG) – vom Fachwerkkern über den Heilsberg bis Dortelweil-West, mit digitalem Portal.",
    heroLead: "Bad Vilbel grenzt auf drei Seiten an Frankfurt und reicht vom Fachwerkkern über die Nachkriegssiedlung Heilsberg bis zu Neubaugebieten wie Dortelweil-West.",
    heroSupport: "Diese Mischung bedeutet sehr unterschiedliche Instandhaltungsfragen: vom Fachwerk in der Gesamtanlage bis zur Erstverwaltung einer jungen Wohnanlage.",
    s1Kicker: "Baubestand",
    s1Title: "Drei Baualter,<br />drei Fragestellungen.",
    s1P1:
      "Die Kernstadt hat zahlreiche Fachwerkhäuser und das Alte Rathaus von 1498 erhalten. Der Heilsberg entstand nach dem Zweiten Weltkrieg auf dem ehemaligen Übungsgelände „Vilbeler Höhe“ und ist seit 1948 eigener Stadtteil. Die Neubaugebiete Dortelweil-West und Krebsschere kamen ab etwa 2000 hinzu.",
    s1P2:
      "Jede dieser drei Welten stellt eine andere Frage. Im Fachwerkbestand geht es um Substanz und Genehmigungen, auf dem Heilsberg um Dächer, Leitungen und Heizungen eines ganzen Baujahrgangs, in den jungen Anlagen um Gewährleistung und den ersten echten Instandhaltungszyklus. Eine Verwaltung, die überall dasselbe tut, wird keiner davon gerecht.",
    s1Bullets: [
      "Zuordnung der Anlage klären: Gesamtanlage, Nachkriegsbestand oder Neubaugebiet.",
      "Im Fachwerkbestand vor jeder Außenmaßnahme die denkmalrechtliche Lage prüfen.",
      "Auf dem Heilsberg Dach, Leitungen, Fenster und Heizung als Paket mit Zeitplan denken.",
      "In jungen Anlagen Abnahmedatum und Gewährleistungsfristen von Anfang an festhalten.",
      "Erhaltungsrücklage für jede Anlage getrennt begründen statt einheitlich fortschreiben.",
    ],
    s2Kicker: "Junge Wohnanlagen",
    s2Title: "Gewährleistung läuft ab –<br />meist unbemerkt.",
    s2Intro:
      "In Dortelweil-West und im Baugebiet Krebsschere stehen Anlagen, die seit etwa 2000 entstanden sind. Werkvertragliche Mängelansprüche gegen den Bauträger verjähren bei Bauwerken regelmäßig fünf Jahre nach wirksamer Abnahme (§ 634a Abs. 1 Nr. 2 BGB). Beim Gemeinschaftseigentum ist dabei zu prüfen, welche Abnahme für den jeweiligen Erwerber wirksam ist – diese Frage wird oft erst gestellt, wenn die Frist bereits knapp ist.",
    s2Cards: [
      {
        h: "Fristen kennen, bevor sie knapp werden",
        p: "Wir erfassen zu Beginn, wann das Gemeinschaftseigentum abgenommen wurde und wann die Frist endet – und sagen es der Gemeinschaft früh genug, dass eine Begehung noch etwas bewirken kann.",
      },
      {
        h: "Mängel dokumentieren statt besprechen",
        p: "Ein Mangel, der nur in der Versammlung erwähnt wurde, lässt sich später kaum belegen. Wir halten Mängel schriftlich fest, mit Datum, Ort und Foto, und zeigen sie dem Verantwortlichen an.",
      },
      {
        h: "Nicht auf Zusagen warten",
        p: "Eine Mängelanzeige allein hemmt die Verjährung nicht; dafür kommen etwa Verhandlungen oder gerichtliche Schritte in Betracht (§§ 203, 204 BGB). Wird eine Frist knapp, raten wir frühzeitig zur anwaltlichen Prüfung, statt auf eine Zusage zu vertrauen.",
      },
    ],
    kostenSatz: "Junge Anlagen mit laufenden Gewährleistungsfristen und Altbauten im Denkmalbereich verursachen unterschiedlichen Aufwand – das fließt ehrlich ins Angebot ein.",
    wechselSatz: "Auch in Bad Vilbel beschließt die Gemeinschaft den Wechsel in der Versammlung; danach übernehmen wir Unterlagen, Konten und offene Vorgänge geordnet.",
    leistungenSatz: "Bei neueren Anlagen in Bad Vilbel behalten wir zusätzlich Gewährleistungsfristen im Blick.",
    nachbarn: [
      { slug: "berkersheim", label: "in Frankfurt-Berkersheim" },
      { slug: "bergen-enkheim", label: "in Bergen-Enkheim" },
      { slug: "harheim", label: "in Frankfurt-Harheim" },
    ],
    extraFaq: fa("Bad Vilbel", "in Bad Vilbel"),
  }),

  basis({
    slug: "bad-homburg", ort: "Bad Homburg", ortVoll: "Bad Homburg vor der Höhe", h1Ort: "Bad Homburg", stadt: "Bad Homburg vor der Höhe",
    eigenwert: "Kurviertel, Altstadt und Neustadt als Gesamtanlagen, Baugestaltungssatzungen in mehreren Stadtteilen.",
    metaDesc: "WEG-Verwaltung in Bad Homburg: zertifizierter Verwalter (§ 26a WEG) – Kurviertel, Altstadt und Gestaltungssatzungen im Blick, digitales Eigentümerportal.",
    heroLead: "Bad Homburg grenzt im Süden an Frankfurt. Altstadt, Neustadt und das ab etwa 1840 angelegte Kurviertel stehen als Gesamtanlagen unter Denkmalschutz.",
    heroSupport: "Dazu kommen Baugestaltungssatzungen für die Altstadt und mehrere Stadtteile. Für Eigentümergemeinschaften heißt das: Gestaltungsfragen gehören vor den Beschluss, nicht danach.",
    s1Kicker: "Baubestand",
    s1Title: "Kurstadt mit Plan –<br />bis heute sichtbar.",
    s1P1:
      "Das historische Kurviertel wurde ab etwa 1840 planmäßig als Erweiterung der Residenz- und Kurstadt angelegt und steht als Gesamtanlage unter Denkmalschutz. Dazu kommen Altstadt und Neustadt der Kernstadt sowie geschützte Bereiche um Höhestraße, Gymnasiumstraße, Urseler Straße, Im Hasensprung und Untere Louisenstraße.",
    s1P2:
      "Zwischen diesen Bereichen liegen Quartiere der Nachkriegsjahrzehnte mit ganz anderem Bedarf. Die erste Frage einer Eigentümergemeinschaft lautet hier deshalb nicht, was man gerne ändern möchte, sondern in welchem Regelwerk das eigene Haus steht – und das hängt an der Lage des Grundstücks, nicht am Baujahr.",
    s1Bullets: [
      "Lage des Grundstücks zuerst prüfen: Gesamtanlage, Satzungsgebiet oder keines von beidem.",
      "Ergebnis dieser Prüfung dauerhaft in der Objektakte festhalten.",
      "Im Denkmalbereich Fassade, Fenster und Dach gemeinsam statt einzeln planen.",
      "In Nachkriegsquartieren Haustechnik und Gebäudehülle nach Zustand priorisieren.",
      "Rücklagenplanung nach Baualter differenzieren, nicht über alle Objekte mitteln.",
    ],
    s2Kicker: "Gestaltungssatzungen",
    s2Title: "Mehrere Satzungen –<br />welche gilt für Sie?",
    s2Intro:
      "Bad Homburg hat nicht eine Gestaltungssatzung, sondern mehrere: die Altstadt-Baugestaltungssatzung, beschlossen am 25.09.1980, dazu Baugestaltungssatzungen für Kirdorf, Gonzenheim, Ober-Eschbach und Ober-Erlenbach. Für das Sanatorium Dr. Goldschmidt besteht zusätzlich eine Erhaltungssatzung. Welche Regel greift, entscheidet die Lage – nicht das Alter des Gebäudes.",
    s2Cards: [
      {
        h: "Geltungsbereich zuerst",
        p: "Ob ein Grundstück zur Altstadt oder zu einem der Satzungsgebiete gehört, lässt sich anhand von Satzungskarte und Straßenverzeichnis prüfen. Das klären wir, bevor über eine Maßnahme an der Außenhülle gesprochen wird.",
      },
      {
        h: "Was dort geregelt wird",
        p: "Gestaltungssatzungen reichen oft bis ins Detail – Material, Farbe, Dachdeckung, Teilung der Fenster. Wer den Satzungstext kennt, bevor er plant, diskutiert in der Versammlung über eine Variante, die auch gebaut werden darf.",
      },
      {
        h: "Einmal klären, dauerhaft nutzen",
        p: "Wir halten das Ergebnis schriftlich fest und legen es zur Objektakte. Die nächste Eigentümerversammlung beginnt dann nicht wieder bei der Frage, ob überhaupt etwas zu beachten ist.",
      },
    ],
    kostenSatz: "Anlagen in den Gesamtanlagen oder im Geltungsbereich einer Gestaltungssatzung brauchen mehr Abstimmung – das sagen wir vor dem Angebot.",
    wechselSatz: "Ein Verwalterwechsel in Bad Homburg läuft über den Beschluss der Gemeinschaft und eine geordnete Übergabe aller Unterlagen und Konten.",
    leistungenSatz: "In Bad Homburg prüfen wir bei Maßnahmen an der Außenhülle vorab, ob Satzung oder Denkmalschutz greifen.",
    nachbarn: [
      { pfad: "weg-verwaltung-oberursel", slug: "oberursel", label: "in Oberursel" },
      { slug: "nieder-eschbach", label: "in Frankfurt-Nieder-Eschbach" },
      { slug: "kalbach", label: "in Frankfurt-Kalbach" },
    ],
    extraFaq: fa("Bad Homburg", "in Bad Homburg"),
  }),

  basis({
    slug: "oberursel", ort: "Oberursel", ortVoll: "Oberursel (Taunus)", h1Ort: "Oberursel", stadt: "Oberursel (Taunus)",
    eigenwert: "Altstadt und mehrere geschützte Straßenbereiche der Kernstadt.",
    metaDesc: "WEG-Verwaltung in Oberursel (Taunus): zertifizierter Verwalter (§ 26a WEG) – Altstadt, geschützte Straßenbereiche, fester Ansprechpartner.",
    heroLead: "Oberursel grenzt direkt an Frankfurt und ist mit U3 und S5 angebunden. Die Altstadt und mehrere Straßenbereiche der Kernstadt stehen als Gesamtanlagen unter Denkmalschutz.",
    heroSupport: "Neben der Altstadt mit Häusern aus dem 17. Jahrhundert prägen Villen und Wohnhäuser des frühen 20. Jahrhunderts die Kernstadt – mit eigenen Fragen bei Dach, Fenstern und Leitungen.",
    s1Kicker: "Baubestand",
    s1Title: "Altstadt nach dem Brand,<br />Villen um 1910.",
    s1P1:
      "Die ältesten Häuser der Oberurseler Altstadt um Marktplatz, Ackergasse und Strackgasse stammen aus dem 17. Jahrhundert – errichtet nach dem Stadtbrand von 1645. An der Altkönigstraße stehen Villen aus der Zeit um 1910 und um 1920 als Einzeldenkmäler; dazu kommen geschützte Straßenbereiche in der Kernstadt, unter anderem Damaschkestraße, Lindenstraße, Adenauerallee, Füllerstraße und Hohemarkstraße.",
    s1P2:
      "Bei Gebäuden dieses Alters entscheidet selten der Zustand eines einzelnen Bauteils, sondern die Reihenfolge der Arbeiten. Wer das Dach erneuert und die Stränge erst zehn Jahre später, bezahlt manches zweimal – und bringt die Gemeinschaft zweimal in dieselbe Baustelle.",
    s1Bullets: [
      "Bestand und Zustand aufnehmen, statt von Jahr zu Jahr auf Zuruf zu reagieren.",
      "Maßnahmen in eine Reihenfolge bringen: was voneinander abhängt, gehört zusammen.",
      "Im Denkmalbereich die Abstimmung mit der Behörde vor die Ausschreibung setzen.",
      "Erhaltungsrücklage an den so ermittelten Bedarf koppeln und jährlich nachführen.",
      "Große Posten früh ankündigen, damit Eigentümer planen können statt überrascht zu werden.",
    ],
    s2Kicker: "Instandhaltung",
    s2Title: "Vom Mängelzettel<br />zum Zeitplan.",
    s2Intro:
      "In vielen Gemeinschaften gibt es eine Liste offener Punkte, die jedes Jahr länger wird, und eine Rücklage, deren Höhe niemand begründen kann. Beides hängt zusammen. Aus einer Liste wird erst dann eine Planung, wenn jeder Punkt einen Zeitpunkt, eine Größenordnung und eine Reihenfolge hat.",
    s2Cards: [
      {
        h: "Bestand aufnehmen",
        p: "Wir sehen uns Dach, Fassade, Fenster, Leitungen, Heizung und Feuchtigkeit getrennt an und halten den Zustand fest – als Grundlage, nicht als Gutachten. Wo ein Fachbetrieb gebraucht wird, sagen wir es.",
      },
      {
        h: "Reihenfolge festlegen",
        p: "Arbeiten, die sich gegenseitig bedingen, werden zusammen geplant. Das vermeidet doppelte Gerüste, doppelte Eingriffe und den Ärger, eine gerade fertige Fläche wieder aufzumachen.",
      },
      {
        h: "Aus Einzelbeschlüssen wird eine Linie",
        p: "Ein Zeitplan zeigt den Eigentümern, was wann ansteht. Sie können damit rechnen, statt von einer Sonderumlage überrascht zu werden – und die Versammlung diskutiert über die Reihenfolge statt über jede Maßnahme von vorn.",
      },
    ],
    kostenSatz: "Altbau und Denkmalbereich bedeuten mehr Planung und Abstimmung – das sprechen wir vor dem Angebot offen an.",
    wechselSatz: "Den Wechsel beschließt die Gemeinschaft in der Versammlung; danach übernehmen wir Unterlagen, Konten und laufende Vorgänge geordnet.",
    leistungenSatz: "In Oberursel stimmen wir Arbeiten an Gebäuden in den Gesamtanlagen frühzeitig mit der Denkmalbehörde ab.",
    nachbarn: [
      { pfad: "weg-verwaltung-bad-homburg", slug: "bad-homburg", label: "in Bad Homburg" },
      { slug: "niederursel", label: "in Frankfurt-Niederursel" },
      { slug: "kalbach", label: "in Frankfurt-Kalbach" },
    ],
    extraFaq: fa("Oberursel", "in Oberursel"),
  }),

  basis({
    slug: "eschborn", ort: "Eschborn", ortVoll: "Eschborn", h1Ort: "Eschborn", stadt: "Eschborn",
    eigenwert: "Historische Ortskerne von Eschborn und Niederhöchstadt als Gesamtanlagen.",
    metaDesc: "WEG-Verwaltung in Eschborn: zertifizierter Verwalter (§ 26a WEG) – historische Ortskerne in Eschborn und Niederhöchstadt, digitales Eigentümerportal.",
    heroLead: "Eschborn grenzt an Sossenheim und Rödelheim und ist mit S3 und S4 direkt an die Frankfurter Innenstadt angebunden.",
    heroSupport: "Die historischen Ortskerne von Eschborn und Niederhöchstadt stehen als Gesamtanlagen unter Denkmalschutz; außerhalb davon prägen Wohnanlagen verschiedener Jahrzehnte das Bild.",
    s1Kicker: "Baubestand",
    s1Title: "Zwei Ortskerne,<br />zwei Dorfgeschichten.",
    s1P1:
      "Der historische Ortskern von Eschborn liegt am Westerbach, mit giebelständigen Fachwerk-Hofreiten rund um die Kirche. Niederhöchstadt war ein Straßendorf entlang der Hauptstraße; der frühere Dorfkern mit Hofreiten und Giebelhäusern ist bis heute gut erkennbar. Beide Bereiche stehen als Gesamtanlagen unter Denkmalschutz.",
    s1P2:
      "Außerhalb der Ortskerne prägen Wohnanlagen verschiedener Jahrzehnte das Bild. Bei einer umgebauten Hofreite und bei einer jüngeren Wohnanlage stellen sich unterschiedliche Verwaltungsfragen – dort die Zuordnung von Flächen und die Genehmigungslage, hier Technik und Instandhaltungszyklen.",
    s1Bullets: [
      "Bei umgebauten Hofreiten die Teilungserklärung samt Aufteilungsplan vollständig auswerten.",
      "Zuordnung von Hof, Nebengebäuden, Zufahrt und Dachboden eindeutig festhalten.",
      "Im Bereich der Gesamtanlagen Außenmaßnahmen vorab denkmalrechtlich klären.",
      "Bei jüngeren Anlagen Instandhaltung nach Baualter planen statt nach Faustformel.",
      "Abweichungen zwischen Plan und gelebter Nutzung benennen, bevor sie strittig werden.",
    ],
    s2Kicker: "Stellplätze",
    s2Title: "Der Stellplatz ist<br />selten nur ein Stellplatz.",
    s2Intro:
      "In Eschborn gilt seit 2023 eine Stellplatz- und Ablösesatzung. Für Eigentümergemeinschaften wird das Thema aber meist aus einer anderen Richtung wichtig: Stellplätze sind je nach Teilungserklärung Sondereigentum, Sondernutzungsrecht oder schlicht Gemeinschaftsfläche. Davon hängt ab, wer sie nutzen darf, wer sie instand hält und wer dafür zahlt.",
    s2Cards: [
      {
        h: "Zuordnung klären",
        p: "Wir prüfen zu Beginn, wie Stellplätze, Garagen und Zufahrten in Teilungserklärung und Aufteilungsplan zugeordnet sind, und halten es verständlich fest. Diese Frage kommt sonst verlässlich beim ersten Streit oder beim ersten Verkauf hoch.",
      },
      {
        h: "Laden braucht einen Beschluss",
        p: "Jeder Wohnungseigentümer kann eine angemessene bauliche Veränderung zum Laden elektrisch betriebener Fahrzeuge verlangen; über die Durchführung beschließen die Eigentümer im Rahmen ordnungsmäßiger Verwaltung (§ 20 Abs. 2 Satz 1 Nr. 2 und Satz 2 WEG). Wir lassen vorab prüfen, ob und wie sich die Ladeinfrastruktur später erweitern lässt.",
      },
      {
        h: "Bei Umbauten die Satzung prüfen",
        p: "Wenn sich durch Umbau oder Nutzungsänderung der Stellplatzbedarf ändert, kann die städtische Satzung greifen. Das klären wir vorher – nicht erst, wenn der Bauantrag zurückkommt.",
      },
    ],
    kostenSatz: "Ob eine Anlage im Ortskern liegt oder ein jüngerer Bau ist, macht für den Aufwand einen Unterschied – das sagen wir vor dem Angebot.",
    wechselSatz: "Auch in Eschborn wird der Wechsel in der Versammlung beschlossen; die Übergabe von Unterlagen, Konten und Verträgen organisieren wir.",
    leistungenSatz: "In Eschborn achten wir bei Umbauten zusätzlich auf örtliche Vorgaben wie Stellplatzregeln.",
    nachbarn: [
      { slug: "sossenheim", label: "in Frankfurt-Sossenheim" },
      { slug: "roedelheim", label: "in Frankfurt-Rödelheim" },
      { pfad: "weg-verwaltung-oberursel", slug: "oberursel", label: "in Oberursel" },
    ],
    extraFaq: fa("Eschborn", "in Eschborn"),
  }),

  basis({
    slug: "neu-isenburg", ort: "Neu-Isenburg", ortVoll: "Neu-Isenburg", h1Ort: "Neu-Isenburg", stadt: "Neu-Isenburg",
    eigenwert: "Hugenotten-Planstadt Alter Ort mit Gestaltungssatzung und Großsiedlung Gravenbruch.",
    metaDesc: "WEG-Verwaltung in Neu-Isenburg: zertifizierter Verwalter (§ 26a WEG) – Alter Ort mit Gestaltungssatzung, Gravenbruch und Zeppelinheim.",
    heroLead: "Neu-Isenburg grenzt an Frankfurt und Offenbach. Prägend sind der Alte Ort, eine Hugenotten-Planstadt von 1699, und die ab 1959 entstandene Siedlung Gravenbruch.",
    heroSupport: "Im Alten Ort gilt eine Gestaltungssatzung für Bebauung und Freiflächen; in den großen Anlagen von Gravenbruch geht es eher um Technik, Aufzüge und die langfristige Instandhaltungsplanung.",
    s1Kicker: "Baubestand",
    s1Title: "Planstadt von 1699,<br />Siedlung von 1959.",
    s1P1:
      "Der Alte Ort ist eine Hugenotten-Planstadt, gegründet 1699, mit sternförmigem Straßengrundriss um den Marktplatz nach dem Plan von Andreas Loeber – der Grundriss selbst ist Kulturdenkmal. Gravenbruch entstand ab 1959 auf gerodetem Waldgelände, Zeppelinheim ging aus dem früheren Fliegerquartier des Flughafens hervor und ist seit 1977 Stadtteil.",
    s1P2:
      "In Gravenbruch geht es um das, was Anlagen dieses Baualters beschäftigt: Fassade, Fenster, Leitungen und Aufzüge, oft alles in einem Zeitraum von wenigen Jahren. Im Alten Ort geht es dagegen um Gestaltung – und die ist dort nicht Geschmackssache, sondern Satzungsrecht.",
    s1Bullets: [
      "In großen Anlagen Technik mit Prüf- und Wartungspflichten vollständig erfassen.",
      "Aufzüge, Heizzentrale und Stränge mit eigenem Zeithorizont planen, nicht als Sammelposten.",
      "Die großen Posten so staffeln, dass nicht alles in dieselbe Rücklagenlücke fällt.",
      "Im Alten Ort vor jeder Außenmaßnahme die Gestaltungssatzung prüfen.",
      "Freiflächen und Werbeanlagen mitdenken – für beides gelten dort eigene Vorgaben.",
    ],
    s2Kicker: "Alter Ort",
    s2Title: "Die Satzung entscheidet mit –<br />auch über Förderung.",
    s2Intro:
      "Für den Alten Ort gilt eine Gestaltungssatzung für Bebauung und Freiflächen, seit März 2022 in überarbeiteter Fassung; die Vorgängerfassung stammte aus den 1980er Jahren. Für Werbeanlagen besteht eine eigene Satzung. Die Stadt macht die Einhaltung der Gestaltungssatzung zur Voraussetzung für eine Förderung aus ihrem Anreizprogramm. Wer hier ohne Kenntnis der Vorgaben plant, verliert nicht nur Zeit.",
    s2Cards: [
      {
        h: "Zwei Satzungen, nicht eine",
        p: "Für Bebauung und Freiflächen gilt die eine Satzung, für Werbeanlagen eine zweite. Wer nur die erste kennt, übersieht die Vorgaben für Schilder und Beschriftungen – gerade dort, wo im Erdgeschoss gewerblich genutzt wird.",
      },
      {
        h: "Freiflächen gehören dazu",
        p: "Die Satzung betrifft nicht nur das Gebäude, sondern auch Freiflächen. Hof, Einfriedung und Beläge sind deshalb Teil der Planung und nicht ein Rest, der am Ende übrig bleibt.",
      },
      {
        h: "Förderung vor dem Auftrag klären",
        p: "Die Stadt macht die Einhaltung der Gestaltungssatzung zur Voraussetzung für eine Förderung aus ihrem Anreizprogramm. Ob eine Förderung in Betracht kommt und welche Bedingungen gelten, klären wir deshalb vor dem Beschluss und vor der Auftragsvergabe – nicht danach.",
      },
    ],
    kostenSatz: "Große Anlagen mit viel Technik und kleine Häuser im Alten Ort verursachen sehr unterschiedlichen Aufwand – das fließt ehrlich ins Angebot ein.",
    wechselSatz: "Der Wechsel wird in der Versammlung beschlossen; danach übernehmen wir Unterlagen, Konten und laufende Vorgänge geordnet.",
    leistungenSatz: "In Neu-Isenburg prüfen wir bei Maßnahmen im Alten Ort vorab die Vorgaben der Gestaltungssatzung.",
    nachbarn: [
      { pfad: "weg-verwaltung-offenbach", slug: "offenbach", label: "in Offenbach" },
      { pfad: "weg-verwaltung-dreieich", slug: "dreieich", label: "in Dreieich" },
      { slug: "sachsenhausen", label: "in Frankfurt-Sachsenhausen" },
    ],
    extraFaq: fa("Neu-Isenburg", "in Neu-Isenburg"),
  }),

  basis({
    slug: "maintal", ort: "Maintal", ortVoll: "Maintal", h1Ort: "Maintal", stadt: "Maintal",
    eigenwert: "Denkmalgeschützte Ortskerne in Hochstadt, Dörnigheim und Bischofsheim.",
    metaDesc: "WEG-Verwaltung in Maintal: zertifizierter Verwalter (§ 26a WEG) – Bischofsheim, Dörnigheim, Hochstadt und Wachenbuchen, digitales Eigentümerportal.",
    heroLead: "Maintal liegt am Main zwischen Frankfurt und Hanau und besteht aus Bischofsheim, Dörnigheim, Hochstadt und Wachenbuchen.",
    heroSupport: "Die historischen Ortskerne mehrerer Stadtteile sind als Gesamtanlagen geschützt; daneben prägen Wohngebiete aus den 1930er und 1960er Jahren und um 2000 den Bestand.",
    s1Kicker: "Baubestand",
    s1Title: "Vier Stadtteile,<br />drei Baualter.",
    s1P1:
      "Maintal besteht aus Bischofsheim, Dörnigheim, Hochstadt und Wachenbuchen. Der historische Ortskern von Hochstadt hat seine Ringmauer aus der Zeit um 1350 und das Obertor weitgehend erhalten. Auch der Ortskern von Dörnigheim am Main und zwei Bereiche in Bischofsheim – Obergasse und Hochstädter Straße – stehen als Gesamtanlagen unter Denkmalschutz.",
    s1P2:
      "Daneben liegt Wohnbestand aus sehr unterschiedlichen Jahrzehnten: eine Siedlung der 1930er Jahre westlich des Hochstädter Ortskerns, erste größere Wohnhäuser im Osten aus den 1960er Jahren und das Wohngebiet auf dem ehemaligen Kling-Gelände von etwa 2000. Je nach Baualter und Zustand unterscheiden sich Instandhaltungsbedarf und sinnvolle Rücklagenhöhe erheblich.",
    s1Bullets: [
      "Baualter der konkreten Anlage als Ausgangspunkt der Planung nehmen.",
      "In den Gesamtanlagen Außenmaßnahmen vorab mit der Denkmalbehörde abstimmen.",
      "Beim Bestand der 1930er und 1960er Jahre Dach, Fassade, Fenster und Haustechnik zusammen betrachten.",
      "Bei jüngeren Anlagen den ersten größeren Instandhaltungszyklus rechtzeitig ansetzen.",
      "Beschlüsse über große Maßnahmen mit Zeitplan und Finanzierung vorbereiten.",
    ],
    s2Kicker: "Erhaltungsrücklage",
    s2Title: "Aus der Schätzung<br />wird ein Plan.",
    s2Intro:
      "Zur ordnungsmäßigen Verwaltung gehört der Aufbau einer angemessenen Erhaltungsrücklage (§ 19 Abs. 2 Nr. 4 WEG). Was angemessen ist, steht nirgends als Zahl – es ergibt sich aus dem Gebäude. Bei einem Bestand, der von den 1930er Jahren bis etwa 2000 reicht, geht eine einheitliche Faustformel je Quadratmeter zwangsläufig an der Wirklichkeit vorbei: Für die einen ist sie zu hoch, für die anderen deutlich zu niedrig.",
    s2Cards: [
      {
        h: "Bedarf vor Betrag",
        p: "Zuerst steht die Frage, was in den nächsten zehn bis fünfzehn Jahren ansteht. Erst daraus ergibt sich der jährliche Betrag – nicht umgekehrt.",
      },
      {
        h: "Große Posten einzeln",
        p: "Dach, Fassade, Fenster, Heizung, Leitungen und, wo vorhanden, Aufzug werden getrennt angesetzt. Ein Sammelposten „Instandhaltung“ sagt niemandem, ob die Rücklage reicht.",
      },
      {
        h: "Jedes Jahr nachsteuern",
        p: "Preise und Zustand ändern sich. Wir führen die Planung jährlich fort und sagen es offen, wenn die Rücklage nicht mehr passt – lieber früh und unangenehm als spät und teuer.",
      },
    ],
    kostenSatz: "Ob Ortskern oder jüngeres Wohngebiet – der Aufwand ist unterschiedlich, und das sagen wir vor dem Angebot.",
    wechselSatz: "Auch in Maintal beschließt die Gemeinschaft den Wechsel in der Versammlung; die geordnete Übergabe übernehmen wir.",
    leistungenSatz: "In Maintal stimmen wir Arbeiten an Häusern in den Gesamtanlagen frühzeitig mit der Denkmalbehörde ab.",
    nachbarn: [
      { slug: "bergen-enkheim", label: "in Bergen-Enkheim" },
      { slug: "fechenheim", label: "in Frankfurt-Fechenheim" },
      { pfad: "weg-verwaltung-offenbach", slug: "offenbach", label: "in Offenbach" },
    ],
    extraFaq: fa("Maintal", "in Maintal"),
  }),

  basis({
    slug: "dreieich", ort: "Dreieich", ortVoll: "Dreieich", h1Ort: "Dreieich", stadt: "Dreieich",
    eigenwert: "Villenkolonie Buchschlag als Gesamtanlage und Altstadt Dreieichenhain mit Satzung.",
    metaDesc: "WEG-Verwaltung in Dreieich: zertifizierter Verwalter (§ 26a WEG) – Sprendlingen, Buchschlag, Dreieichenhain, Götzenhain und Offenthal.",
    heroLead: "Dreieich liegt südlich von Frankfurt und ist über die S6 in Buchschlag und die Dreieichbahn angebunden.",
    heroSupport: "Die Villenkolonie Buchschlag steht als Gesamtanlage unter Denkmalschutz, für die Altstadt von Dreieichenhain gilt eine Gestaltungs- und Erhaltungssatzung – das betrifft Fassaden, Dächer und Vorgärten.",
    s1Kicker: "Baubestand",
    s1Title: "Gartenstadt von 1904,<br />Altstadt um die Burg.",
    s1P1:
      "Die Villenkolonie Buchschlag wurde 1904 von Jakob Latscha gegründet; der Bebauungsplan von Friedrich Pützer aus dem Jahr 1905 folgte englischem Gartenstadt-Vorbild. Jugendstilvillen im Ortskern sind erhalten, die Kolonie steht als Gesamtanlage unter Denkmalschutz und gilt als frühes Beispiel der deutschen Gartenstadtbewegung. In Dreieichenhain liegt die historische Altstadt rund um die Burg Hayn, deren Turmburg aus dem 11. Jahrhundert stammt.",
    s1P2:
      "In beiden Lagen ist das Erscheinungsbild rechtlich gebunden. Was außen verändert wird, richtet sich dort nicht allein nach dem Beschluss der Gemeinschaft, sondern zusätzlich nach Satzung und Denkmalschutz. Das ist kein Hindernis – aber es gehört an den Anfang der Planung und nicht an deren Ende.",
    s1Bullets: [
      "Vor Außenmaßnahmen prüfen, welche Satzung und welcher Schutzstatus für das Grundstück gilt.",
      "In Buchschlag die eigene Satzung seit 01.08.2025 und zusätzlich den Denkmalschutz beachten.",
      "In Dreieichenhain die ab 26.11.2025 geltende Fassung der Satzung heranziehen, nicht eine ältere.",
      "Vorgärten, Einfriedungen und Beläge als Teil der Maßnahme planen, nicht als Nebensache.",
      "Genehmigungsfähigkeit klären, bevor Angebote eingeholt und Beträge beschlossen werden.",
    ],
    s2Kicker: "Satzungen",
    s2Title: "Vom Dach<br />bis in den Vorgarten.",
    s2Intro:
      "Für die historische Altstadt von Dreieichenhain gilt eine Gestaltungs- und Erhaltungssatzung in der ab dem 26. November 2025 geltenden Neufassung; sie löst die Fassung von 1999 ab. Für die Villenkolonie Buchschlag besteht seit dem 1. August 2025 eine eigene Gestaltungs- und Erhaltungssatzung. Dazu kommt die Vorgartensatzung für alle Ortsteile von 2023, die damit auch Gemeinschaften außerhalb der geschützten Bereiche betrifft. Wer hier nach einer älteren Fassung plant, plant nach überholtem Recht.",
    s2Cards: [
      {
        h: "Außenanlagen mitplanen",
        p: "Wer die Hoffläche neu macht, ändert häufig auch Beläge, Entwässerung und Stellplätze. Wir prüfen vorher, welche Vorgaben dafür gelten, damit die Gemeinschaft nicht zweimal beschließt.",
      },
      {
        h: "Altstadt: beides zusammen",
        p: "In Dreieichenhain greifen Satzung und Denkmalschutz nebeneinander. Beides wird vor der Ausschreibung geklärt, nicht nacheinander im laufenden Verfahren.",
      },
      {
        h: "Beschluss und Genehmigung trennen",
        p: "Die Gemeinschaft beschließt die Maßnahme, die Behörde genehmigt die Ausführung. Wir halten beides auseinander und sorgen dafür, dass der Beschluss zur genehmigungsfähigen Variante passt.",
      },
    ],
    kostenSatz: "Häuser in der Villenkolonie oder der Altstadt brauchen mehr Abstimmung als jüngere Anlagen – das sprechen wir vor dem Angebot offen an.",
    wechselSatz: "Der Wechsel wird in der Versammlung beschlossen; danach übernehmen wir Unterlagen, Konten und Vorgänge geordnet.",
    leistungenSatz: "In Dreieich prüfen wir bei Maßnahmen an Fassade, Dach oder Vorgarten vorab die geltenden Satzungen.",
    nachbarn: [
      { pfad: "weg-verwaltung-neu-isenburg", slug: "neu-isenburg", label: "in Neu-Isenburg" },
      { pfad: "weg-verwaltung-offenbach", slug: "offenbach", label: "in Offenbach" },
      { slug: "sachsenhausen", label: "in Frankfurt-Sachsenhausen" },
    ],
    extraFaq: fa("Dreieich", "in Dreieich"),
  }),

  basis({
    slug: "wiesbaden", ort: "Wiesbaden", ortVoll: "Wiesbaden", h1Ort: "Wiesbaden", stadt: "Wiesbaden",
    eigenwert: "Gestaltungssatzung mit vier Zonen über das gesamte Stadtgebiet, Denkmal-Gesamtanlagen und die neue Stellplatzsatzung von 2026.",
    metaDesc: "WEG-Verwaltung in Wiesbaden: zertifizierter Verwalter (§ 26a WEG) – Gestaltungszonen A bis D, Denkmal-Gesamtanlagen, Stellplatzsatzung 2026.",
    heroLead: "Wiesbaden ist Landeshauptstadt und Kurstadt – von den gewachsenen Kernen in Wiesbaden-Alt und Biebrich über die durchgrünten Villenviertel bis zu den Ortskernen der Vororte.",
    heroSupport: "Die Gestaltungssatzung teilt das Stadtgebiet in vier Zonen; ein Gebäude ohne Zone gibt es praktisch nicht. Wer Fassade, Fenster oder Dach anfasst, braucht den Vorlauf für die Genehmigung schon in der Zeitplanung.",
    s1Kicker: "Baubestand",
    s1Title: "Vier Zonen,<br />ein Stadtgebiet.",
    s1P1:
      "Die Landeshauptstadt beschreibt ihren eigenen Bestand in der Gestaltungssatzung in vier Zonen: die gewachsenen Kernbereiche von Wiesbaden-Alt und Wiesbaden-Biebrich als Zone A, die für Wiesbaden charakteristischen durchgrünten Villen- und Wohnhausviertel in offener Bauweise als Zone B, die Vorortkernbereiche mit ihrem dörflichen Charakter als Zone C und das restliche Stadtgebiet als Zone D – dort nennt die Satzung ausdrücklich die Belange der Stadt als Kurstadt. Ausgenommen sind allein die öffentlichen Straßen; welche Zone für ein Grundstück gilt, ergibt sich aus dem amtlichen Plan zur Satzung.",
    s1P2:
      "Für eine Eigentümergemeinschaft ist das mehr als Stadtgeschichte. In welcher Zone ein Haus liegt und ob es zu einer Denkmal-Gesamtanlage gehört, entscheidet darüber, wie frei die Gemeinschaft über das Äußere beschließen kann und wer vor dem Beschluss gefragt werden muss. Wir klären das zu Beginn der Verwaltung – nicht erst, wenn das Dach undicht ist.",
    s1Bullets: [
      "Gestaltungszone und Denkmalstatus des Gebäudes zu Beginn feststellen und schriftlich festhalten.",
      "Instandhaltungsbedarf nach Baualter planen: Altbau in den Kern- und Villenbereichen anders als Bestand der Nachkriegsjahrzehnte.",
      "Erhaltungsrücklage am konkreten Gebäude ausrichten: In den Villenbereichen treiben Dach, Fenster und Putzfassade den Bedarf, nicht die Wohnfläche.",
      "Genehmigungsfristen in den Versammlungszyklus einplanen – wer im Frühjahr bauen will, beschließt besser im Jahr davor.",
      "Vor einem Ausbau- oder Umnutzungsbeschluss den Bedarf an Stellplätzen und Fahrradabstellplätzen nach der Satzung von 2026 prüfen.",
    ],
    s2Kicker: "Genehmigung und Vorlauf",
    s2Title: "Drei Monate vor<br />dem ersten Handgriff.",
    s2Intro:
      "In Wiesbaden braucht eine Maßnahme am Äußeren oft zwei Freigaben, die nichts miteinander zu tun haben: den Beschluss der Gemeinschaft und die Genehmigung der Behörde. Über einen vollständigen Antrag ist nach dem Hessischen Denkmalschutzgesetz grundsätzlich binnen drei Monaten zu entscheiden. Die Behörde kann die Frist aus wichtigem Grund verlängern – bis Ende 2026 um bis zu drei Monate, ab Januar 2027 um bis zu zwei. Erst mit Ablauf der im Einzelfall geltenden Frist gilt die Genehmigung als erteilt. Die Stadt bittet darum, Anträge mindestens drei Monate vor Baubeginn zu stellen. Für eine Gemeinschaft, die einmal im Jahr zusammenkommt, ist das ein Planungsfaktor und keine Randnotiz.",
    s2Cards: [
      {
        h: "Genehmigung auch ohne Baugenehmigung",
        p: "Bei Kulturdenkmälern und bei Gebäuden in einer Gesamtanlage ist eine denkmalrechtliche Genehmigung nötig, sobald sich das Erscheinungsbild ändert – unabhängig davon, ob das Vorhaben überhaupt eine Baugenehmigung braucht. Die Stadt nennt dafür ausdrücklich Fassadenanstrich, Wärmedämmung, Dacheindeckung, Fensteraustausch und Solaranlagen. Als Gesamtanlagen gelten unter anderem die Innenstadt, die Kuranlagen, die Villengebiete und die historischen Ortskerne der meisten Vororte.",
      },
      {
        h: "Steckersolar trifft Denkmalrecht",
        p: "Seit Oktober 2024 können Eigentümer nach § 20 Abs. 2 Satz 1 Nr. 5 WEG eine angemessene bauliche Veränderung für ein Steckersolargerät verlangen. Über das Ob entscheidet die Gemeinschaft damit nicht mehr frei; über die Durchführung – Montageort, Befestigung, Erscheinungsbild – beschließt sie weiter im Rahmen ordnungsmäßiger Verwaltung, und die Grenzen des § 20 Abs. 4 WEG bleiben. Das Denkmalrecht bleibt davon unberührt: An Gebäuden in einer Gesamtanlage ist vorher eine denkmalrechtliche Genehmigung einzuholen. Wir bereiten beides zusammen vor, statt den Eigentümer zwischen zwei Rechtsgebieten stehen zu lassen.",
      },
      {
        h: "Stellplätze: Satzung von 2026",
        p: "Die Stellplatzsatzung der Landeshauptstadt wurde am 11. Februar 2026 beschlossen, am 13. April 2026 neu gefasst und gilt für das gesamte Stadtgebiet. Nach § 2 Abs. 2 ist bei Änderungen und Nutzungsänderungen der ausgelöste Mehrbedarf an Stellplätzen und an Fahrradabstellplätzen herzustellen. Wichtig für den Altbau: Entsteht durch nachträglichen Dachausbau eines rechtmäßig bestehenden Gebäudes zusätzlicher Wohnraum, erhöht sich die Zahl der notwendigen Kfz-Stellplätze nach § 52 Abs. 1 Satz 2 der Hessischen Bauordnung dadurch nicht – die Fahrradabstellplätze sind gesondert zu prüfen. Eine Ablösung ist auf Antrag möglich, je Kfz-Stellplatz bis zu 33.000 Euro; wer gegen die Stellplatzpflicht des § 2 verstößt, begeht eine Ordnungswidrigkeit mit Geldbuße bis zu 15.000 Euro.",
      },
    ],
    kostenSatz: "Vor dem Angebot klären wir, wie viele Vor-Ort-Termine Ihre Gemeinschaft braucht und wie sie im Honorar berücksichtigt werden – bei rund 40 Kilometern gehört das offen auf den Tisch.",
    wechselSatz: "Beim Wechsel übernehmen wir zuerst die Genehmigungslage: welche Gestaltungszone, welcher Denkmalstatus, welche Anträge noch offen sind. Erst danach Unterlagen, Konten und laufende Vorgänge.",
    leistungenSatz: "In Wiesbaden gehört dazu, Genehmigungsfristen in die Zeitplanung der Versammlung einzurechnen und den Stellplatznachweis bei Ausbauvorhaben früh zu prüfen.",
    nachbarnTitel: "Weitere Einsatzorte im Rhein-Main-Gebiet sind",
    nachbarn: [
      { slug: "sindlingen", label: "Frankfurt-Sindlingen" },
      { slug: "hoechst", label: "Frankfurt-Höchst" },
      { pfad: "weg-verwaltung-eschborn", slug: "eschborn", label: "Eschborn" },
    ],
    extraFaq: {
      q: "Wiesbaden liegt rund 40 Kilometer von Ihrem Büro entfernt – wie funktioniert die Betreuung?",
      a: "Nicht über Fahrzeitversprechen. Unser Büro liegt in der Rhönstraße im Frankfurter Ostend. Eigentümerversammlungen, Objektbegehungen und Termine mit Handwerkern in Wiesbaden finden vor Ort statt und werden als feste Termine geplant, nicht spontan. Unterlagen, Abrechnungen und laufende Vorgänge stehen allen Eigentümern jederzeit im digitalen Eigentümerportal zur Verfügung. Für Arbeiten am Gebäude ziehen wir Betriebe aus Wiesbaden und der näheren Umgebung hinzu.",
    },
  }),
];
