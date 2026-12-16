// Lern- & Prüfungsakademie Dental – zentrale Fachwortdatenbank
// 1000 Fachbegriffe | 10 Themenbereiche | 4 Schwierigkeitsgrade
const fachwoerter = [
  {
    "id": 1,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Approximal",
    "erklaerung": "Dem Nachbarzahn zugewandt.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 2,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Fissur",
    "erklaerung": "Schmale Vertiefung zwischen Erhebungen der Zahnoberfläche.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 3,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Zervikal",
    "erklaerung": "Zum Zahnhals hin gelegen.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 4,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Mesial",
    "erklaerung": "Zur Mitte des Zahnbogens hin gelegen.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 5,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Distal",
    "erklaerung": "Von der Mitte des Zahnbogens weg gelegen.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 6,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Vestibulär",
    "erklaerung": "Zum Mundvorhof hin gelegen.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 7,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Oral",
    "erklaerung": "Zur Mundhöhle hin gelegen.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 8,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Bukkal",
    "erklaerung": "Zur Wange hin gelegen.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 9,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Labial",
    "erklaerung": "Zur Lippe hin gelegen.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 10,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Lingual",
    "erklaerung": "Zur Zunge hin gelegen.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 11,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Palatinal",
    "erklaerung": "Zum Gaumen hin gelegen.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 12,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Okklusal",
    "erklaerung": "Zur Kaufläche hin gelegen.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 13,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Inzisal",
    "erklaerung": "Zur Schneidekante hin gelegen.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 14,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Apikal",
    "erklaerung": "Zur Wurzelspitze hin gelegen.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 15,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Koronal",
    "erklaerung": "Zur Zahnkrone hin gelegen.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 16,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Zahnschmelz",
    "erklaerung": "Hoch mineralisierte äußere Hartsubstanz der Zahnkrone.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 17,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Dentin",
    "erklaerung": "Zahnhartsubstanz unter Schmelz und Wurzelzement.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 18,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Pulpa",
    "erklaerung": "Gefäß- und nervenreiches Weichgewebe im Zahninneren.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 19,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Wurzelzement",
    "erklaerung": "Mineralisiertes Gewebe auf der Zahnwurzel.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 20,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Parodontium",
    "erklaerung": "Zahnhalteapparat aus Gingiva, Wurzelzement, Desmodont und Alveolarknochen.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 21,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Gingiva",
    "erklaerung": "Zahnfleisch als Teil des Zahnhalteapparats.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 22,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Desmodont",
    "erklaerung": "Faserreiches Gewebe zwischen Wurzelzement und Alveolarknochen.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 23,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Alveole",
    "erklaerung": "Knöchernes Zahnfach.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 24,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Alveolarfortsatz",
    "erklaerung": "Zahntragender Knochenabschnitt des Kiefers.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 25,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Zahnkrone",
    "erklaerung": "Anatomischer Zahnabschnitt, der von Schmelz bedeckt ist.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 26,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Zahnhals",
    "erklaerung": "Übergangsbereich zwischen Zahnkrone und Zahnwurzel.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 27,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Zahnwurzel",
    "erklaerung": "Zahnabschnitt, der den Zahn im Zahnhalteapparat verankert.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 28,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Apex",
    "erklaerung": "Spitze der Zahnwurzel.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 29,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Foramen apicale",
    "erklaerung": "Öffnung im Bereich der Wurzelspitze für Gefäße und Nerven.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 30,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Pulpakammer",
    "erklaerung": "Hohlraum für die Kronenpulpa.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 31,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Wurzelkanal",
    "erklaerung": "Hohlraum innerhalb der Wurzel, der Pulpagewebe enthält.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 32,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Höcker",
    "erklaerung": "Erhebung auf der Kaufläche eines Zahnes.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 33,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Randleiste",
    "erklaerung": "Erhabene Begrenzung einer Kaufläche oder oralen Frontzahnfläche.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 34,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Fossa",
    "erklaerung": "Muldenförmige Vertiefung einer Zahnoberfläche.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 35,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Grübchen",
    "erklaerung": "Kleine punktförmige Vertiefung einer Zahnoberfläche.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 36,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Schneidekante",
    "erklaerung": "Schneidender Rand eines Frontzahnes.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 37,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Kontaktfläche",
    "erklaerung": "Bereich der Berührung benachbarter Zähne.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 38,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Äquator",
    "erklaerung": "Linie der größten Umfangswölbung einer Zahnkrone bezogen auf eine Achse.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 39,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Cingulum",
    "erklaerung": "Zervikale Wölbung auf der oralen Fläche eines Frontzahnes.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 40,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Mamelon",
    "erklaerung": "Kleine rundliche Erhebung an der Schneidekante frisch durchgebrochener Schneidezähne.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 41,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Inzisivus",
    "erklaerung": "Schneidezahn zum Abbeißen.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 42,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Caninus",
    "erklaerung": "Eckzahn mit ausgeprägter Kronenspitze.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 43,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Prämolar",
    "erklaerung": "Kleiner Backenzahn zwischen Eckzahn und Molaren.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 44,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Molar",
    "erklaerung": "Großer Backenzahn mit ausgeprägter Kaufläche.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 45,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Dentition",
    "erklaerung": "Zahnbestand beziehungsweise Entwicklung und Durchbruch der Zähne.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 46,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Milchgebiss",
    "erklaerung": "Erste natürliche Bezahnung mit normalerweise 20 Zähnen.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 47,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Bleibendes Gebiss",
    "erklaerung": "Zweite natürliche Bezahnung mit normalerweise bis zu 32 Zähnen.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 48,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "FDI-Zahnschema",
    "erklaerung": "Zweistelliges System zur Kennzeichnung von Quadrant und Zahnposition.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 49,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Quadrant",
    "erklaerung": "Eines der vier Viertel des Ober- und Unterkiefergebisses.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 50,
    "kategorie": "Anatomie und Morphologie",
    "begriff": "Furkation",
    "erklaerung": "Teilungsbereich der Wurzeln eines mehrwurzeligen Zahnes.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 451,
    "kategorie": "Anatomie und Morphologie",
    "schwierigkeit": "Vertiefung",
    "begriff": "Schmelzprisma",
    "erklaerung": "Struktureinheit des Zahnschmelzes aus gebündelten Apatitkristallen."
  },
  {
    "id": 452,
    "kategorie": "Anatomie und Morphologie",
    "schwierigkeit": "Vertiefung",
    "begriff": "Dentinkanälchen",
    "erklaerung": "Mikroskopischer Kanal im Dentin mit Odontoblastenfortsatz oder Gewebsflüssigkeit."
  },
  {
    "id": 453,
    "kategorie": "Anatomie und Morphologie",
    "schwierigkeit": "Vertiefung",
    "begriff": "Odontoblast",
    "erklaerung": "Zelle an der Pulpaoberfläche, die Dentin bildet."
  },
  {
    "id": 454,
    "kategorie": "Anatomie und Morphologie",
    "schwierigkeit": "Vertiefung",
    "begriff": "Ameloblast",
    "erklaerung": "Zelle, die während der Zahnentwicklung Schmelz bildet."
  },
  {
    "id": 455,
    "kategorie": "Anatomie und Morphologie",
    "schwierigkeit": "Vertiefung",
    "begriff": "Zementoblast",
    "erklaerung": "Zelle, die Wurzelzement bildet."
  },
  {
    "id": 456,
    "kategorie": "Anatomie und Morphologie",
    "schwierigkeit": "Vertiefung",
    "begriff": "Prädentin",
    "erklaerung": "Noch nicht mineralisierte organische Vorstufe des Dentins."
  },
  {
    "id": 457,
    "kategorie": "Anatomie und Morphologie",
    "schwierigkeit": "Vertiefung",
    "begriff": "Sekundärdentin",
    "erklaerung": "Nach Abschluss der Wurzelbildung langsam gebildetes Dentin."
  },
  {
    "id": 458,
    "kategorie": "Anatomie und Morphologie",
    "schwierigkeit": "Vertiefung",
    "begriff": "Tertiärdentin",
    "erklaerung": "Als Reaktion auf einen Reiz lokal gebildetes Dentin."
  },
  {
    "id": 459,
    "kategorie": "Anatomie und Morphologie",
    "schwierigkeit": "Vertiefung",
    "begriff": "Schmelz-Zement-Grenze",
    "erklaerung": "Anatomischer Übergang zwischen Kronenschmelz und Wurzelzement."
  },
  {
    "id": 460,
    "kategorie": "Anatomie und Morphologie",
    "schwierigkeit": "Vertiefung",
    "begriff": "Schmelz-Dentin-Grenze",
    "erklaerung": "Grenzfläche zwischen den beiden Hartsubstanzen der Zahnkrone."
  },
  {
    "id": 461,
    "kategorie": "Anatomie und Morphologie",
    "schwierigkeit": "Vertiefung",
    "begriff": "Interdentalpapille",
    "erklaerung": "Zahnfleischanteil im Raum zwischen benachbarten Zähnen."
  },
  {
    "id": 462,
    "kategorie": "Anatomie und Morphologie",
    "schwierigkeit": "Vertiefung",
    "begriff": "Gingivasulkus",
    "erklaerung": "Schmale Furche zwischen Zahnoberfläche und freier Gingiva."
  },
  {
    "id": 463,
    "kategorie": "Anatomie und Morphologie",
    "schwierigkeit": "Vertiefung",
    "begriff": "Mukogingivalgrenze",
    "erklaerung": "Übergang zwischen befestigter Gingiva und beweglicher Alveolarmukosa."
  },
  {
    "id": 464,
    "kategorie": "Anatomie und Morphologie",
    "schwierigkeit": "Vertiefung",
    "begriff": "Lamina dura",
    "erklaerung": "Röntgenologisch dichte Begrenzung des knöchernen Zahnfachs."
  },
  {
    "id": 465,
    "kategorie": "Anatomie und Morphologie",
    "schwierigkeit": "Vertiefung",
    "begriff": "Wurzelstamm",
    "erklaerung": "Wurzelabschnitt zwischen Zahnhals und Wurzelteilung."
  },
  {
    "id": 466,
    "kategorie": "Anatomie und Morphologie",
    "schwierigkeit": "Vertiefung",
    "begriff": "Trifurkation",
    "erklaerung": "Aufteilung eines Wurzelstamms in drei Wurzeln."
  },
  {
    "id": 467,
    "kategorie": "Anatomie und Morphologie",
    "schwierigkeit": "Vertiefung",
    "begriff": "Tuberculum Carabelli",
    "erklaerung": "Zusatzhöcker an der palatinalen Seite des mesiopalatinalen Oberkiefermolarenhöckers."
  },
  {
    "id": 468,
    "kategorie": "Anatomie und Morphologie",
    "schwierigkeit": "Vertiefung",
    "begriff": "Crista obliqua",
    "erklaerung": "Schrägleiste zwischen mesiopalatinalem und distobukkalem Höcker oberer Molaren."
  },
  {
    "id": 469,
    "kategorie": "Anatomie und Morphologie",
    "schwierigkeit": "Vertiefung",
    "begriff": "Crista triangularis",
    "erklaerung": "Vom Höckergipfel zur zentralen Kaufläche verlaufende Dreiecksleiste."
  },
  {
    "id": 470,
    "kategorie": "Anatomie und Morphologie",
    "schwierigkeit": "Vertiefung",
    "begriff": "Marginalfissur",
    "erklaerung": "Entwicklungsfurche, die über eine Randleiste verläuft."
  },
  {
    "id": 471,
    "kategorie": "Anatomie und Morphologie",
    "schwierigkeit": "Vertiefung",
    "begriff": "Hypodontie",
    "erklaerung": "Anlagebedingtes Fehlen einzelner Zähne, üblicherweise ohne Weisheitszähne gezählt."
  },
  {
    "id": 472,
    "kategorie": "Anatomie und Morphologie",
    "schwierigkeit": "Vertiefung",
    "begriff": "Hyperdontie",
    "erklaerung": "Anlage überzähliger Zähne."
  },
  {
    "id": 473,
    "kategorie": "Anatomie und Morphologie",
    "schwierigkeit": "Vertiefung",
    "begriff": "Diastema",
    "erklaerung": "Lücke zwischen zwei benachbarten Zähnen."
  },
  {
    "id": 474,
    "kategorie": "Anatomie und Morphologie",
    "schwierigkeit": "Vertiefung",
    "begriff": "Taurodontismus",
    "erklaerung": "Zahnform mit verlängerter Pulpakammer und nach apikal verlagerter Wurzelteilung."
  },
  {
    "id": 475,
    "kategorie": "Anatomie und Morphologie",
    "schwierigkeit": "Vertiefung",
    "begriff": "Schmelzhypoplasie",
    "erklaerung": "Entwicklungsbedingter quantitativer Mangel an Zahnschmelz."
  },
  {
    "id": 476,
    "kategorie": "Anatomie und Morphologie",
    "schwierigkeit": "Meisterhaft",
    "begriff": "Hunter-Schreger-Bänder",
    "erklaerung": "Optische Streifen durch wechselnde Ausrichtung von Schmelzprismen."
  },
  {
    "id": 477,
    "kategorie": "Anatomie und Morphologie",
    "schwierigkeit": "Meisterhaft",
    "begriff": "Retzius-Streifen",
    "erklaerung": "Wachstumslinien im Zahnschmelz durch periodische Schmelzbildung."
  },
  {
    "id": 478,
    "kategorie": "Anatomie und Morphologie",
    "schwierigkeit": "Meisterhaft",
    "begriff": "Perikymatien",
    "erklaerung": "Feine Oberflächenrillen als äußere Endpunkte von Retzius-Streifen."
  },
  {
    "id": 479,
    "kategorie": "Anatomie und Morphologie",
    "schwierigkeit": "Meisterhaft",
    "begriff": "Tomes-Fortsatz",
    "erklaerung": "Spezialisierter Zellfortsatz des Ameloblasten zur prismatischen Schmelzbildung."
  },
  {
    "id": 480,
    "kategorie": "Anatomie und Morphologie",
    "schwierigkeit": "Meisterhaft",
    "begriff": "Interprismatischer Schmelz",
    "erklaerung": "Schmelz zwischen Prismen mit abweichender Kristallorientierung."
  },
  {
    "id": 481,
    "kategorie": "Anatomie und Morphologie",
    "schwierigkeit": "Meisterhaft",
    "begriff": "Aprismatischer Schmelz",
    "erklaerung": "Schmelzschicht ohne ausgeprägte Prismenstruktur."
  },
  {
    "id": 482,
    "kategorie": "Anatomie und Morphologie",
    "schwierigkeit": "Meisterhaft",
    "begriff": "Schmelzbüschel",
    "erklaerung": "Hypomineralisierte Strukturen, die von der Schmelz-Dentin-Grenze ausgehen."
  },
  {
    "id": 483,
    "kategorie": "Anatomie und Morphologie",
    "schwierigkeit": "Meisterhaft",
    "begriff": "Schmelzlamellen",
    "erklaerung": "Dünne blattartige Strukturen, die von der Schmelzoberfläche in die Tiefe reichen."
  },
  {
    "id": 484,
    "kategorie": "Anatomie und Morphologie",
    "schwierigkeit": "Meisterhaft",
    "begriff": "Schmelzspindeln",
    "erklaerung": "Kurze Einschlüsse von Odontoblastenfortsätzen im Schmelz."
  },
  {
    "id": 485,
    "kategorie": "Anatomie und Morphologie",
    "schwierigkeit": "Meisterhaft",
    "begriff": "Peritubuläres Dentin",
    "erklaerung": "Stark mineralisierte Dentinschicht unmittelbar um Dentinkanälchen."
  },
  {
    "id": 486,
    "kategorie": "Anatomie und Morphologie",
    "schwierigkeit": "Meisterhaft",
    "begriff": "Intertubuläres Dentin",
    "erklaerung": "Kollagenreiche mineralisierte Matrix zwischen Dentinkanälchen."
  },
  {
    "id": 487,
    "kategorie": "Anatomie und Morphologie",
    "schwierigkeit": "Meisterhaft",
    "begriff": "Manteldentin",
    "erklaerung": "Zuerst gebildete äußere Dentinschicht der Zahnkrone."
  },
  {
    "id": 488,
    "kategorie": "Anatomie und Morphologie",
    "schwierigkeit": "Meisterhaft",
    "begriff": "Zirkumpulpales Dentin",
    "erklaerung": "Dentin, das den größten Teil der Hartsubstanz um die Pulpa bildet."
  },
  {
    "id": 489,
    "kategorie": "Anatomie und Morphologie",
    "schwierigkeit": "Meisterhaft",
    "begriff": "Sklerotisches Dentin",
    "erklaerung": "Dentin mit durch Mineralablagerung verengten oder verschlossenen Kanälchen."
  },
  {
    "id": 490,
    "kategorie": "Anatomie und Morphologie",
    "schwierigkeit": "Meisterhaft",
    "begriff": "Interglobuläres Dentin",
    "erklaerung": "Unvollständig mineralisierte Bereiche zwischen Mineralisationskugeln."
  },
  {
    "id": 491,
    "kategorie": "Anatomie und Morphologie",
    "schwierigkeit": "Meisterhaft",
    "begriff": "Von-Ebner-Linien",
    "erklaerung": "Feine periodische Wachstumslinien im Dentin."
  },
  {
    "id": 492,
    "kategorie": "Anatomie und Morphologie",
    "schwierigkeit": "Meisterhaft",
    "begriff": "Tomes-Körnerschicht",
    "erklaerung": "Körnig erscheinende Zone des peripheren Wurzeldentins."
  },
  {
    "id": 493,
    "kategorie": "Anatomie und Morphologie",
    "schwierigkeit": "Meisterhaft",
    "begriff": "Sharpey-Fasern",
    "erklaerung": "In Knochen oder Zement eingebettete Endabschnitte kollagener Haltefasern."
  },
  {
    "id": 494,
    "kategorie": "Anatomie und Morphologie",
    "schwierigkeit": "Meisterhaft",
    "begriff": "Azelluläres Fremdfaserzement",
    "erklaerung": "Wurzelzement ohne Zementozyten mit eingebetteten parodontalen Fasern."
  },
  {
    "id": 495,
    "kategorie": "Anatomie und Morphologie",
    "schwierigkeit": "Meisterhaft",
    "begriff": "Zelluläres Eigenfaserzement",
    "erklaerung": "Zement mit Zementozyten und überwiegend zementeigenen Kollagenfasern."
  },
  {
    "id": 496,
    "kategorie": "Anatomie und Morphologie",
    "schwierigkeit": "Meisterhaft",
    "begriff": "Hertwig-Epithelscheide",
    "erklaerung": "Epithelstruktur, die Form und Entwicklung der Zahnwurzel steuert."
  },
  {
    "id": 497,
    "kategorie": "Anatomie und Morphologie",
    "schwierigkeit": "Meisterhaft",
    "begriff": "Malassez-Epithelreste",
    "erklaerung": "Verbliebene Zellen der Hertwig-Epithelscheide im Desmodont."
  },
  {
    "id": 498,
    "kategorie": "Anatomie und Morphologie",
    "schwierigkeit": "Meisterhaft",
    "begriff": "Junktionalepithel",
    "erklaerung": "Epithel, das die Gingiva an der Zahnoberfläche befestigt."
  },
  {
    "id": 499,
    "kategorie": "Anatomie und Morphologie",
    "schwierigkeit": "Meisterhaft",
    "begriff": "Suprakrestales Gewebeattachment",
    "erklaerung": "Epitheliale und bindegewebige Anheftung oberhalb des Alveolarknochens."
  },
  {
    "id": 500,
    "kategorie": "Anatomie und Morphologie",
    "schwierigkeit": "Meisterhaft",
    "begriff": "Dentinogenesis imperfecta",
    "erklaerung": "Erbliche Störung der Dentinbildung mit veränderter Zahnstruktur."
  },
  {
    "id": 51,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Okklusion",
    "erklaerung": "Kontakt zwischen Zähnen des Ober- und Unterkiefers.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 52,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Artikulation",
    "erklaerung": "Dynamische Zahnkontakte bei Unterkieferbewegungen.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 53,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Protrusion",
    "erklaerung": "Vorwärtsbewegung des Unterkiefers.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 54,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Retrusion",
    "erklaerung": "Rückwärtsbewegung des Unterkiefers.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 55,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Laterotrusion",
    "erklaerung": "Seitwärtsbewegung des Unterkiefers zur Arbeitsseite.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 56,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Mediotrusion",
    "erklaerung": "Bewegung des Kondylus der Gegenseite nach medial.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 57,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Arbeitsseite",
    "erklaerung": "Seite, zu der sich der Unterkiefer bei einer Seitwärtsbewegung bewegt.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 58,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Balanceseite",
    "erklaerung": "Der Arbeitsseite gegenüberliegende Seite.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 59,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Kondylus",
    "erklaerung": "Gelenkkopf des Unterkiefers.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 60,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Diskus articularis",
    "erklaerung": "Faserknorpelige Gelenkscheibe im Kiefergelenk.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 61,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Gelenkgrube",
    "erklaerung": "Vertiefung des Schläfenbeins zur Aufnahme des Unterkiefergelenkkopfes.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 62,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Gelenkbahn",
    "erklaerung": "Bewegungsbahn des Kondylus bei Unterkieferbewegungen.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 63,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Bennett-Winkel",
    "erklaerung": "Winkel zwischen Sagittalrichtung und Bahn des mediotrusiven Kondylus in der Horizontalebene.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 64,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Bennett-Bewegung",
    "erklaerung": "Seitliche Verschiebung des Unterkiefers bei Laterotrusion.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 65,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Interkuspidation",
    "erklaerung": "Verzahnung der Höcker mit den gegenüberliegenden Zahnflächen.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 66,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Maximale Interkuspidation",
    "erklaerung": "Position mit maximaler Verzahnung unabhängig von der Gelenkposition.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 67,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Zentrische Relation",
    "erklaerung": "Gelenkbezogene Referenzposition des Unterkiefers unabhängig von Zahnkontakten.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 68,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Statische Okklusion",
    "erklaerung": "Zahnkontakte ohne Unterkieferbewegung.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 69,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Dynamische Okklusion",
    "erklaerung": "Zahnkontakte während Unterkieferbewegungen.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 70,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Frontzahnführung",
    "erklaerung": "Führung des Unterkiefers durch Frontzahnkontakte.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 71,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Eckzahnführung",
    "erklaerung": "Seitliche Führung durch Eckzahnkontakte mit Entlastung der Seitenzähne.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 72,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Gruppenführung",
    "erklaerung": "Seitliche Führung durch mehrere Zähne der Arbeitsseite.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 73,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Disklusion",
    "erklaerung": "Aufhebung von Zahnkontakten bei einer Bewegung.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 74,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Frühkontakt",
    "erklaerung": "Zahnkontakt, der vor den vorgesehenen weiteren Kontakten eintritt.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 75,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Störkontakt",
    "erklaerung": "Zahnkontakt, der eine vorgesehene Kieferbewegung beeinträchtigt.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 76,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Overjet",
    "erklaerung": "Horizontaler Abstand zwischen oberen und unteren Schneidezähnen.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 77,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Overbite",
    "erklaerung": "Vertikale Überdeckung der unteren durch die oberen Schneidezähne.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 78,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Kreuzbiss",
    "erklaerung": "Umgekehrte transversale oder sagittale Zuordnung antagonistischer Zähne.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 79,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Offener Biss",
    "erklaerung": "Fehlender Zahnkontakt in einem Bereich bei geschlossenem Gebiss.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 80,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Tiefbiss",
    "erklaerung": "Übermäßig große vertikale Frontzahnüberdeckung.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 81,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Kopfbiss",
    "erklaerung": "Schneidekanten- oder Höckerkontakt ohne übliche Überdeckung.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 82,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Spee-Kurve",
    "erklaerung": "Sagittale Krümmung der Okklusionslinie.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 83,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Wilson-Kurve",
    "erklaerung": "Transversale Krümmung der Seitenzahnkauflächen.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 84,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Okklusionsebene",
    "erklaerung": "Gedachte Bezugsebene der Schneidekanten und Kauflächen.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 85,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Ruhelage",
    "erklaerung": "Physiologische Unterkieferhaltung bei entspannter Muskulatur.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 86,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Interokklusalabstand",
    "erklaerung": "Abstand zwischen Zahnreihen bei einer definierten Kieferposition.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 87,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Vertikaldimension",
    "erklaerung": "Vertikaler Abstand zwischen festgelegten Bezugspunkten.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 88,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Artikulator",
    "erklaerung": "Gerät zur Simulation von Kieferbeziehungen und Unterkieferbewegungen.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 89,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Gesichtsbogen",
    "erklaerung": "Hilfsmittel zur Übertragung der Oberkieferlage in einen Artikulator.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 90,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Bissregistrat",
    "erklaerung": "Aufzeichnung einer definierten Kieferrelation.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 91,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Inzisalstift",
    "erklaerung": "Artikulatorbauteil zur Einstellung und Kontrolle der vertikalen Lage.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 92,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Inzisalteller",
    "erklaerung": "Führungsfläche für den Inzisalstift.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 93,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Scharnierachse",
    "erklaerung": "Gedachte Achse einer rotatorischen Unterkieferbewegung.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 94,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Rotation",
    "erklaerung": "Drehbewegung des Unterkiefers um eine Achse.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 95,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Translation",
    "erklaerung": "Gleitende Verschiebung des Unterkiefers beziehungsweise Kondylus.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 96,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Masseter",
    "erklaerung": "Kaumuskel, der vor allem den Unterkiefer anhebt.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 97,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Temporalis",
    "erklaerung": "Kaumuskel, der den Unterkiefer anhebt und teilweise zurückzieht.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 98,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Bruxismus",
    "erklaerung": "Wiederholte Kaumuskelaktivität wie Pressen oder Knirschen.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 99,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Antagonist",
    "erklaerung": "Zahn des Gegenkiefers, der einem Zahn funktionell gegenübersteht.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 100,
    "kategorie": "Kiefer und Funktion",
    "begriff": "Stützhöcker",
    "erklaerung": "Höcker, der wesentlich zur vertikalen Abstützung beiträgt.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 501,
    "kategorie": "Kiefer und Funktion",
    "schwierigkeit": "Aufbau",
    "begriff": "Musculus pterygoideus medialis",
    "erklaerung": "Kaumuskel, der den Unterkiefer anhebt und Seitwärtsbewegungen unterstützt."
  },
  {
    "id": 502,
    "kategorie": "Kiefer und Funktion",
    "schwierigkeit": "Aufbau",
    "begriff": "Musculus pterygoideus lateralis",
    "erklaerung": "Kaumuskel, der Kondylusbewegungen nach vorne und zur Gegenseite unterstützt."
  },
  {
    "id": 503,
    "kategorie": "Kiefer und Funktion",
    "schwierigkeit": "Aufbau",
    "begriff": "Musculus digastricus",
    "erklaerung": "Zweibäuchiger Muskel, der bei fixiertem Zungenbein die Mundöffnung unterstützt."
  },
  {
    "id": 504,
    "kategorie": "Kiefer und Funktion",
    "schwierigkeit": "Aufbau",
    "begriff": "Gelenkkapsel",
    "erklaerung": "Bindegewebige Umhüllung des Kiefergelenks."
  },
  {
    "id": 505,
    "kategorie": "Kiefer und Funktion",
    "schwierigkeit": "Aufbau",
    "begriff": "Tuberculum articulare",
    "erklaerung": "Knöcherne Erhebung vor der Gelenkgrube des Schläfenbeins."
  },
  {
    "id": 506,
    "kategorie": "Kiefer und Funktion",
    "schwierigkeit": "Aufbau",
    "begriff": "Mundöffnung",
    "erklaerung": "Absenken des Unterkiefers durch Dreh- und Gleitbewegungen."
  },
  {
    "id": 507,
    "kategorie": "Kiefer und Funktion",
    "schwierigkeit": "Aufbau",
    "begriff": "Schlussbewegung",
    "erklaerung": "Anheben des Unterkiefers in Richtung Zahnkontakt."
  },
  {
    "id": 508,
    "kategorie": "Kiefer und Funktion",
    "schwierigkeit": "Vertiefung",
    "begriff": "Sagittale Kondylenbahnneigung",
    "erklaerung": "Neigung der Gelenkkopfbewegungsbahn zur sagittalen Bezugsebene im Seitenbild."
  },
  {
    "id": 509,
    "kategorie": "Kiefer und Funktion",
    "schwierigkeit": "Vertiefung",
    "begriff": "Bisshebung",
    "erklaerung": "Gezielte Vergrößerung der vertikalen Kieferrelation."
  },
  {
    "id": 510,
    "kategorie": "Kiefer und Funktion",
    "schwierigkeit": "Vertiefung",
    "begriff": "Christensen-Phänomen",
    "erklaerung": "Dorsale Öffnung zwischen Zahnreihen oder Bisswällen bei Vorschub des Unterkiefers."
  },
  {
    "id": 511,
    "kategorie": "Kiefer und Funktion",
    "schwierigkeit": "Vertiefung",
    "begriff": "Bonwill-Dreieck",
    "erklaerung": "Gedachtes Dreieck zwischen beiden Kondylenzentren und unterem Inzisalpunkt."
  },
  {
    "id": 512,
    "kategorie": "Kiefer und Funktion",
    "schwierigkeit": "Vertiefung",
    "begriff": "Balkwill-Winkel",
    "erklaerung": "Winkel zwischen Bonwill-Dreieck und Okklusionsebene."
  },
  {
    "id": 513,
    "kategorie": "Kiefer und Funktion",
    "schwierigkeit": "Vertiefung",
    "begriff": "Arcon-Artikulator",
    "erklaerung": "Gerät mit Kondylarelementen am Unterteil und Gelenkführungen am Oberteil."
  },
  {
    "id": 514,
    "kategorie": "Kiefer und Funktion",
    "schwierigkeit": "Vertiefung",
    "begriff": "Non-Arcon-Artikulator",
    "erklaerung": "Gerät mit Kondylarelementen am Oberteil und Gelenkführungen am Unterteil."
  },
  {
    "id": 515,
    "kategorie": "Kiefer und Funktion",
    "schwierigkeit": "Vertiefung",
    "begriff": "Bilaterale Balancierung",
    "erklaerung": "Okklusionskonzept mit beidseitigen Kontakten bei Exkursionsbewegungen."
  },
  {
    "id": 516,
    "kategorie": "Kiefer und Funktion",
    "schwierigkeit": "Vertiefung",
    "begriff": "Lingualisierte Okklusion",
    "erklaerung": "Konzept mit bevorzugten Kontakten oberer palatinaler Höcker in unteren Fossae."
  },
  {
    "id": 517,
    "kategorie": "Kiefer und Funktion",
    "schwierigkeit": "Vertiefung",
    "begriff": "Kompensationskurve",
    "erklaerung": "Prothetische Krümmung zur Unterstützung balancierender Kontakte."
  },
  {
    "id": 518,
    "kategorie": "Kiefer und Funktion",
    "schwierigkeit": "Vertiefung",
    "begriff": "Höcker-Fossa-Beziehung",
    "erklaerung": "Zuordnung tragender Höcker zu gegenüberliegenden Kauflächenmulden."
  },
  {
    "id": 519,
    "kategorie": "Kiefer und Funktion",
    "schwierigkeit": "Vertiefung",
    "begriff": "Höcker-Randleisten-Beziehung",
    "erklaerung": "Zuordnung tragender Höcker zu antagonistischen Randleisten."
  },
  {
    "id": 520,
    "kategorie": "Kiefer und Funktion",
    "schwierigkeit": "Vertiefung",
    "begriff": "Freiheit in Zentrik",
    "erklaerung": "Kleiner Bewegungsbereich ohne störende Höckerführung um die zentrale Kontaktposition."
  },
  {
    "id": 521,
    "kategorie": "Kiefer und Funktion",
    "schwierigkeit": "Vertiefung",
    "begriff": "Terminale Scharnierbewegung",
    "erklaerung": "Reine Drehbewegung des Unterkiefers um die terminale Scharnierachse."
  },
  {
    "id": 522,
    "kategorie": "Kiefer und Funktion",
    "schwierigkeit": "Vertiefung",
    "begriff": "Achs-Orbital-Ebene",
    "erklaerung": "Bezugsebene durch Scharnierachspunkte und einen Orbitapunkt."
  },
  {
    "id": 523,
    "kategorie": "Kiefer und Funktion",
    "schwierigkeit": "Vertiefung",
    "begriff": "Camper-Ebene",
    "erklaerung": "Prothetische Bezugsebene anhand der Nasenflügel-Tragus-Linie."
  },
  {
    "id": 524,
    "kategorie": "Kiefer und Funktion",
    "schwierigkeit": "Vertiefung",
    "begriff": "Frankfurter Horizontale",
    "erklaerung": "Anatomische Bezugsebene durch Porion und Orbitale."
  },
  {
    "id": 525,
    "kategorie": "Kiefer und Funktion",
    "schwierigkeit": "Vertiefung",
    "begriff": "Exzentrik",
    "erklaerung": "Unterkieferpositionen außerhalb der zentralen Referenzposition."
  },
  {
    "id": 526,
    "kategorie": "Kiefer und Funktion",
    "schwierigkeit": "Meisterhaft",
    "begriff": "Posselt-Diagramm",
    "erklaerung": "Darstellung der Grenzbewegungen des unteren Inzisalpunktes."
  },
  {
    "id": 527,
    "kategorie": "Kiefer und Funktion",
    "schwierigkeit": "Meisterhaft",
    "begriff": "Immediate Side Shift",
    "erklaerung": "Unmittelbare seitliche Verschiebung des Unterkiefers zu Beginn der Laterotrusion."
  },
  {
    "id": 528,
    "kategorie": "Kiefer und Funktion",
    "schwierigkeit": "Meisterhaft",
    "begriff": "Progressive Side Shift",
    "erklaerung": "Zunehmende seitliche Verschiebung während der Exkursionsbewegung."
  },
  {
    "id": 529,
    "kategorie": "Kiefer und Funktion",
    "schwierigkeit": "Meisterhaft",
    "begriff": "Kinematischer Gesichtsbogen",
    "erklaerung": "Übertragungsgerät zur individuellen Bestimmung der Scharnierachse."
  },
  {
    "id": 530,
    "kategorie": "Kiefer und Funktion",
    "schwierigkeit": "Meisterhaft",
    "begriff": "Axiographie",
    "erklaerung": "Aufzeichnung der Bewegungsbahnen der Kiefergelenkachse."
  },
  {
    "id": 531,
    "kategorie": "Kiefer und Funktion",
    "schwierigkeit": "Meisterhaft",
    "begriff": "Pantographie",
    "erklaerung": "Mehrdimensionale Registrierung von Unterkieferbewegungen über mehrere Schreibebenen."
  },
  {
    "id": 532,
    "kategorie": "Kiefer und Funktion",
    "schwierigkeit": "Meisterhaft",
    "begriff": "Gelenkbahnkrümmung",
    "erklaerung": "Nichtlinearer Verlauf der Kondylenbahn während einer Exkursion."
  },
  {
    "id": 533,
    "kategorie": "Kiefer und Funktion",
    "schwierigkeit": "Meisterhaft",
    "begriff": "Inzisalbahnneigung",
    "erklaerung": "Neigung der durch Frontzahnführung bestimmten Bewegungsbahn des Inzisalpunktes."
  },
  {
    "id": 534,
    "kategorie": "Kiefer und Funktion",
    "schwierigkeit": "Meisterhaft",
    "begriff": "Hanau-Quint",
    "erklaerung": "Fünf Einflussgrößen der balancierten Artikulation in der Totalprothetik."
  },
  {
    "id": 535,
    "kategorie": "Kiefer und Funktion",
    "schwierigkeit": "Meisterhaft",
    "begriff": "Diskusverlagerung mit Reposition",
    "erklaerung": "Verlagerte Gelenkscheibe, die während der Bewegung wieder ihre funktionelle Lage erreicht."
  },
  {
    "id": 536,
    "kategorie": "Kiefer und Funktion",
    "schwierigkeit": "Meisterhaft",
    "begriff": "Diskusverlagerung ohne Reposition",
    "erklaerung": "Verlagerte Gelenkscheibe, die bei Bewegung nicht wieder in ihre funktionelle Lage gelangt."
  },
  {
    "id": 537,
    "kategorie": "Kiefer und Funktion",
    "schwierigkeit": "Meisterhaft",
    "begriff": "Bilaminäre Zone",
    "erklaerung": "Hinterer Diskusansatz mit zwei Gewebelamellen und dazwischenliegendem Gefäßgewebe."
  },
  {
    "id": 538,
    "kategorie": "Kiefer und Funktion",
    "schwierigkeit": "Meisterhaft",
    "begriff": "Synovialflüssigkeit",
    "erklaerung": "Gelenkflüssigkeit zur Schmierung und Versorgung gelenknaher Gewebe."
  },
  {
    "id": 539,
    "kategorie": "Kiefer und Funktion",
    "schwierigkeit": "Meisterhaft",
    "begriff": "Diskokondylärer Komplex",
    "erklaerung": "Funktionelle Einheit aus Gelenkscheibe und Unterkiefergelenkkopf."
  },
  {
    "id": 540,
    "kategorie": "Kiefer und Funktion",
    "schwierigkeit": "Meisterhaft",
    "begriff": "Oberes Gelenkkompartiment",
    "erklaerung": "Gelenkraum zwischen Diskus und Schläfenbein, vorwiegend für Gleitbewegungen."
  },
  {
    "id": 541,
    "kategorie": "Kiefer und Funktion",
    "schwierigkeit": "Meisterhaft",
    "begriff": "Unteres Gelenkkompartiment",
    "erklaerung": "Gelenkraum zwischen Diskus und Kondylus, vorwiegend für Drehbewegungen."
  },
  {
    "id": 542,
    "kategorie": "Kiefer und Funktion",
    "schwierigkeit": "Meisterhaft",
    "begriff": "Propriozeption",
    "erklaerung": "Wahrnehmung von Stellung, Bewegung und Kraft des eigenen Bewegungsapparats."
  },
  {
    "id": 543,
    "kategorie": "Kiefer und Funktion",
    "schwierigkeit": "Meisterhaft",
    "begriff": "Periodontale Mechanorezeption",
    "erklaerung": "Erfassung mechanischer Zahnbelastungen durch Rezeptoren im Zahnhalteapparat."
  },
  {
    "id": 544,
    "kategorie": "Kiefer und Funktion",
    "schwierigkeit": "Meisterhaft",
    "begriff": "Masseterreflex",
    "erklaerung": "Dehnungsreflex der Kieferschließmuskulatur."
  },
  {
    "id": 545,
    "kategorie": "Kiefer und Funktion",
    "schwierigkeit": "Meisterhaft",
    "begriff": "Reziproke Hemmung",
    "erklaerung": "Neuronale Hemmung antagonistischer Muskeln bei Aktivierung eines Agonisten."
  },
  {
    "id": 546,
    "kategorie": "Kiefer und Funktion",
    "schwierigkeit": "Meisterhaft",
    "begriff": "Elektromyographie",
    "erklaerung": "Messung elektrischer Aktivität der Muskulatur."
  },
  {
    "id": 547,
    "kategorie": "Kiefer und Funktion",
    "schwierigkeit": "Meisterhaft",
    "begriff": "Kondyläre Distraktion",
    "erklaerung": "Vergrößerung des Abstands zwischen Gelenkkopf und gelenkseitiger Gegenfläche."
  },
  {
    "id": 548,
    "kategorie": "Kiefer und Funktion",
    "schwierigkeit": "Meisterhaft",
    "begriff": "Kondyläre Kompression",
    "erklaerung": "Druckbelastung der Gewebe zwischen Gelenkkopf und Gelenkfläche."
  },
  {
    "id": 549,
    "kategorie": "Kiefer und Funktion",
    "schwierigkeit": "Meisterhaft",
    "begriff": "Neuromuskuläre Koordination",
    "erklaerung": "Abgestimmte neuronale Steuerung des Zusammenspiels mehrerer Muskeln."
  },
  {
    "id": 550,
    "kategorie": "Kiefer und Funktion",
    "schwierigkeit": "Meisterhaft",
    "begriff": "Okklusale Kraftverteilung",
    "erklaerung": "Räumliche Verteilung der bei Zahnkontakten übertragenen Kräfte."
  },
  {
    "id": 101,
    "kategorie": "Werkstoffkunde",
    "begriff": "Zirkonoxid",
    "erklaerung": "Oxidkeramik auf Basis von Zirkoniumdioxid für dentale Restaurationen.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 102,
    "kategorie": "Werkstoffkunde",
    "begriff": "Lithiumdisilikat",
    "erklaerung": "Glaskeramik mit Lithiumdisilikatkristallen.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 103,
    "kategorie": "Werkstoffkunde",
    "begriff": "Elastizitätsmodul",
    "erklaerung": "Kennwert für die Steifigkeit eines Werkstoffs bei elastischer Verformung.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 104,
    "kategorie": "Werkstoffkunde",
    "begriff": "Oxidkeramik",
    "erklaerung": "Keramik, deren wesentliche Bestandteile Metalloxide sind.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 105,
    "kategorie": "Werkstoffkunde",
    "begriff": "Glaskeramik",
    "erklaerung": "Werkstoff mit kristallinen Phasen in einer glasigen Matrix.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 106,
    "kategorie": "Werkstoffkunde",
    "begriff": "Feldspatkeramik",
    "erklaerung": "Dental verwendete silikatische Keramik auf Feldspatbasis.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 107,
    "kategorie": "Werkstoffkunde",
    "begriff": "Aluminiumoxid",
    "erklaerung": "Oxidkeramischer Werkstoff mit hoher Härte.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 108,
    "kategorie": "Werkstoffkunde",
    "begriff": "Yttriumoxid",
    "erklaerung": "Stabilisierender Zusatz in vielen dentalen Zirkonoxidkeramiken.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 109,
    "kategorie": "Werkstoffkunde",
    "begriff": "PMMA",
    "erklaerung": "Polymethylmethacrylat, ein Kunststoff etwa für Prothesenbasen.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 110,
    "kategorie": "Werkstoffkunde",
    "begriff": "Komposit",
    "erklaerung": "Verbundwerkstoff aus organischer Matrix und anorganischen Füllstoffen.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 111,
    "kategorie": "Werkstoffkunde",
    "begriff": "Polymer",
    "erklaerung": "Makromolekularer Werkstoff aus wiederkehrenden Bausteinen.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 112,
    "kategorie": "Werkstoffkunde",
    "begriff": "Monomer",
    "erklaerung": "Kleines Molekül, das an einer Polymerbildung teilnehmen kann.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 113,
    "kategorie": "Werkstoffkunde",
    "begriff": "Polymerisation",
    "erklaerung": "Chemische Verknüpfung von Monomeren zu Polymeren.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 114,
    "kategorie": "Werkstoffkunde",
    "begriff": "Vernetzung",
    "erklaerung": "Chemische Verbindung von Polymerketten zu einem Netzwerk.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 115,
    "kategorie": "Werkstoffkunde",
    "begriff": "Thermoplast",
    "erklaerung": "Kunststoff, der bei Erwärmung erweicht und wieder formbar wird.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 116,
    "kategorie": "Werkstoffkunde",
    "begriff": "Duroplast",
    "erklaerung": "Vernetzter Kunststoff, der nach dem Aushärten nicht schmelzbar umformbar ist.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 117,
    "kategorie": "Werkstoffkunde",
    "begriff": "Elastomer",
    "erklaerung": "Vernetzter Kunststoff mit ausgeprägter reversibler Dehnbarkeit.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 118,
    "kategorie": "Werkstoffkunde",
    "begriff": "Legierung",
    "erklaerung": "Metallischer Werkstoff aus mindestens zwei chemischen Elementen.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 119,
    "kategorie": "Werkstoffkunde",
    "begriff": "Kobalt-Chrom",
    "erklaerung": "Legierungssystem für zahlreiche metallische Dentalgerüste.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 120,
    "kategorie": "Werkstoffkunde",
    "begriff": "Titan",
    "erklaerung": "Metall mit geringer Dichte und guter Korrosionsbeständigkeit.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 121,
    "kategorie": "Werkstoffkunde",
    "begriff": "Edelmetall",
    "erklaerung": "Metall mit vergleichsweise geringer chemischer Reaktivität.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 122,
    "kategorie": "Werkstoffkunde",
    "begriff": "Korrosion",
    "erklaerung": "Werkstoffschädigung durch chemische oder elektrochemische Wechselwirkung.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 123,
    "kategorie": "Werkstoffkunde",
    "begriff": "Passivierung",
    "erklaerung": "Bildung einer schützenden Oberflächenschicht, die Korrosion hemmt.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 124,
    "kategorie": "Werkstoffkunde",
    "begriff": "Härte",
    "erklaerung": "Widerstand gegen das Eindringen eines anderen Körpers.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 125,
    "kategorie": "Werkstoffkunde",
    "begriff": "Biegefestigkeit",
    "erklaerung": "Maximale Biegespannung, die ein Werkstoff im definierten Versuch erträgt.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 126,
    "kategorie": "Werkstoffkunde",
    "begriff": "Zugfestigkeit",
    "erklaerung": "Maximale technische Zugspannung im Zugversuch.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 127,
    "kategorie": "Werkstoffkunde",
    "begriff": "Druckfestigkeit",
    "erklaerung": "Widerstand gegen Versagen unter Druckbeanspruchung.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 128,
    "kategorie": "Werkstoffkunde",
    "begriff": "Bruchzähigkeit",
    "erklaerung": "Widerstand gegen die Ausbreitung eines vorhandenen Risses.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 129,
    "kategorie": "Werkstoffkunde",
    "begriff": "Duktilität",
    "erklaerung": "Fähigkeit zur plastischen Verformung vor dem Bruch.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 130,
    "kategorie": "Werkstoffkunde",
    "begriff": "Sprödigkeit",
    "erklaerung": "Neigung zum Bruch bei geringer plastischer Verformung.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 131,
    "kategorie": "Werkstoffkunde",
    "begriff": "Elastizität",
    "erklaerung": "Fähigkeit zur reversiblen Verformung.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 132,
    "kategorie": "Werkstoffkunde",
    "begriff": "Plastizität",
    "erklaerung": "Fähigkeit zur bleibenden Verformung.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 133,
    "kategorie": "Werkstoffkunde",
    "begriff": "Ermüdung",
    "erklaerung": "Schädigung eines Werkstoffs durch wiederholte Beanspruchung.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 134,
    "kategorie": "Werkstoffkunde",
    "begriff": "Abrasion",
    "erklaerung": "Mechanischer Materialabtrag durch Reibung oder abrasive Partikel.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 135,
    "kategorie": "Werkstoffkunde",
    "begriff": "Dichte",
    "erklaerung": "Masse pro Volumeneinheit.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 136,
    "kategorie": "Werkstoffkunde",
    "begriff": "Porosität",
    "erklaerung": "Anteil von Hohlräumen am Werkstoffvolumen.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 137,
    "kategorie": "Werkstoffkunde",
    "begriff": "Wärmeausdehnungskoeffizient",
    "erklaerung": "Kennwert für die relative Längenänderung je Temperaturänderung.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 138,
    "kategorie": "Werkstoffkunde",
    "begriff": "Wärmeleitfähigkeit",
    "erklaerung": "Kennwert für den Wärmetransport durch einen Werkstoff.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 139,
    "kategorie": "Werkstoffkunde",
    "begriff": "Schmelzintervall",
    "erklaerung": "Temperaturbereich zwischen Beginn und Ende des Schmelzens einer Legierung.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 140,
    "kategorie": "Werkstoffkunde",
    "begriff": "Solidus",
    "erklaerung": "Temperaturgrenze, unterhalb derer eine Legierung vollständig fest ist.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 141,
    "kategorie": "Werkstoffkunde",
    "begriff": "Liquidus",
    "erklaerung": "Temperaturgrenze, oberhalb derer eine Legierung vollständig flüssig ist.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 142,
    "kategorie": "Werkstoffkunde",
    "begriff": "Biokompatibilität",
    "erklaerung": "Verträglichkeit eines Werkstoffs im vorgesehenen biologischen Anwendungskontext.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 143,
    "kategorie": "Werkstoffkunde",
    "begriff": "Hydrophilie",
    "erklaerung": "Neigung einer Oberfläche oder Substanz zur Wechselwirkung mit Wasser.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 144,
    "kategorie": "Werkstoffkunde",
    "begriff": "Hydrophobie",
    "erklaerung": "Geringe Affinität einer Oberfläche oder Substanz zu Wasser.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 145,
    "kategorie": "Werkstoffkunde",
    "begriff": "Benetzbarkeit",
    "erklaerung": "Fähigkeit einer Flüssigkeit, sich auf einer Oberfläche auszubreiten.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 146,
    "kategorie": "Werkstoffkunde",
    "begriff": "Viskosität",
    "erklaerung": "Maß für den Fließwiderstand eines Fluids.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 147,
    "kategorie": "Werkstoffkunde",
    "begriff": "Thixotropie",
    "erklaerung": "Zeitabhängige Abnahme der Viskosität unter Scherung mit Erholung in Ruhe.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 148,
    "kategorie": "Werkstoffkunde",
    "begriff": "Gips",
    "erklaerung": "Calciumsulfatbasierter Werkstoff zur Herstellung dentaler Modelle.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 149,
    "kategorie": "Werkstoffkunde",
    "begriff": "Alginat",
    "erklaerung": "Irreversibles Hydrokolloid für dentale Abformungen.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 150,
    "kategorie": "Werkstoffkunde",
    "begriff": "Silikon",
    "erklaerung": "Polymerwerkstoff auf Siloxanbasis, etwa für elastische Abformmaterialien.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 551,
    "kategorie": "Werkstoffkunde",
    "begriff": "Metall",
    "erklaerung": "Werkstoff mit metallischer Bindung und typischer elektrischer Leitfähigkeit.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 552,
    "kategorie": "Werkstoffkunde",
    "begriff": "Keramik",
    "erklaerung": "Anorganischer, nichtmetallischer Werkstoff, meist durch Wärmebehandlung hergestellt.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 553,
    "kategorie": "Werkstoffkunde",
    "begriff": "Kunststoff",
    "erklaerung": "Werkstoff, dessen Hauptbestandteil aus Polymeren besteht.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 554,
    "kategorie": "Werkstoffkunde",
    "begriff": "Modellierwachs",
    "erklaerung": "Thermisch formbarer Werkstoff für zahntechnische Modellationen.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 555,
    "kategorie": "Werkstoffkunde",
    "begriff": "Gold",
    "erklaerung": "Edelmetall, das Bestandteil dentaler Legierungen sein kann.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 556,
    "kategorie": "Werkstoffkunde",
    "begriff": "Silber",
    "erklaerung": "Metall mit hoher elektrischer Leitfähigkeit, auch Legierungsbestandteil.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 557,
    "kategorie": "Werkstoffkunde",
    "begriff": "Kupfer",
    "erklaerung": "Metall, das unter anderem zur Festigkeitssteigerung in Goldlegierungen eingesetzt wird.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 558,
    "kategorie": "Werkstoffkunde",
    "begriff": "Füllstoff",
    "erklaerung": "Zusatzstoff zur Veränderung von Eigenschaften einer Werkstoffmatrix.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 559,
    "kategorie": "Werkstoffkunde",
    "begriff": "Pigment",
    "erklaerung": "Unlöslicher farbgebender Stoff in einem Werkstoff.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 560,
    "kategorie": "Werkstoffkunde",
    "begriff": "Hartgips",
    "erklaerung": "Dentalgips auf Basis von Alpha-Calciumsulfat-Halbhydrat für Arbeitsmodelle.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 561,
    "kategorie": "Werkstoffkunde",
    "begriff": "Superhartgips",
    "erklaerung": "Dentalgips mit hoher Festigkeit für präzise Arbeitsmodelle.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 562,
    "kategorie": "Werkstoffkunde",
    "begriff": "Polyether",
    "erklaerung": "Polymer mit Ethergruppen, unter anderem Basis elastischer Abformmaterialien.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 563,
    "kategorie": "Werkstoffkunde",
    "begriff": "A-Silikon",
    "erklaerung": "Abformmaterial, das durch Additionsvernetzung aushärtet.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 564,
    "kategorie": "Werkstoffkunde",
    "begriff": "K-Silikon",
    "erklaerung": "Abformmaterial, das durch Kondensationsvernetzung aushärtet.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 565,
    "kategorie": "Werkstoffkunde",
    "begriff": "Initiator",
    "erklaerung": "Stoff, der die Bildung reaktiver Teilchen für eine Polymerisation auslöst.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 566,
    "kategorie": "Werkstoffkunde",
    "begriff": "Inhibitor",
    "erklaerung": "Stoff, der eine chemische Reaktion hemmt oder verzögert.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 567,
    "kategorie": "Werkstoffkunde",
    "begriff": "Matrix",
    "erklaerung": "Kontinuierliche Phase, in die weitere Werkstoffbestandteile eingebettet sind.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 568,
    "kategorie": "Werkstoffkunde",
    "begriff": "Leuzit",
    "erklaerung": "Kalium-Aluminium-Silikat-Kristallphase in bestimmten Dentalkeramiken.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 569,
    "kategorie": "Werkstoffkunde",
    "begriff": "PEEK",
    "erklaerung": "Polyetheretherketon, ein thermoplastischer Hochleistungskunststoff.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 570,
    "kategorie": "Werkstoffkunde",
    "begriff": "Adhäsion",
    "erklaerung": "Haftung zwischen den Oberflächen unterschiedlicher Stoffe.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 571,
    "kategorie": "Werkstoffkunde",
    "begriff": "Kohäsion",
    "erklaerung": "Innerer Zusammenhalt eines Stoffes.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 572,
    "kategorie": "Werkstoffkunde",
    "begriff": "Restmonomer",
    "erklaerung": "Nach der Polymerisation verbleibender nicht umgesetzter Monomeranteil.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 573,
    "kategorie": "Werkstoffkunde",
    "begriff": "Polymerisationsschrumpfung",
    "erklaerung": "Volumenabnahme bei der chemischen Umwandlung von Monomeren zu Polymeren.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 574,
    "kategorie": "Werkstoffkunde",
    "begriff": "Glasübergangstemperatur",
    "erklaerung": "Temperaturbereich des Übergangs amorpher Polymeranteile vom glasigen zum weicheren Zustand.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 575,
    "kategorie": "Werkstoffkunde",
    "begriff": "Dehngrenze",
    "erklaerung": "Spannung bei einer festgelegten bleibenden Dehnung im Zugversuch.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 576,
    "kategorie": "Werkstoffkunde",
    "begriff": "Umwandlungsverstärkung",
    "erklaerung": "Risshemmung durch lokale tetragonal-monokline Phasenumwandlung im Zirkonoxid.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 577,
    "kategorie": "Werkstoffkunde",
    "begriff": "Hydrothermale Alterung",
    "erklaerung": "Feuchtigkeitsbedingte Phasenumwandlung und mögliche Degradation von Zirkonoxid.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 578,
    "kategorie": "Werkstoffkunde",
    "begriff": "Subkritisches Risswachstum",
    "erklaerung": "Langsame Rissausbreitung unterhalb der kritischen Bruchbeanspruchung.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 579,
    "kategorie": "Werkstoffkunde",
    "begriff": "Viskoelastizität",
    "erklaerung": "Zeitabhängiges Verformungsverhalten mit elastischen und viskosen Anteilen.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 580,
    "kategorie": "Werkstoffkunde",
    "begriff": "Spannungsrisskorrosion",
    "erklaerung": "Rissbildung durch gemeinsames Wirken von Zugspannung und korrosivem Medium.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 581,
    "kategorie": "Werkstoffkunde",
    "begriff": "Hall-Petch-Beziehung",
    "erklaerung": "Zusammenhang zwischen kleinerer Korngröße und höherer Fließspannung vieler Metalle.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 582,
    "kategorie": "Werkstoffkunde",
    "begriff": "Versetzungsbewegung",
    "erklaerung": "Wanderung linienförmiger Gitterfehler als Mechanismus plastischer Verformung.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 583,
    "kategorie": "Werkstoffkunde",
    "begriff": "Mischkristallhärtung",
    "erklaerung": "Festigkeitssteigerung durch Fremdatome, die Versetzungsbewegungen behindern.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 584,
    "kategorie": "Werkstoffkunde",
    "begriff": "Ausscheidungshärtung",
    "erklaerung": "Festigkeitssteigerung durch fein verteilte Ausscheidungen im Metallgefüge.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 585,
    "kategorie": "Werkstoffkunde",
    "begriff": "Rekristallisation",
    "erklaerung": "Neubildung weitgehend unverformter Körner nach plastischer Verformung und Erwärmung.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 586,
    "kategorie": "Werkstoffkunde",
    "begriff": "Korngrenzendiffusion",
    "erklaerung": "Atomtransport entlang der Grenzflächen benachbarter Kristallkörner.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 587,
    "kategorie": "Werkstoffkunde",
    "begriff": "Eutektikum",
    "erklaerung": "Gefüge aus Phasen, die bei eutektischer Zusammensetzung gemeinsam aus der Schmelze entstehen.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 588,
    "kategorie": "Werkstoffkunde",
    "begriff": "Peritektische Reaktion",
    "erklaerung": "Umwandlung einer Schmelze und einer festen Phase in eine andere feste Phase.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 589,
    "kategorie": "Werkstoffkunde",
    "begriff": "Sauerstoffleerstellen",
    "erklaerung": "Unbesetzte Sauerstoff-Gitterplätze, etwa durch Dotierung von Zirkonoxid.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 590,
    "kategorie": "Werkstoffkunde",
    "begriff": "Metastabilität",
    "erklaerung": "Bestand eines Zustands außerhalb des thermodynamisch stabilsten Gleichgewichts.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 591,
    "kategorie": "Werkstoffkunde",
    "begriff": "Rissspitzenabschirmung",
    "erklaerung": "Verringerung der wirksamen Rissspitzenbeanspruchung durch lokale Mechanismen.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 592,
    "kategorie": "Werkstoffkunde",
    "begriff": "Weibull-Modul",
    "erklaerung": "Parameter zur Beschreibung der Streuung von Festigkeitswerten spröder Werkstoffe.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 593,
    "kategorie": "Werkstoffkunde",
    "begriff": "Spannungsintensitätsfaktor",
    "erklaerung": "Kennwert der lokalen Spannungsfeldstärke an einer Rissspitze.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 594,
    "kategorie": "Werkstoffkunde",
    "begriff": "Griffith-Kriterium",
    "erklaerung": "Bruchbedingung auf Basis der Energiebilanz bei Rissausbreitung.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 595,
    "kategorie": "Werkstoffkunde",
    "begriff": "Kriechen",
    "erklaerung": "Zeitabhängige Verformung unter anhaltender mechanischer Belastung.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 596,
    "kategorie": "Werkstoffkunde",
    "begriff": "Spannungsrelaxation",
    "erklaerung": "Zeitabhängiger Spannungsabbau bei konstant gehaltener Verformung.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 597,
    "kategorie": "Werkstoffkunde",
    "begriff": "Galvanische Korrosion",
    "erklaerung": "Elektrochemische Korrosion durch gekoppelte Werkstoffe in einem Elektrolyten.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 598,
    "kategorie": "Werkstoffkunde",
    "begriff": "Lochkorrosion",
    "erklaerung": "Lokal begrenzter Korrosionsangriff mit vertieften Materialschäden.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 599,
    "kategorie": "Werkstoffkunde",
    "begriff": "Silan-Kopplungsmechanismus",
    "erklaerung": "Chemische Anbindung geeigneter Silane an anorganische Oberflächen und organische Matrix.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 600,
    "kategorie": "Werkstoffkunde",
    "begriff": "Sauerstoffinhibitionsschicht",
    "erklaerung": "Oberflächenzone mit verminderter radikalischer Polymerisation durch Luftsauerstoff.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 151,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Sintern",
    "erklaerung": "Thermische Verdichtung von Partikeln ohne vollständiges Aufschmelzen des Werkstücks.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 152,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Kristallisation",
    "erklaerung": "Bildung oder Weiterentwicklung kristalliner Strukturen.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 153,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Politur",
    "erklaerung": "Oberflächenbearbeitung zur Verringerung der Rauigkeit.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 154,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Modellation",
    "erklaerung": "Gestaltung der vorgesehenen Form eines Werkstücks.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 155,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Aufwachsen",
    "erklaerung": "Formgebung durch gezielten Auftrag von Wachs.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 156,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Einbetten",
    "erklaerung": "Umschließen eines Modells mit einer geeigneten Einbettmasse.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 157,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Auswachsen",
    "erklaerung": "Entfernung des Wachses aus einer Einbettform durch Erwärmung.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 158,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Vorwärmen",
    "erklaerung": "Kontrollierte Erwärmung einer Form oder eines Werkstücks vor dem nächsten Prozess.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 159,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Gießen",
    "erklaerung": "Formgebung durch Einbringen einer Schmelze in eine Form.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 160,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Pressen",
    "erklaerung": "Formgebung eines geeigneten Werkstoffs durch Druck.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 161,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Ausbetten",
    "erklaerung": "Entfernung der Einbettmasse vom gefertigten Werkstück.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 162,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Gusskanal",
    "erklaerung": "Kanal zur Zuführung der Schmelze in die Gussform.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 163,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Presskanal",
    "erklaerung": "Kanal zur Zuführung des Pressmaterials in die Form.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 164,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Muffel",
    "erklaerung": "Behälter beziehungsweise Formkörper für Einbettmasse beim Guss- oder Pressverfahren.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 165,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Einbettmasse",
    "erklaerung": "Hitzebeständiger Formwerkstoff für Guss- oder Pressverfahren.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 166,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Expansion",
    "erklaerung": "Volumenzunahme oder Längenzunahme eines Werkstoffs.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 167,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Schwindung",
    "erklaerung": "Abnahme von Abmessungen während eines Verarbeitungsprozesses.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 168,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Fräsen",
    "erklaerung": "Spanende Formgebung mit rotierendem Werkzeug.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 169,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Schleifen",
    "erklaerung": "Materialabtrag mit abrasiven Körnern.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 170,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Trennen",
    "erklaerung": "Durchteilen eines Werkstücks oder Abtrennen von Material.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 171,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Entgraten",
    "erklaerung": "Entfernen scharfkantiger Materialüberstände.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 172,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Sandstrahlen",
    "erklaerung": "Oberflächenbearbeitung durch beschleunigte Strahlpartikel.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 173,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Reinigung",
    "erklaerung": "Entfernung unerwünschter Verunreinigungen von Oberflächen.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 174,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Ätzen",
    "erklaerung": "Chemische Veränderung einer Oberfläche durch ein geeignetes Ätzmittel.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 175,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Silanisieren",
    "erklaerung": "Aufbringen eines Silanhaftvermittlers auf geeignete Oberflächen.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 176,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Konditionieren",
    "erklaerung": "Gezielte Vorbereitung einer Oberfläche für einen Folgeprozess.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 177,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Verblenden",
    "erklaerung": "Aufbringen einer ästhetischen Werkstoffschicht auf ein Gerüst.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 178,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Schichten",
    "erklaerung": "Aufbau einer Restauration durch aufeinanderfolgende Materiallagen.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 179,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Keramikbrand",
    "erklaerung": "Thermische Behandlung keramischer Massen nach einem Brennprogramm.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 180,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Glasurbrand",
    "erklaerung": "Brand zur Ausbildung einer geeigneten keramischen Oberflächenschicht.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 181,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Malfarbenbrand",
    "erklaerung": "Thermische Fixierung geeigneter keramischer Charakterisierungsfarben.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 182,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Washbrand",
    "erklaerung": "Erster dünner keramischer Auftrag mit anschließendem Brand gemäß Systemvorgabe.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 183,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Opakerbrand",
    "erklaerung": "Brand einer deckenden keramischen Schicht auf einem geeigneten Gerüst.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 184,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Brenntemperatur",
    "erklaerung": "Vorgesehene Temperatur eines keramischen Brennprozesses.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 185,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Haltezeit",
    "erklaerung": "Dauer, während der eine festgelegte Prozesstemperatur gehalten wird.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 186,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Aufheizrate",
    "erklaerung": "Temperaturanstieg pro Zeiteinheit.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 187,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Abkühlrate",
    "erklaerung": "Temperaturabnahme pro Zeiteinheit.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 188,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Vakuumbrand",
    "erklaerung": "Keramikbrand unter zeitweise reduziertem Umgebungsdruck.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 189,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Löten",
    "erklaerung": "Fügen metallischer Werkstücke mithilfe eines schmelzenden Zusatzwerkstoffs.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 190,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Schweißen",
    "erklaerung": "Fügen von Werkstoffen durch Wärme oder Druck mit oder ohne Zusatzwerkstoff.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 191,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Laserschweißen",
    "erklaerung": "Schweißverfahren mit konzentrierter Laserenergie.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 192,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Kleben",
    "erklaerung": "Fügen von Werkstücken mithilfe eines Klebstoffs.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 193,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Lichthärtung",
    "erklaerung": "Aushärtung eines geeigneten Materials durch Lichtinitiierung.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 194,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Drucktopf",
    "erklaerung": "Gerät zur Verarbeitung geeigneter Kunststoffe unter kontrolliertem Überdruck.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 195,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Duplieren",
    "erklaerung": "Herstellung einer Kopie eines vorhandenen Modells.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 196,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Sockeln",
    "erklaerung": "Herstellung einer stabilen Basis für ein Modell.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 197,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Sägemodell",
    "erklaerung": "Arbeitsmodell mit herausnehmbaren segmentierten Zahnstümpfen.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 198,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Stumpflack",
    "erklaerung": "Lack zur gezielten Erzeugung eines Abstandes auf einem Modellstumpf.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 199,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Wachsgerüst",
    "erklaerung": "Modellierte Wachsform als Vorstufe eines Guss- oder Presswerkstücks.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 200,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Endbearbeitung",
    "erklaerung": "Letzte formgebende und oberflächenbezogene Arbeitsschritte vor der Kontrolle.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 601,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Anmischen",
    "erklaerung": "Vermengen von Pulver und Flüssigkeit zu einer verarbeitbaren Masse.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 602,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Ausgießen",
    "erklaerung": "Füllen einer Abformung mit Modellwerkstoff.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 603,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Abheben",
    "erklaerung": "Trennen des erhärteten Modells von der Abformung.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 604,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Wachsmesser",
    "erklaerung": "Instrument zum Formen und Abtragen von Modellierwachs.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 605,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Polierbürste",
    "erklaerung": "Rotierendes Werkzeug zum Auftragen von Poliermitteln und Glätten.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 606,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Dublierform",
    "erklaerung": "Negativform zur Herstellung einer Modellkopie.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 607,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Gusskegel",
    "erklaerung": "Trichterförmiger Bereich zum Einleiten der Schmelze in das Kanalsystem.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 608,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Vorpolitur",
    "erklaerung": "Glätten der Oberfläche vor der abschließenden Hochglanzbearbeitung.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 609,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Gipsisolierung",
    "erklaerung": "Trennschicht zur Vermeidung des Haftens zweier Gipsflächen.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 610,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Brenngutträger",
    "erklaerung": "Unterlage zur Aufnahme von Restaurationen während des Keramikbrands.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 611,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Vakuumanmischen",
    "erklaerung": "Mischen unter vermindertem Druck zur Reduzierung eingeschlossener Luft.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 612,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Rütteln",
    "erklaerung": "Einbringen von Schwingungen zur Unterstützung des blasenarmen Ausgießens.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 613,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Wachsentspannung",
    "erklaerung": "Abbau innerer Spannungen im Wachs, der Formänderungen verursachen kann.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 614,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Gussreservoir",
    "erklaerung": "Zusätzlicher Schmelzevorrat zur Speisung des erstarrenden Gussobjekts.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 615,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Schleuderguss",
    "erklaerung": "Gießverfahren, bei dem Zentrifugalkraft die Schmelze in die Form befördert.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 616,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Vakuumdruckguss",
    "erklaerung": "Gießverfahren mit Druckdifferenz zur Füllung der Gussform.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 617,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Pressstempel",
    "erklaerung": "Bauteil, das erhitzte Presskeramik in die Muffelform drückt.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 618,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Reaktionsschicht",
    "erklaerung": "Durch chemische Wechselwirkung beim Herstellungsprozess entstandene Oberflächenschicht.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 619,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Sinterstütze",
    "erklaerung": "Hilfskonstruktion zur Unterstützung eines Werkstücks während des Sinterns.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 620,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Brennstütze",
    "erklaerung": "Temperaturbeständige Unterstützung einer Restauration beim Brand.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 621,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Korrekturbrand",
    "erklaerung": "Zusätzlicher Keramikbrand zur gezielten Form- oder Farbanpassung.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 622,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Schrumpfungsausgleich",
    "erklaerung": "Berücksichtigung fertigungsbedingter Volumen- oder Maßabnahmen.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 623,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Strahldruck",
    "erklaerung": "Druck des Trägergases beim abrasiven Strahlen.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 624,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Strahlwinkel",
    "erklaerung": "Winkel zwischen Strahlrichtung und bearbeiteter Oberfläche.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 625,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Kühlmittelführung",
    "erklaerung": "Gezielte Zufuhr von Kühlmittel zur Bearbeitungszone.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 626,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Gerichtete Erstarrung",
    "erklaerung": "Gelenkter Übergang der Schmelze in den festen Zustand zur Unterstützung der Nachspeisung.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 627,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Erstarrungsfront",
    "erklaerung": "Grenzbereich zwischen flüssigem und bereits erstarrtem Werkstoff.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 628,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Gussmodul",
    "erklaerung": "Verhältnis von Volumen zu wärmeabgebender Oberfläche eines Gussbereichs.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 629,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Speisungsweg",
    "erklaerung": "Verbindung, über die Schmelze erstarrungsbedingten Volumenverlust ausgleichen kann.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 630,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Muffeltemperaturgradient",
    "erklaerung": "Räumlicher Temperaturunterschied innerhalb einer Guss- oder Pressmuffel.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 631,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Thermische Expansion der Einbettmasse",
    "erklaerung": "Temperaturbedingte Ausdehnung der Form zur Maßkompensation.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 632,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Abbindeexpansion",
    "erklaerung": "Volumenzunahme einer Einbettmasse oder eines Gipses während des Abbindens.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 633,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Hygroskopische Expansion",
    "erklaerung": "Durch zusätzlich verfügbares Wasser verstärkte Abbindeausdehnung geeigneter Massen.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 634,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Entbinderung",
    "erklaerung": "Entfernung organischer Bindemittel aus einem keramischen oder metallischen Formkörper.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 635,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Grünbearbeitung",
    "erklaerung": "Mechanische Bearbeitung eines noch nicht gesinterten Formkörpers.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 636,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Sinterhalsbildung",
    "erklaerung": "Entstehung von Materialbrücken zwischen Pulverpartikeln beim Sintern.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 637,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Sinterverdichtung",
    "erklaerung": "Abnahme des Porenvolumens und Zunahme der Dichte während des Sinterns.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 638,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Sinterkinetik",
    "erklaerung": "Zeit- und temperaturabhängiger Verlauf der Sintervorgänge.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 639,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Kornwachstum beim Sintern",
    "erklaerung": "Vergrößerung kristalliner Körner während der Wärmebehandlung.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 640,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Sinterverzug",
    "erklaerung": "Geometrische Veränderung durch ungleichmäßige Verdichtung oder Lagerung beim Sintern.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 641,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Brennkurve",
    "erklaerung": "Zeitlicher Verlauf der Temperatur während eines keramischen Brennprozesses.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 642,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Temperaturhomogenität",
    "erklaerung": "Gleichmäßigkeit der Temperaturverteilung im Bearbeitungs- oder Brennraum.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 643,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Thermischer Schock",
    "erklaerung": "Rasche Temperaturänderung, die kritische Spannungen im Werkstück erzeugen kann.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 644,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Wärmeeinflusszone",
    "erklaerung": "Beim Schweißen thermisch veränderter Bereich neben der Schmelzzone.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 645,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Schweißbad",
    "erklaerung": "Lokal aufgeschmolzener Werkstoffbereich während des Schweißens.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 646,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Kapillarspalt beim Löten",
    "erklaerung": "Enger Fügespalt, in den flüssiges Lot durch Kapillarkräfte eindringen kann.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 647,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Tribochemische Silikatisierung",
    "erklaerung": "Strahlverfahren zur Erzeugung einer silikathaltigen Oberfläche für den Haftverbund.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 648,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Schleifbrand",
    "erklaerung": "Thermische Oberflächenschädigung durch übermäßige Wärme beim Schleifen.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 649,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Poliermittelabtrag",
    "erklaerung": "Materialverlust durch abrasive Bestandteile eines Poliermittels.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 650,
    "kategorie": "Fertigung und Verarbeitung",
    "begriff": "Nachspeisung",
    "erklaerung": "Zufuhr flüssiger Schmelze zum Ausgleich der Volumenabnahme bei der Erstarrung.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 201,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Monolithisch",
    "erklaerung": "Restauration ohne separate Verblendschicht am anatomischen Körper.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 202,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Inlay",
    "erklaerung": "Indirekte Einlagefüllung innerhalb der Zahnhöcker.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 203,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Brückenglied",
    "erklaerung": "Teil einer Brücke, der einen fehlenden Zahn ersetzt.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 204,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Onlay",
    "erklaerung": "Indirekte Restauration, die mindestens einen Zahnhöcker überdeckt.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 205,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Overlay",
    "erklaerung": "Indirekte Restauration mit Überdeckung der gesamten Kaufläche.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 206,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Teilkrone",
    "erklaerung": "Restauration, die einen Teil der klinischen Zahnkrone umfasst.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 207,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Vollkrone",
    "erklaerung": "Restauration, die die präparierte klinische Zahnkrone vollständig umfasst.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 208,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Veneer",
    "erklaerung": "Dünne Verblendschale, meist für die sichtbare Frontzahnfläche.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 209,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Brücke",
    "erklaerung": "Zahnersatz, der eine Zahnlücke mithilfe von Verankerungen überspannt.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 210,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Brückenanker",
    "erklaerung": "Verankerungselement einer Brücke an einem Pfeiler.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 211,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Pfeilerzahn",
    "erklaerung": "Zahn, der einen Zahnersatz abstützt oder verankert.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 212,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Freiendbrücke",
    "erklaerung": "Brücke mit einem endständigen, nur einseitig abgestützten Brückenglied.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 213,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Adhäsivbrücke",
    "erklaerung": "Brücke mit überwiegend adhäsiv befestigten Verankerungselementen.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 214,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Gerüst",
    "erklaerung": "Tragende Struktur einer prothetischen Restauration.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 215,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Verblendung",
    "erklaerung": "Ästhetische Deckschicht eines Zahnersatzgerüsts.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 216,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Verbinder",
    "erklaerung": "Verbindung zwischen Bestandteilen einer Brückenkonstruktion.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 217,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Präparationsgrenze",
    "erklaerung": "Grenze zwischen präparierter und nicht präparierter Zahnsubstanz.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 218,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Hohlkehle",
    "erklaerung": "Konkav gerundete Präparationsstufe.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 219,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Stufenpräparation",
    "erklaerung": "Präparation mit ausgeprägter zervikaler Schulter.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 220,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Tangentialpräparation",
    "erklaerung": "Präparation ohne deutlich ausgeprägte horizontale Stufe.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 221,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Einschubrichtung",
    "erklaerung": "Vorgesehene Richtung zum Einsetzen eines Zahnersatzes.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 222,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Retention",
    "erklaerung": "Widerstand gegen das Lösen eines Zahnersatzes.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 223,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Zementspalt",
    "erklaerung": "Vorgesehener Raum für das Befestigungsmaterial zwischen Zahn und Restauration.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 224,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Provisorium",
    "erklaerung": "Vorübergehender Zahnersatz bis zur definitiven Versorgung.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 225,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Teilprothese",
    "erklaerung": "Herausnehmbarer Zahnersatz bei teilweise vorhandenem Gebiss.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 226,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Totalprothese",
    "erklaerung": "Herausnehmbarer Zahnersatz für einen vollständig zahnlosen Kiefer.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 227,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Modellgussprothese",
    "erklaerung": "Teilprothese mit gegossenem metallischem Gerüst.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 228,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Prothesenbasis",
    "erklaerung": "Teil einer Prothese, der Ersatzzähne trägt und auf dem Prothesenlager aufliegt.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 229,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Prothesensattel",
    "erklaerung": "Teil einer Teilprothese im Bereich einer Zahnlücke.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 230,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Klammer",
    "erklaerung": "Halteelement einer herausnehmbaren Teilprothese.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 231,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Auflage",
    "erklaerung": "Prothesenelement zur Abstützung auf einem Zahn.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 232,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Großer Verbinder",
    "erklaerung": "Gerüstteil zur Verbindung größerer Prothesenabschnitte.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 233,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Kleiner Verbinder",
    "erklaerung": "Gerüstteil zur Anbindung einzelner Funktionselemente.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 234,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Teleskopkrone",
    "erklaerung": "Doppelkronensystem mit ineinandergreifender Primär- und Sekundärkrone.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 235,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Primärkrone",
    "erklaerung": "Innerer, fest verankerter Teil einer Doppelkrone.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 236,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Sekundärkrone",
    "erklaerung": "Äußerer Teil einer Doppelkrone im herausnehmbaren Zahnersatz.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 237,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Konuskrone",
    "erklaerung": "Doppelkrone mit konischen Funktionsflächen.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 238,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Geschiebe",
    "erklaerung": "Präzisionsverbindung aus zusammenpassenden Teilen zur Verankerung von Zahnersatz.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 239,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Matrize",
    "erklaerung": "Aufnehmender Teil eines Verbindungselements.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 240,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Patrize",
    "erklaerung": "In die Matrize eingreifender Teil eines Verbindungselements.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 241,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Implantat",
    "erklaerung": "In den Knochen eingebrachtes Verankerungselement für Zahnersatz.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 242,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Abutment",
    "erklaerung": "Aufbauteil zwischen Implantat und prothetischer Versorgung.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 243,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Implantatanalog",
    "erklaerung": "Modellkomponente zur Nachbildung einer Implantatverbindung.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 244,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Scanbody",
    "erklaerung": "Komponente zur digitalen Erfassung der Implantatposition und Orientierung.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 245,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Steg",
    "erklaerung": "Verbindungselement zwischen Pfeilern zur Abstützung oder Verankerung von Zahnersatz.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 246,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Unterfütterung",
    "erklaerung": "Anpassung der Prothesenbasis an ein verändertes Prothesenlager.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 247,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Rebasierung",
    "erklaerung": "Erneuerung der Prothesenbasis unter weitgehendem Erhalt der Zahnaufstellung.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 248,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Funktionsabformung",
    "erklaerung": "Abformung unter Berücksichtigung funktioneller Bewegungen der Weichgewebe.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 249,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Individueller Löffel",
    "erklaerung": "Patientenbezogen gefertigter Abformlöffel.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 250,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Bissschablone",
    "erklaerung": "Hilfsmittel zur Bestimmung und Übertragung der Kieferrelation.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 651,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Kronenrand",
    "erklaerung": "Äußerer Abschluss einer künstlichen Zahnkrone am präparierten Zahn.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 652,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Stiftaufbau",
    "erklaerung": "Im Wurzelkanal verankerter Aufbau zur Retention des koronalen Aufbaus.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 653,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Ersatzahn",
    "erklaerung": "Künstlicher Zahn zur Wiederherstellung einer fehlenden Zahnposition.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 654,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Prothesenreparatur",
    "erklaerung": "Wiederherstellung der Gebrauchsfähigkeit eines beschädigten herausnehmbaren Zahnersatzes.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 655,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Interimsprothese",
    "erklaerung": "Herausnehmbarer Zahnersatz für eine begrenzte Übergangszeit.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 656,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Immediatprothese",
    "erklaerung": "Zahnersatz, der unmittelbar nach der Zahnentfernung eingesetzt wird.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 657,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Heilungsabutment",
    "erklaerung": "Implantataufbau zur Formung des periimplantären Weichgewebes während der Heilung.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 658,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Schaltprothese",
    "erklaerung": "Teilprothese mit einem Sattel zwischen vorhandenen Zähnen.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 659,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Freiendprothese",
    "erklaerung": "Teilprothese mit einem nach distal nicht durch einen Zahn begrenzten Sattel.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 660,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Ringklammer",
    "erklaerung": "Klammer, die einen Pfeilerzahn nahezu vollständig umfasst.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 661,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Bonwillklammer",
    "erklaerung": "Doppelklammer an zwei benachbarten Zähnen mit gemeinsamen Verbindungselementen.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 662,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Klammerauflagemulde",
    "erklaerung": "Präparierte Vertiefung zur Aufnahme einer prothetischen Auflage.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 663,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Reziproker Klammerarm",
    "erklaerung": "Starrer Klammeranteil zum Ausgleich seitlicher Kräfte des retentiven Arms.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 664,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Klammervermessung",
    "erklaerung": "Bestimmung geeigneter Klammerpositionen und retentiver Bereiche am Modell.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 665,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Prothesenrandgestaltung",
    "erklaerung": "Anpassung der Ausdehnung und Kontur einer Prothesenbasis an funktionelle Gewebegrenzen.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 666,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Postdam",
    "erklaerung": "Dorsaler Abdichtungsbereich einer Oberkiefertotalprothese.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 667,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Ah-Linie",
    "erklaerung": "Funktionell bestimmbare Zone am Übergang vom harten zum beweglichen weichen Gaumen.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 668,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Druckknopfanker",
    "erklaerung": "Verbindungselement mit lösbarer rastender Verankerung für herausnehmbaren Zahnersatz.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 669,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Riegelgeschiebe",
    "erklaerung": "Verbindungselement mit mechanisch betätigtem Verschluss.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 670,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Friktionsstift",
    "erklaerung": "Bauteil zur gezielten Erzeugung oder Wiederherstellung von Haltefriktion.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 671,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Hybridprothese",
    "erklaerung": "Herausnehmbarer Zahnersatz, der zusätzlich an Restzähnen oder Implantaten verankert wird.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 672,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Deckprothese",
    "erklaerung": "Prothese, die verbliebene Zahnwurzeln oder Implantataufbauten überdeckt.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 673,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Schraubenkanal",
    "erklaerung": "Zugangskanal zur Befestigungsschraube einer implantatgetragenen Restauration.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 674,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Titanbasis",
    "erklaerung": "Vorgefertigte Implantatverbindung aus Titan zur Verbindung mit einem individuell gefertigten Aufbau.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 675,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Pontic-Auflagefläche",
    "erklaerung": "Gewebeseitiger Bereich eines Brückenglieds mit möglichem Schleimhautkontakt.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 676,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Ferrule-Effekt",
    "erklaerung": "Stabilisierende Wirkung einer Krone, die einen ausreichenden Ring gesunder Zahnhartsubstanz umfasst.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 677,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Ante-Regel",
    "erklaerung": "Historische Orientierung zur Bewertung der Wurzeloberflächen von Brückenpfeilern im Verhältnis zu ersetzten Zähnen.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 678,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Kronen-Wurzel-Verhältnis",
    "erklaerung": "Verhältnis des außerhalb des Alveolarknochens liegenden Zahnanteils zum knöchern abgestützten Wurzelanteil.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 679,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Differenzielle Resilienz",
    "erklaerung": "Unterschiedliche Nachgiebigkeit von parodontaler und schleimhautgetragener Abstützung.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 680,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Indirekte Retention",
    "erklaerung": "Widerstand gegen das Abheben eines Freiendsattels durch entfernt von der Drehachse angeordnete Halteelemente.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 681,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Kippachse der Freiendprothese",
    "erklaerung": "Gedachte Achse, um die sich ein Freiendsattel unter Belastung drehen kann.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 682,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "RPI-Klammersystem",
    "erklaerung": "Freiendklammerkonzept mit mesialer Auflage, proximaler Platte und I-förmigem Retentionsarm.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 683,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "RPA-Klammersystem",
    "erklaerung": "Freiendklammerkonzept mit mesialer Auflage, proximaler Platte und zirkulärem Retentionsarm.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 684,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Altered-Cast-Technik",
    "erklaerung": "Modellkorrekturverfahren zur funktionellen Erfassung eines Freiendsattelbereichs nach Gerüstanprobe.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 685,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Neutralzonenaufstellung",
    "erklaerung": "Positionierung künstlicher Zähne im Gleichgewichtsbereich von Zungen-, Lippen- und Wangenkräften.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 686,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Selektive Druckabformung",
    "erklaerung": "Abformkonzept mit gezielt unterschiedlicher Belastung tragfähiger und empfindlicher Schleimhautbereiche.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 687,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Saugkammereffekt",
    "erklaerung": "Historisch angestrebte Haltewirkung durch eine ausgesparte Kammer in der Prothesenbasis, die Gewebeschäden verursachen kann.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 688,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Ventilrand",
    "erklaerung": "Funktionell geformter Prothesenrand zur Begrenzung des Luftzutritts unter die Basis.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 689,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Ovate Pontic",
    "erklaerung": "Brückenglied mit konvexer basaler Form, die in ein entsprechend geformtes Weichgewebebett hineinragt.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 690,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Modifiziertes Sattelbrückenglied",
    "erklaerung": "Brückenglied mit begrenztem vestibulärem Gewebekontakt und reinigungsfähiger oraler Kontur.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 691,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Hygienebrückenglied",
    "erklaerung": "Brückenglied ohne Schleimhautkontakt zur erleichterten Reinigung im Seitenzahnbereich.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 692,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Passive Fit",
    "erklaerung": "Möglichst spannungsfreier Sitz einer implantatgetragenen Suprakonstruktion auf ihren Verbindungen.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 693,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Sheffield-Test",
    "erklaerung": "Ein-Schrauben-Test zur klinischen Beurteilung des Sitzes mehrgliedriger implantatgetragener Gerüste.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 694,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Platform Switching",
    "erklaerung": "Verwendung eines gegenüber der Implantatplattform schmaleren Abutments zur Verlagerung der Implantat-Abutment-Grenze nach innen.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 695,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Implantat-Abutment-Verbindung",
    "erklaerung": "Mechanische Schnittstelle zwischen Implantatkörper und prothetischem Aufbau.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 696,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Schraubenvorspannkraft",
    "erklaerung": "Zugkraft in einer angezogenen Schraube, die die verbundenen Bauteile zusammenpresst.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 697,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Setzverlust",
    "erklaerung": "Abnahme der Schraubenvorspannung durch Einebnung mikroskopischer Kontaktunebenheiten.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 698,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Rotationssicherung",
    "erklaerung": "Geometrisches Verbindungselement zur Verhinderung einer relativen Verdrehung prothetischer Bauteile.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 699,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Angulierter Schraubenkanal",
    "erklaerung": "Abgewinkelter Schraubenzugang, der mit einem dafür vorgesehenen Befestigungssystem genutzt wird.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 700,
    "kategorie": "Zahnersatz und Prothetik",
    "begriff": "Distaler Kragarm",
    "erklaerung": "Nach distal über den letzten tragenden Pfeiler hinausragender Abschnitt einer Suprakonstruktion.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 251,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "CAD",
    "erklaerung": "Computer Aided Design: computergestützte Konstruktion.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 252,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "CAM",
    "erklaerung": "Computer Aided Manufacturing: computergestützte Fertigung.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 253,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "STL",
    "erklaerung": "Dateiformat zur Beschreibung dreidimensionaler Oberflächen durch Dreiecke.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 254,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Intraoralscan",
    "erklaerung": "Digitale Erfassung von Oberflächen im Mund.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 255,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Laborscan",
    "erklaerung": "Digitale Erfassung von Modellen oder anderen Laborobjekten.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 263,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Pixel",
    "erklaerung": "Kleinstes adressierbares Bildelement eines Rasterbildes.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 264,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Auflösung",
    "erklaerung": "Fähigkeit eines Systems, feine Strukturen getrennt darzustellen.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 269,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Digitales Modell",
    "erklaerung": "Virtuelle geometrische Darstellung eines zahntechnischen Arbeitsmodells.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 271,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Zahnbibliothek",
    "erklaerung": "Sammlung digitaler Zahnformen für die Konstruktion.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 278,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Rohling",
    "erklaerung": "Vorgefertigtes Materialstück zur weiteren Formgebung.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 288,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Additive Fertigung",
    "erklaerung": "Herstellung eines Werkstücks durch schichtweisen Materialaufbau.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 289,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Subtraktive Fertigung",
    "erklaerung": "Herstellung eines Werkstücks durch Materialabtrag.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 294,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Schichtdicke",
    "erklaerung": "Höhe einer einzelnen additiv gefertigten Schicht.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 295,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Supportstruktur",
    "erklaerung": "Temporäre Stützstruktur während additiver Fertigung.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 296,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Bauplattform",
    "erklaerung": "Trägerfläche für Werkstücke während des Druckprozesses.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 297,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Nachhärtung",
    "erklaerung": "Zusätzliche Aushärtung eines gedruckten Werkstücks nach der Fertigung.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 299,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Digitaler Workflow",
    "erklaerung": "Abfolge digital unterstützter Arbeits- und Fertigungsschritte.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 300,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Datensicherung",
    "erklaerung": "Erstellung wiederherstellbarer Kopien digitaler Daten.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 701,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Scanbereich",
    "erklaerung": "Oberflächenabschnitt, der bei einer digitalen Abformung erfasst wird.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 702,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Dateiexport",
    "erklaerung": "Ausgabe digitaler Daten in einem gewählten Dateiformat.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 703,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Dateiimport",
    "erklaerung": "Einlesen vorhandener Daten in eine Software.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 704,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "3D-Ansicht",
    "erklaerung": "Räumliche Bildschirmdarstellung eines digitalen Objekts.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 705,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Fräsmaschine",
    "erklaerung": "Computergesteuertes Gerät zur spanenden Herstellung von Werkstücken.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 706,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Druckharz",
    "erklaerung": "Flüssiges lichtreaktives Material für geeignete 3D-Druckverfahren.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 707,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Scanlücke",
    "erklaerung": "Nicht erfasster Bereich einer digitalisierten Oberfläche.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 256,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Punktwolke",
    "erklaerung": "Menge räumlicher Messpunkte zur Beschreibung eines Objekts.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 257,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Polygonnetz",
    "erklaerung": "Oberflächenmodell aus miteinander verbundenen Polygonen.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 259,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "PLY",
    "erklaerung": "Dateiformat für 3D-Geometrie mit optionalen Zusatzdaten wie Farben.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 260,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "OBJ",
    "erklaerung": "Dateiformat zur Speicherung dreidimensionaler Geometrie.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 265,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Mesh-Reparatur",
    "erklaerung": "Korrektur fehlerhafter oder unvollständiger Polygonnetze.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 270,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Virtueller Artikulator",
    "erklaerung": "Software zur Simulation von Kieferbewegungen und Zahnkontakten.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 272,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Präparationslinienerkennung",
    "erklaerung": "Digitale Festlegung oder Erkennung der Präparationsgrenze.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 273,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Offset",
    "erklaerung": "Definierter geometrischer Abstand zu einer Referenzfläche.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 274,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Unterschnittanalyse",
    "erklaerung": "Digitale Ermittlung von Bereichen, die eine Einschubrichtung behindern.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 275,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Mindeststärkenanalyse",
    "erklaerung": "Softwaregestützte Kontrolle vorgegebener minimaler Materialstärken.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 277,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Nesting",
    "erklaerung": "Platzierung digitaler Werkstücke innerhalb eines Fertigungsrohlings oder Bauraums.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 279,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Frässtrategie",
    "erklaerung": "Festgelegte Werkzeugbewegungen und Bearbeitungsparameter beim Fräsen.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 280,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Werkzeugbahn",
    "erklaerung": "Berechneter Bewegungsverlauf eines Fertigungswerkzeugs.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 281,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Schruppen",
    "erklaerung": "Grobzerspanung mit vergleichsweise hohem Materialabtrag.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 282,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Schlichten",
    "erklaerung": "Feinbearbeitung zur Erreichung der vorgesehenen Geometrie und Oberfläche.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 283,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Vorschub",
    "erklaerung": "Bewegung des Werkzeugs relativ zum Werkstück pro Zeit oder Umdrehung.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 284,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Spindeldrehzahl",
    "erklaerung": "Anzahl der Spindelumdrehungen pro Zeiteinheit.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 286,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Nassbearbeitung",
    "erklaerung": "Spanende Bearbeitung unter Einsatz einer geeigneten Kühlflüssigkeit.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 287,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Trockenbearbeitung",
    "erklaerung": "Spanende Bearbeitung ohne flüssiges Kühlmedium.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 293,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Slicing",
    "erklaerung": "Zerlegung eines digitalen Modells in Fertigungsschichten.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 708,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Virtueller Stumpf",
    "erklaerung": "Digital abgegrenzter Modellabschnitt eines präparierten Zahns.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 709,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Scanpfad",
    "erklaerung": "Reihenfolge der Oberflächenaufnahme beim Scannen.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 710,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Druckorientierung",
    "erklaerung": "Ausrichtung eines Bauteils relativ zur Bauplattform.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 711,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Virtuelle Modellbasis",
    "erklaerung": "Digital konstruierter Sockel eines Kiefermodells.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 712,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Dateiformatkonvertierung",
    "erklaerung": "Überführung digitaler Daten in ein anderes Speicherformat.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 258,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Triangulation",
    "erklaerung": "Zerlegung einer Oberfläche in Dreiecke oder geometrisches Messprinzip.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 261,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "DICOM",
    "erklaerung": "Standard für Speicherung und Austausch medizinischer Bilddaten.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 262,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Voxel",
    "erklaerung": "Räumliches Volumenelement eines digitalen Datensatzes.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 266,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Matching",
    "erklaerung": "Zuordnung und räumliche Ausrichtung zusammengehöriger Datensätze.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 267,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Registrierung",
    "erklaerung": "Räumliche Überführung mehrerer Datensätze in ein gemeinsames Koordinatensystem.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 268,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Segmentierung",
    "erklaerung": "Abgrenzung bestimmter Strukturen innerhalb eines digitalen Datensatzes.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 276,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Kollisionsanalyse",
    "erklaerung": "Ermittlung geometrischer Überschneidungen zwischen digitalen Objekten.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 285,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Fünfachsfräsen",
    "erklaerung": "Fräsen mit fünf steuerbaren Bewegungsachsen.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 290,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "SLA",
    "erklaerung": "Stereolithografie: schichtweise Aushärtung eines flüssigen Photopolymers mittels Licht.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 291,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "DLP",
    "erklaerung": "Projektionsbasierte Belichtung ganzer Schichtbereiche eines Photopolymers.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 292,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "LCD-Druck",
    "erklaerung": "Photopolymerdruck mit einer LCD-Maske zur räumlichen Lichtsteuerung.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 298,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Kalibrierdatei",
    "erklaerung": "Datei mit Daten zur Einstellung oder Überprüfung eines Systems.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 713,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Netznormalen",
    "erklaerung": "Richtungsvektoren zur Beschreibung der Orientierung von Netzflächen.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 714,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Netzglättung",
    "erklaerung": "Verringerung lokaler Unebenheiten eines digitalen Oberflächennetzes.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 715,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Netzdezimation",
    "erklaerung": "Reduktion der Anzahl von Polygonen unter möglichst guter Formerhaltung.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 716,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Scanüberlappung",
    "erklaerung": "Gemeinsam erfasster Oberflächenbereich aufeinanderfolgender Einzelaufnahmen.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 717,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Scanbody-Bibliothek",
    "erklaerung": "Datensatzsammlung mit Referenzgeometrien zur digitalen Implantatpositionierung.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 718,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Fräserradiuskorrektur",
    "erklaerung": "Berücksichtigung des Werkzeugradius bei der Berechnung von Fräsbahnen.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 719,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Restmaterialbearbeitung",
    "erklaerung": "Gezielte Bearbeitung von Material, das ein vorheriges Werkzeug nicht erreicht hat.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 720,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Virtuelle Einschubachse",
    "erklaerung": "Digital festgelegte Richtung zum Einsetzen einer Restauration.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 721,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Druckkompensation",
    "erklaerung": "Geometrische Anpassung zum Ausgleich bekannter druckbedingter Maßabweichungen.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 722,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Belichtungszeit",
    "erklaerung": "Dauer der Lichteinwirkung zur Aushärtung einer Druckschicht.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 723,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Stützpunktdurchmesser",
    "erklaerung": "Durchmesser der Kontaktstelle einer Druckstütze am Bauteil.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 724,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Digitaler Gesichtsbogen",
    "erklaerung": "Digitales Verfahren zur räumlichen Übertragung der Oberkieferlage.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 725,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Farbiges Abweichungsdiagramm",
    "erklaerung": "Farbkodierte Darstellung geometrischer Differenzen zwischen Datensätzen.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 726,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Iterative Closest Point (ICP)",
    "erklaerung": "Iteratives Verfahren zur räumlichen Ausrichtung von Punktmengen anhand korrespondierender Punkte.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 727,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Best-Fit-Ausrichtung",
    "erklaerung": "Überlagerung von Geometrien durch Minimierung eines definierten Abweichungsmaßes.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 728,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Referenzbasierte Ausrichtung",
    "erklaerung": "Überlagerung anhand festgelegter Referenzflächen oder Referenzpunkte.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 729,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Scan-Drift",
    "erklaerung": "Sich aufsummierende Positionsabweichung bei der Verkettung von Scanaufnahmen.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 730,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Schleifenschluss",
    "erklaerung": "Korrektur einer Scantrajektorie durch Wiedererkennung bereits erfasster Bereiche.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 731,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Homogene Transformationsmatrix",
    "erklaerung": "Matrix zur gemeinsamen Darstellung räumlicher Rotation und Translation.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 732,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Nichtmanifold-Kante",
    "erklaerung": "Netzkante mit einer Flächenverknüpfung, die keine reguläre Mannigfaltigkeit bildet.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 733,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Selbstüberschneidung",
    "erklaerung": "Geometrischer Fehler, bei dem sich Flächen desselben Netzes durchdringen.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 734,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Wasserdichtes Netz",
    "erklaerung": "Geschlossenes Oberflächennetz ohne offene Randkanten, das ein Volumen begrenzt.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 735,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Remeshing",
    "erklaerung": "Neuerzeugung der Netzstruktur mit veränderter Polygonverteilung.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 736,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Marching Cubes",
    "erklaerung": "Algorithmus zur Erzeugung einer polygonalen Isofläche aus volumetrischen Daten.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 737,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Isofläche",
    "erklaerung": "Fläche gleicher skalarer Werte innerhalb eines dreidimensionalen Datenfeldes.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 738,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Hounsfield-Einheit",
    "erklaerung": "Skaleneinheit der CT zur Beschreibung der Röntgenschwächung relativ zu Wasser.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 739,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Partialvolumeneffekt",
    "erklaerung": "Mischwertbildung, wenn unterschiedliche Gewebe innerhalb eines Voxels liegen.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 740,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Metallartefakt",
    "erklaerung": "Bildstörung durch metallische Strukturen bei tomografischer Aufnahme.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 741,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Kinematische Maschinenkompensation",
    "erklaerung": "Rechnerischer Ausgleich bekannter geometrischer Abweichungen von Maschinenachsen.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 742,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Postprozessor",
    "erklaerung": "Software zur Übersetzung berechneter Werkzeugbahnen in maschinenspezifische Steuerbefehle.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 743,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Bahninterpolation",
    "erklaerung": "Berechnung von Zwischenpositionen entlang einer vorgegebenen Werkzeugbewegung.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 744,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Sehnenfehler",
    "erklaerung": "Geometrische Abweichung zwischen einer Kurve und ihrer geradlinigen Annäherung.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 745,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Scallop-Höhe",
    "erklaerung": "Höhe der verbleibenden Materialrippen zwischen benachbarten Fräsbahnen.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 746,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Werkzeugdurchbiegung",
    "erklaerung": "Elastische Verformung eines Fräswerkzeugs unter Bearbeitungskräften.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 747,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Adaptive Schichtdicke",
    "erklaerung": "Geometrieabhängige Variation der Druckschichthöhe zur Anpassung von Detailtreue und Bauzeit.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 748,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Überbelichtung beim Harzdruck",
    "erklaerung": "Ungewollte Aushärtung über den vorgesehenen Belichtungsbereich hinaus.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 749,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Ablösekraft beim Harzdruck",
    "erklaerung": "Kraft zum Trennen einer ausgehärteten Schicht von der Trennfolie eines Bottom-up-Druckers.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 750,
    "kategorie": "Digitale Zahntechnik",
    "begriff": "Photopolymerisations-Arbeitskurve",
    "erklaerung": "Zusammenhang zwischen Belichtungsdosis und Aushärtungstiefe eines lichtreaktiven Harzes.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 301,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Transluzenz",
    "erklaerung": "Teilweise Lichtdurchlässigkeit ohne vollständig klare Durchsicht.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 302,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Opazität",
    "erklaerung": "Maß für Lichtundurchlässigkeit oder Abdeckvermögen.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 303,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Chroma",
    "erklaerung": "Buntheit einer Farbe relativ zu einer Referenzhelligkeit.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 304,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Farbton",
    "erklaerung": "Farbmerkmal, das etwa Rot, Gelb oder Blau unterscheidet.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 305,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Helligkeit",
    "erklaerung": "Wahrgenommene relative Lichtheit einer Farbe.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 306,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Farbsättigung",
    "erklaerung": "Buntheit einer Farbe im Verhältnis zu ihrer eigenen Helligkeit.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 310,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Reflexion",
    "erklaerung": "Zurückwerfen von Licht an einer Oberfläche.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 311,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Absorption",
    "erklaerung": "Aufnahme von Lichtenergie durch einen Stoff.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 312,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Transmission",
    "erklaerung": "Durchgang von Licht durch einen Stoff.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 319,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Farbschlüssel",
    "erklaerung": "Sammlung standardisierter Farbmuster zur Zahnfarbbestimmung.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 329,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Malfarbe",
    "erklaerung": "Material zur farblichen Charakterisierung einer Restauration.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 330,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Glasur",
    "erklaerung": "Oberflächenschicht zur Gestaltung und Vergütung keramischer Oberflächen.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 331,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Dentinmasse",
    "erklaerung": "Keramische Schichtmasse zur Nachbildung der Dentinwirkung.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 332,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Schneidemasse",
    "erklaerung": "Keramische Schichtmasse zur Nachbildung der Schneidewirkung.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 344,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Zahnachsen",
    "erklaerung": "Gedachte Längsrichtungen der Zähne.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 345,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Mittellinie",
    "erklaerung": "Ästhetische Bezugslinie zwischen den zentralen Schneidezähnen.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 346,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Lachlinie",
    "erklaerung": "Verlauf der Lippenkontur beziehungsweise sichtbaren Zahnanteile beim Lächeln.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 349,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Symmetrie",
    "erklaerung": "Übereinstimmung entsprechender Formen oder Anordnungen beider Seiten.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 350,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Proportion",
    "erklaerung": "Größenverhältnis einzelner Gestaltungsmerkmale zueinander.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 751,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Zahnfarbe",
    "erklaerung": "Optischer Gesamteindruck der Farbe eines Zahnes.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 752,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Farbprobe",
    "erklaerung": "Referenzkörper zum visuellen Vergleich mit der natürlichen Zahnfarbe.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 753,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Hintergrundfarbe",
    "erklaerung": "Farbe der Umgebung hinter dem betrachteten Objekt.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 754,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Lichtquelle",
    "erklaerung": "Körper oder Gerät, das Licht aussendet.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 755,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Kontrast",
    "erklaerung": "Wahrnehmbarer Unterschied zwischen benachbarten Farben oder Helligkeiten.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 756,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Zahnform",
    "erklaerung": "Äußere Gestalt eines Zahnes.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 307,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Fluoreszenz",
    "erklaerung": "Lichtemission während der Anregung durch geeignete Strahlung.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 308,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Opaleszenz",
    "erklaerung": "Unterschiedliche Farbwirkung in reflektiertem und durchgelassenem Licht durch Streuung.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 313,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Lichtstreuung",
    "erklaerung": "Umlenkung von Licht in unterschiedliche Richtungen.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 314,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Brechung",
    "erklaerung": "Richtungsänderung von Licht beim Übergang zwischen Medien.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 316,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Farbtemperatur",
    "erklaerung": "Beschreibung der Lichtfarbe anhand einer Temperatur in Kelvin.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 317,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Normlicht",
    "erklaerung": "Standardisierte Lichtart für vergleichbare Farbbeurteilungen.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 327,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Farbgradient",
    "erklaerung": "Allmählicher Übergang zwischen unterschiedlichen Farbwerten.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 328,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Charakterisierung",
    "erklaerung": "Gezielte Gestaltung individueller Farb- und Strukturmerkmale.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 333,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Effektmasse",
    "erklaerung": "Schichtmaterial zur Erzeugung spezieller optischer Merkmale.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 334,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Opakermasse",
    "erklaerung": "Deckende Masse zur Maskierung eines Untergrundes.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 335,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Halo-Effekt",
    "erklaerung": "Heller optischer Saum im Bereich einer Schneidekante.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 336,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Mamelonstruktur",
    "erklaerung": "Optische Nachbildung inzisaler Dentinfortsätze.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 337,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Inzisale Transluzenz",
    "erklaerung": "Lichtdurchlässige Wirkung im Schneidekantenbereich.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 338,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Zervikale Charakterisierung",
    "erklaerung": "Farbgestaltung im Zahnhalsbereich.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 339,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Oberflächentextur",
    "erklaerung": "Sichtbare und tastbare Struktur einer Oberfläche.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 340,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Makrotextur",
    "erklaerung": "Größere formgebende Oberflächenstrukturen.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 341,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Mikrotextur",
    "erklaerung": "Feine Oberflächenstrukturen, die die Lichtwirkung beeinflussen.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 342,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Glanzgrad",
    "erklaerung": "Ausmaß der gerichteten Lichtreflexion einer Oberfläche.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 343,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Emergenzprofil",
    "erklaerung": "Kontur einer Restauration beim Austritt aus dem Weichgewebe.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 347,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Inzisalkantenverlauf",
    "erklaerung": "Räumlicher Verlauf der Schneidekanten im Frontzahnbereich.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 348,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Bukkaler Korridor",
    "erklaerung": "Seitlicher sichtbarer Raum zwischen Zahnreihe und Mundwinkel beim Lächeln.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 757,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Farbaufnahme",
    "erklaerung": "Dokumentation der Zahnfarbe für die Herstellung einer Restauration.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 758,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Schichttechnik",
    "erklaerung": "Aufbau einer Restauration aus unterschiedlich gefärbten oder lichtdurchlässigen Massen.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 759,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Stumpffarbe",
    "erklaerung": "Eigenfarbe des präparierten Zahnes unter einer Restauration.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 760,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Gingivafarbe",
    "erklaerung": "Farbe des Zahnfleisches, die bei ästhetischen Rekonstruktionen berücksichtigt wird.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 309,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Metamerie",
    "erklaerung": "Gleicher Farbeindruck unter einer Lichtart, aber unterschiedlicher unter einer anderen.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 315,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Brechungsindex",
    "erklaerung": "Kennzahl für die Lichtausbreitung in einem Medium.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 318,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Farbwiedergabeindex",
    "erklaerung": "Kennwert zur Beurteilung der Farbwiedergabe einer Lichtquelle.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 320,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Spektralfotometer",
    "erklaerung": "Messgerät zur Erfassung spektraler Reflexions- oder Transmissionswerte.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 321,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Kolorimeter",
    "erklaerung": "Messgerät zur Bestimmung farbmetrischer Werte.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 322,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "CIELAB",
    "erklaerung": "Farbraum mit den Koordinaten L*, a* und b*.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 323,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "L*-Wert",
    "erklaerung": "Helligkeitskoordinate im CIELAB-Farbraum.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 324,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "a*-Wert",
    "erklaerung": "Rot-Grün-Koordinate im CIELAB-Farbraum.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 325,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "b*-Wert",
    "erklaerung": "Gelb-Blau-Koordinate im CIELAB-Farbraum.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 326,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Delta E",
    "erklaerung": "Kennwert für einen Farbunterschied nach einer festgelegten Berechnungsmethode.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 761,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Farbadaptation",
    "erklaerung": "Anpassung der visuellen Farbwahrnehmung an die vorherrschende Beleuchtung.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 762,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Simultankontrast",
    "erklaerung": "Veränderung des wahrgenommenen Farbeindrucks durch unmittelbar benachbarte Farben.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 763,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Farbneutraler Hintergrund",
    "erklaerung": "Möglichst unbuntes Umfeld zur Verringerung störender Farbeinflüsse bei der Farbbestimmung.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 764,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Schmelzrisscharakterisierung",
    "erklaerung": "Optische Nachbildung feiner Schmelzlinien ohne Erzeugung tatsächlicher Risse.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 765,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Interne Charakterisierung",
    "erklaerung": "Farbgestaltung innerhalb des keramischen Schichtaufbaus.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 766,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Externe Charakterisierung",
    "erklaerung": "Farbgestaltung auf der äußeren Restaurationsoberfläche.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 767,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Maskierungsvermögen",
    "erklaerung": "Fähigkeit einer Restaurationsschicht, die Farbe des Untergrundes zu verdecken.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 768,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Schichtstärkeneffekt",
    "erklaerung": "Änderung der optischen Wirkung durch unterschiedliche Materialdicken.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 769,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Farbmessgeometrie",
    "erklaerung": "Anordnung der Beleuchtungs- und Beobachtungsrichtungen bei einer Farbmessung.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 770,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Polarisationsfilter",
    "erklaerung": "Optischer Filter, der Licht bestimmter Schwingungsrichtungen durchlässt.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 771,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Kreuzpolarisation",
    "erklaerung": "Anordnung zweier rechtwinklig ausgerichteter Polarisatoren zur Reduktion spiegelnder Reflexe.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 772,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Weißabgleich",
    "erklaerung": "Anpassung der Kamerafarben an die Beleuchtung anhand einer neutralen Referenz.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 773,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Farbkalibrierung",
    "erklaerung": "Abgleich eines farbverarbeitenden Geräts mit definierten Referenzwerten.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 774,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Inzisale Lichtkante",
    "erklaerung": "Heller optischer Saum im Bereich der Schneidekante.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 775,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Farbzonierung",
    "erklaerung": "Unterteilung der Zahnoberfläche in Bereiche mit unterschiedlichen Farbeigenschaften.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 776,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Spektrale Leistungsverteilung",
    "erklaerung": "Verteilung der Strahlungsleistung einer Lichtquelle über die Wellenlängen.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 777,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Spektraler Reflexionsgrad",
    "erklaerung": "Anteil des einfallenden Lichts, den eine Oberfläche bei einer bestimmten Wellenlänge reflektiert.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 778,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Spektrale Transmission",
    "erklaerung": "Wellenlängenabhängiger Anteil des Lichts, der ein Material durchdringt.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 779,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "CIE-Normalbeobachter",
    "erklaerung": "Standardisierte mathematische Beschreibung der mittleren menschlichen Farbwahrnehmung.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 780,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Tristimuluswerte",
    "erklaerung": "Drei Farbmaßzahlen X, Y und Z zur Beschreibung eines Farbreizes im CIE-System.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 781,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "CIEDE2000",
    "erklaerung": "Berechnungsverfahren für Farbabstände mit Korrekturen für wahrnehmungsabhängige Unterschiede.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 782,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Wahrnehmbarkeitsschwelle",
    "erklaerung": "Farbdifferenz, ab der ein Unterschied unter definierten Bedingungen erkennbar wird.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 783,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Akzeptanzschwelle",
    "erklaerung": "Farbdifferenz, bis zu der eine Abweichung unter definierten Bedingungen noch akzeptiert wird.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 784,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Transluzenzparameter",
    "erklaerung": "Farbdifferenz einer Probe über weißem und schwarzem Hintergrund als Maß ihrer Lichtdurchlässigkeit.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 785,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Kontrastverhältnis",
    "erklaerung": "Verhältnis der Helligkeitsmesswerte einer Probe über schwarzem und weißem Untergrund als Maß ihrer Deckkraft.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 786,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Kubelka-Munk-Theorie",
    "erklaerung": "Modell zur Beschreibung von Lichtabsorption und Lichtstreuung in diffus streuenden Schichten.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 787,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Mie-Streuung",
    "erklaerung": "Lichtstreuung an Partikeln, deren Größe in der Größenordnung der Lichtwellenlänge liegt.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 788,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Rayleigh-Streuung",
    "erklaerung": "Wellenlängenabhängige Lichtstreuung an Teilchen, die deutlich kleiner als die Lichtwellenlänge sind.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 789,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Anisotrope Lichtstreuung",
    "erklaerung": "Richtungsabhängige Verteilung des gestreuten Lichts.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 790,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Diffuse Reflexion",
    "erklaerung": "Rückstreuung einfallenden Lichts in verschiedene Richtungen.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 791,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Gerichtete Reflexion",
    "erklaerung": "Spiegelartige Rückstrahlung des Lichts in einer bevorzugten Richtung.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 792,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Totalreflexion",
    "erklaerung": "Vollständige Reflexion an einer Grenzfläche beim Übergang zum optisch dünneren Medium oberhalb des Grenzwinkels.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 793,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Fresnel-Reflexion",
    "erklaerung": "Teilreflexion von Licht an Grenzflächen mit unterschiedlichen Brechungsindizes.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 794,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Stokes-Verschiebung",
    "erklaerung": "Differenz zwischen den spektralen Maxima der Anregung und Emission bei Fluoreszenz.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 795,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Chromatische Adaptationstransformation",
    "erklaerung": "Mathematische Umrechnung von Farbwerten zwischen unterschiedlichen Beleuchtungsbedingungen.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 796,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "ICC-Farbprofil",
    "erklaerung": "Standardisierte Beschreibung der Farbwiedergabe eines Geräts für das Farbmanagement.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 797,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Farbraumkonvertierung",
    "erklaerung": "Umrechnung von Farbkoordinaten zwischen unterschiedlichen Farbräumen.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 798,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Gamut",
    "erklaerung": "Menge der Farben, die ein Gerät oder Farbsystem darstellen kann.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 799,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Beobachtermetamerie",
    "erklaerung": "Unterschiedliche Beurteilung einer Farbübereinstimmung durch verschiedene Beobachter.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 800,
    "kategorie": "Ästhetik und Farbgestaltung",
    "begriff": "Kantenverlust bei Farbmessung",
    "erklaerung": "Messabweichung durch seitlich aus einer lichtstreuenden Probe austretendes Licht.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 351,
    "kategorie": "Qualitätssicherung",
    "begriff": "Randpassung",
    "erklaerung": "Übereinstimmung des Restaurationsrandes mit der Präparationsgrenze.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 352,
    "kategorie": "Qualitätssicherung",
    "begriff": "Toleranz",
    "erklaerung": "Zulässiger Abweichungsbereich eines Merkmals.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 353,
    "kategorie": "Qualitätssicherung",
    "begriff": "Endkontrolle",
    "erklaerung": "Abschließende Prüfung festgelegter Qualitätsanforderungen.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 354,
    "kategorie": "Qualitätssicherung",
    "begriff": "Sollwert",
    "erklaerung": "Vorgegebener Zielwert eines Merkmals.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 355,
    "kategorie": "Qualitätssicherung",
    "begriff": "Istwert",
    "erklaerung": "Tatsächlich ermittelter Wert eines Merkmals.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 356,
    "kategorie": "Qualitätssicherung",
    "begriff": "Abweichung",
    "erklaerung": "Differenz zwischen Istwert und Referenzwert.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 366,
    "kategorie": "Qualitätssicherung",
    "begriff": "Prüfmittel",
    "erklaerung": "Hilfsmittel zur Durchführung einer Qualitätsprüfung.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 367,
    "kategorie": "Qualitätssicherung",
    "begriff": "Messschieber",
    "erklaerung": "Messgerät für Außen-, Innen- und Tiefenmaße.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 369,
    "kategorie": "Qualitätssicherung",
    "begriff": "Fühlerlehre",
    "erklaerung": "Hilfsmittel zur Prüfung definierter Spaltweiten.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 370,
    "kategorie": "Qualitätssicherung",
    "begriff": "Passungskontrolle",
    "erklaerung": "Überprüfung der vorgesehenen Lage und Anpassung eines Werkstücks.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 371,
    "kategorie": "Qualitätssicherung",
    "begriff": "Kontaktkontrolle",
    "erklaerung": "Überprüfung der vorgesehenen Kontaktbeziehungen einer Restauration.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 372,
    "kategorie": "Qualitätssicherung",
    "begriff": "Okklusionsfolie",
    "erklaerung": "Dünnes Markierungsmaterial zur Darstellung von Zahnkontakten.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 374,
    "kategorie": "Qualitätssicherung",
    "begriff": "Randspalt",
    "erklaerung": "Abstand zwischen Restaurationsrand und zugehöriger Zahnoberfläche im Randbereich.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 377,
    "kategorie": "Qualitätssicherung",
    "begriff": "Riss",
    "erklaerung": "Trennung innerhalb eines Werkstoffs ohne zwingenden vollständigen Bruch.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 378,
    "kategorie": "Qualitätssicherung",
    "begriff": "Fraktur",
    "erklaerung": "Bruch eines Werkstücks oder einer Struktur.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 385,
    "kategorie": "Qualitätssicherung",
    "begriff": "Korrektur",
    "erklaerung": "Maßnahme zur Beseitigung einer festgestellten Nichtkonformität.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 388,
    "kategorie": "Qualitätssicherung",
    "begriff": "Nacharbeit",
    "erklaerung": "Bearbeitung eines fehlerhaften Werkstücks zur Erfüllung der Anforderungen.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 389,
    "kategorie": "Qualitätssicherung",
    "begriff": "Freigabe",
    "erklaerung": "Dokumentierte Erlaubnis zur Weitergabe nach erfüllten Anforderungen.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 391,
    "kategorie": "Qualitätssicherung",
    "begriff": "Chargennummer",
    "erklaerung": "Kennzeichnung einer definierten Herstellungscharge.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 392,
    "kategorie": "Qualitätssicherung",
    "begriff": "Arbeitsanweisung",
    "erklaerung": "Dokumentierte Vorgabe zur Durchführung einer Tätigkeit.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 801,
    "kategorie": "Qualitätssicherung",
    "begriff": "Sichtprüfung",
    "erklaerung": "Beurteilung eines Werkstücks durch gezieltes Betrachten seiner sichtbaren Merkmale.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 802,
    "kategorie": "Qualitätssicherung",
    "begriff": "Prüfliste",
    "erklaerung": "Liste der Merkmale, die bei einer Kontrolle nacheinander abgearbeitet werden.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 803,
    "kategorie": "Qualitätssicherung",
    "begriff": "Ausschuss",
    "erklaerung": "Nicht verwendbares Werkstück, das die festgelegten Anforderungen nicht erfüllt.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 804,
    "kategorie": "Qualitätssicherung",
    "begriff": "Auftragsnummer",
    "erklaerung": "Kennzeichen zur eindeutigen Zuordnung eines Laborauftrags.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 805,
    "kategorie": "Qualitätssicherung",
    "begriff": "Prüfergebnis",
    "erklaerung": "Dokumentierter Befund einer durchgeführten Kontrolle.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 368,
    "kategorie": "Qualitätssicherung",
    "begriff": "Mikrometerschraube",
    "erklaerung": "Messgerät zur präzisen Bestimmung kleiner Längen oder Dicken.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 373,
    "kategorie": "Qualitätssicherung",
    "begriff": "Mindestmaterialstärke",
    "erklaerung": "Kleinste für eine konkrete Anwendung vorgeschriebene Werkstoffdicke.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 375,
    "kategorie": "Qualitätssicherung",
    "begriff": "Innenpassung",
    "erklaerung": "Geometrische Anpassung der Innenfläche einer Restauration an den präparierten Zahn.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 376,
    "kategorie": "Qualitätssicherung",
    "begriff": "Oberflächenrauigkeit",
    "erklaerung": "Feine geometrische Unebenheiten einer Oberfläche.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 379,
    "kategorie": "Qualitätssicherung",
    "begriff": "Chipping",
    "erklaerung": "Lokales Abplatzen von Restaurationsmaterial.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 380,
    "kategorie": "Qualitätssicherung",
    "begriff": "Delamination",
    "erklaerung": "Ablösung zwischen Schichten eines Werkstoffverbunds.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 381,
    "kategorie": "Qualitätssicherung",
    "begriff": "Lunker",
    "erklaerung": "Hohlraum infolge von Erstarrungsschrumpfung.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 382,
    "kategorie": "Qualitätssicherung",
    "begriff": "Verzug",
    "erklaerung": "Unbeabsichtigte Änderung der Werkstückform.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 383,
    "kategorie": "Qualitätssicherung",
    "begriff": "Fehleranalyse",
    "erklaerung": "Systematische Untersuchung von Fehlern und ihren Ursachen.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 384,
    "kategorie": "Qualitätssicherung",
    "begriff": "Ursachenanalyse",
    "erklaerung": "Ermittlung der zugrunde liegenden Gründe einer Abweichung.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 386,
    "kategorie": "Qualitätssicherung",
    "begriff": "Korrekturmaßnahme",
    "erklaerung": "Maßnahme zur Beseitigung der Ursache einer Nichtkonformität.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 387,
    "kategorie": "Qualitätssicherung",
    "begriff": "Präventivmaßnahme",
    "erklaerung": "Maßnahme zur Vermeidung einer möglichen Abweichung.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 390,
    "kategorie": "Qualitätssicherung",
    "begriff": "Rückverfolgbarkeit",
    "erklaerung": "Möglichkeit, Herkunft und Bearbeitung eines Produkts nachzuvollziehen.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 393,
    "kategorie": "Qualitätssicherung",
    "begriff": "Prüfprotokoll",
    "erklaerung": "Dokumentation von Prüfschritten und Ergebnissen.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 397,
    "kategorie": "Qualitätssicherung",
    "begriff": "Wareneingangskontrolle",
    "erklaerung": "Prüfung eingehender Materialien und Produkte.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 398,
    "kategorie": "Qualitätssicherung",
    "begriff": "Prozesskontrolle",
    "erklaerung": "Überwachung relevanter Merkmale während der Herstellung.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 399,
    "kategorie": "Qualitätssicherung",
    "begriff": "Herstellerangaben",
    "erklaerung": "Produktspezifische Informationen und Vorgaben des Herstellers.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 806,
    "kategorie": "Qualitätssicherung",
    "begriff": "Prüfkriterium",
    "erklaerung": "Festgelegtes Merkmal, anhand dessen ein Produkt beurteilt wird.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 807,
    "kategorie": "Qualitätssicherung",
    "begriff": "Grenzmaß",
    "erklaerung": "Größtes oder kleinstes zulässiges Maß eines Bauteils.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 808,
    "kategorie": "Qualitätssicherung",
    "begriff": "Prüfintervall",
    "erklaerung": "Festgelegter zeitlicher Abstand zwischen wiederkehrenden Kontrollen.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 809,
    "kategorie": "Qualitätssicherung",
    "begriff": "Referenzmodell",
    "erklaerung": "Vergleichsmodell mit bekannten Merkmalen zur Beurteilung anderer Modelle.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 810,
    "kategorie": "Qualitätssicherung",
    "begriff": "Passungsindikator",
    "erklaerung": "Dünn aufgetragenes Hilfsmittel zur Sichtbarmachung störender Innenkontakte.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 811,
    "kategorie": "Qualitätssicherung",
    "begriff": "Reklamationsbearbeitung",
    "erklaerung": "Systematisches Erfassen, Bewerten und Bearbeiten einer Kundenbeanstandung.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 812,
    "kategorie": "Qualitätssicherung",
    "begriff": "Prüfplan",
    "erklaerung": "Festlegung von Prüfmerkmalen, Methoden, Zeitpunkten und Zuständigkeiten.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 813,
    "kategorie": "Qualitätssicherung",
    "begriff": "Sperrkennzeichnung",
    "erklaerung": "Markierung eines Produkts, das bis zur Klärung nicht weiterverwendet werden darf.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 357,
    "kategorie": "Qualitätssicherung",
    "begriff": "Messunsicherheit",
    "erklaerung": "Kennwert für die Streuung der einem Messwert zugeordneten möglichen Werte.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 358,
    "kategorie": "Qualitätssicherung",
    "begriff": "Richtigkeit",
    "erklaerung": "Nähe des Mittelwerts vieler Messungen zu einem Referenzwert.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 359,
    "kategorie": "Qualitätssicherung",
    "begriff": "Präzision",
    "erklaerung": "Übereinstimmung wiederholter Messwerte unter festgelegten Bedingungen.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 360,
    "kategorie": "Qualitätssicherung",
    "begriff": "Wiederholbarkeit",
    "erklaerung": "Präzision unter gleichen Messbedingungen in kurzer Zeit.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 361,
    "kategorie": "Qualitätssicherung",
    "begriff": "Reproduzierbarkeit",
    "erklaerung": "Präzision unter definiert veränderten Messbedingungen.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 362,
    "kategorie": "Qualitätssicherung",
    "begriff": "Kalibrierung",
    "erklaerung": "Ermittlung des Zusammenhangs zwischen Anzeige und Referenzwert ohne zwingende Justierung.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 363,
    "kategorie": "Qualitätssicherung",
    "begriff": "Justierung",
    "erklaerung": "Einstellung eines Messsystems zur Verringerung systematischer Abweichungen.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 364,
    "kategorie": "Qualitätssicherung",
    "begriff": "Validierung",
    "erklaerung": "Nachweis der Eignung für einen vorgesehenen Verwendungszweck.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 365,
    "kategorie": "Qualitätssicherung",
    "begriff": "Verifizierung",
    "erklaerung": "Nachweis, dass festgelegte Anforderungen erfüllt sind.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 394,
    "kategorie": "Qualitätssicherung",
    "begriff": "Qualitätsmanagement",
    "erklaerung": "Koordinierte Tätigkeiten zur Leitung und Lenkung hinsichtlich Qualität.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 395,
    "kategorie": "Qualitätssicherung",
    "begriff": "Audit",
    "erklaerung": "Systematische Prüfung anhand festgelegter Kriterien.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 396,
    "kategorie": "Qualitätssicherung",
    "begriff": "Risikobewertung",
    "erklaerung": "Beurteilung eines Risikos anhand festgelegter Kriterien.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 400,
    "kategorie": "Qualitätssicherung",
    "begriff": "Konformität",
    "erklaerung": "Erfüllung festgelegter Anforderungen.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 814,
    "kategorie": "Qualitätssicherung",
    "begriff": "Messauflösung",
    "erklaerung": "Kleinste unterscheidbare Änderung einer Messanzeige.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 815,
    "kategorie": "Qualitätssicherung",
    "begriff": "Messbereich",
    "erklaerung": "Werteintervall, innerhalb dessen ein Messgerät bestimmungsgemäß misst.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 816,
    "kategorie": "Qualitätssicherung",
    "begriff": "Nullpunktfehler",
    "erklaerung": "Abweichung der Anzeige vom erwarteten Nullwert.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 817,
    "kategorie": "Qualitätssicherung",
    "begriff": "Referenznormal",
    "erklaerung": "Messnormal, das als Bezugsgröße für weitere Messungen dient.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 818,
    "kategorie": "Qualitätssicherung",
    "begriff": "Systematische Messabweichung",
    "erklaerung": "Anteil der Messabweichung, der konstant bleibt oder vorhersehbar variiert.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 819,
    "kategorie": "Qualitätssicherung",
    "begriff": "Zufällige Messabweichung",
    "erklaerung": "Anteil der Messabweichung, der bei Wiederholungen unvorhersehbar schwankt.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 820,
    "kategorie": "Qualitätssicherung",
    "begriff": "Ishikawa-Diagramm",
    "erklaerung": "Grafische Gliederung möglicher Fehlerursachen nach Ursachengruppen.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 821,
    "kategorie": "Qualitätssicherung",
    "begriff": "Pareto-Analyse",
    "erklaerung": "Priorisierung von Fehlerarten anhand ihrer Häufigkeit oder Auswirkung.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 822,
    "kategorie": "Qualitätssicherung",
    "begriff": "Änderungsmanagement",
    "erklaerung": "Geregelte Bewertung, Freigabe und Dokumentation von Änderungen.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 823,
    "kategorie": "Qualitätssicherung",
    "begriff": "Prüfmittelfähigkeit",
    "erklaerung": "Eignung eines Messmittels für eine festgelegte Prüfaufgabe.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 824,
    "kategorie": "Qualitätssicherung",
    "begriff": "Prozessvalidierung",
    "erklaerung": "Dokumentierter Nachweis, dass ein Verfahren zuverlässig vorgegebene Ergebnisse liefert.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 825,
    "kategorie": "Qualitätssicherung",
    "begriff": "Abweichungsbericht",
    "erklaerung": "Dokumentation einer Nichterfüllung festgelegter Anforderungen.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 826,
    "kategorie": "Qualitätssicherung",
    "begriff": "Messsystemanalyse",
    "erklaerung": "Untersuchung der Streuungsanteile und Eignung eines gesamten Messsystems.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 827,
    "kategorie": "Qualitätssicherung",
    "begriff": "Gage R&R",
    "erklaerung": "Verfahren zur Abschätzung von Wiederhol- und Vergleichsstreuung eines Messsystems.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 828,
    "kategorie": "Qualitätssicherung",
    "begriff": "Prozessfähigkeitsindex Cp",
    "erklaerung": "Verhältnis der Toleranzbreite zur sechsfachen Prozessstandardabweichung.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 829,
    "kategorie": "Qualitätssicherung",
    "begriff": "Prozessfähigkeitsindex Cpk",
    "erklaerung": "Kennzahl der Prozessfähigkeit unter Berücksichtigung der Lage des Prozessmittelwerts.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 830,
    "kategorie": "Qualitätssicherung",
    "begriff": "Statistische Prozessregelung",
    "erklaerung": "Überwachung eines Prozesses anhand statistischer Methoden zur Erkennung besonderer Streuungsursachen.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 831,
    "kategorie": "Qualitätssicherung",
    "begriff": "Regelkarte",
    "erklaerung": "Zeitlich geordnete Darstellung von Prozesskennwerten mit statistischen Eingriffsgrenzen.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 832,
    "kategorie": "Qualitätssicherung",
    "begriff": "Eingriffsgrenze",
    "erklaerung": "Statistisch bestimmte Grenze zur Erkennung auffälliger Prozessveränderungen.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 833,
    "kategorie": "Qualitätssicherung",
    "begriff": "FMEA",
    "erklaerung": "Vorausschauende Analyse möglicher Fehlerarten, ihrer Folgen und Ursachen.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 834,
    "kategorie": "Qualitätssicherung",
    "begriff": "Risikoprioritätszahl",
    "erklaerung": "Produkt aus Bewertungszahlen für Bedeutung, Auftreten und Entdeckung in einer klassischen FMEA.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 835,
    "kategorie": "Qualitätssicherung",
    "begriff": "CAPA",
    "erklaerung": "System zur Bearbeitung von Korrektur- und Vorbeugungsmaßnahmen.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 836,
    "kategorie": "Qualitätssicherung",
    "begriff": "Wirksamkeitsprüfung",
    "erklaerung": "Nachweis, dass eine umgesetzte Maßnahme das angestrebte Ergebnis erreicht.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 837,
    "kategorie": "Qualitätssicherung",
    "begriff": "Metrologische Rückführbarkeit",
    "erklaerung": "Bezug eines Messergebnisses auf eine Referenz über eine dokumentierte Kalibrierkette.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 838,
    "kategorie": "Qualitätssicherung",
    "begriff": "Erweiterte Messunsicherheit",
    "erklaerung": "Mit einem Erweiterungsfaktor multiplizierte kombinierte Standardunsicherheit.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 839,
    "kategorie": "Qualitätssicherung",
    "begriff": "Unsicherheitsbudget",
    "erklaerung": "Zusammenstellung und Bewertung der Beiträge zur Unsicherheit eines Messergebnisses.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 840,
    "kategorie": "Qualitätssicherung",
    "begriff": "Messbias",
    "erklaerung": "Geschätzte systematische Abweichung eines Messsystems von einem Referenzwert.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 841,
    "kategorie": "Qualitätssicherung",
    "begriff": "Linearitätsabweichung",
    "erklaerung": "Änderung der systematischen Messabweichung über den Messbereich.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 842,
    "kategorie": "Qualitätssicherung",
    "begriff": "Messsystemstabilität",
    "erklaerung": "Beständigkeit der messtechnischen Eigenschaften über die Zeit.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 843,
    "kategorie": "Qualitätssicherung",
    "begriff": "Abbe-Fehler",
    "erklaerung": "Längenmessabweichung durch seitlichen Abstand der Messachse und eine Winkelabweichung.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 844,
    "kategorie": "Qualitätssicherung",
    "begriff": "Kosinusfehler",
    "erklaerung": "Messabweichung durch eine geneigte Messrichtung gegenüber der tatsächlichen Messstrecke.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 845,
    "kategorie": "Qualitätssicherung",
    "begriff": "Guard Band",
    "erklaerung": "Sicherheitsabstand zwischen Toleranzgrenze und Annahmegrenze bei Konformitätsentscheidungen.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 846,
    "kategorie": "Qualitätssicherung",
    "begriff": "Stichprobenprüfung",
    "erklaerung": "Beurteilung einer Gesamtheit anhand einer nach festgelegten Regeln ausgewählten Teilmenge.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 847,
    "kategorie": "Qualitätssicherung",
    "begriff": "Annahmekennlinie",
    "erklaerung": "Darstellung der Annahmewahrscheinlichkeit eines Stichprobenplans in Abhängigkeit vom Fehleranteil.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 848,
    "kategorie": "Qualitätssicherung",
    "begriff": "Fehlerfortpflanzung",
    "erklaerung": "Übertragung von Unsicherheiten der Eingangsgrößen auf ein berechnetes Ergebnis.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 849,
    "kategorie": "Qualitätssicherung",
    "begriff": "Bland-Altman-Analyse",
    "erklaerung": "Vergleich zweier Messverfahren anhand ihrer paarweisen Differenzen und Übereinstimmungsgrenzen.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 850,
    "kategorie": "Qualitätssicherung",
    "begriff": "Robustheitsprüfung",
    "erklaerung": "Untersuchung, ob ein Verfahren bei kleinen gezielten Parameteränderungen geeignete Ergebnisse liefert.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 401,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Desinfektion",
    "erklaerung": "Gezielte Inaktivierung oder Reduktion von Mikroorganismen auf ein für den Zweck sicheres Niveau.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 402,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "PSA",
    "erklaerung": "Persönliche Schutzausrüstung zum Schutz vor arbeitsbedingten Gefährdungen.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 403,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Kreuzkontamination",
    "erklaerung": "Unbeabsichtigte Übertragung von Verunreinigungen zwischen Personen oder Gegenständen.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 404,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Hygiene",
    "erklaerung": "Maßnahmen zur Erhaltung der Gesundheit und Vermeidung von Infektionen.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 405,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Kontamination",
    "erklaerung": "Verunreinigung durch unerwünschte Stoffe oder Mikroorganismen.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 406,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Dekontamination",
    "erklaerung": "Entfernung oder Reduktion gefährdender Verunreinigungen.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 407,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Sterilisation",
    "erklaerung": "Validierter Prozess zur Befreiung eines Produkts von lebensfähigen Mikroorganismen.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 408,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Asepsis",
    "erklaerung": "Maßnahmen zur Vermeidung mikrobieller Kontamination.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 409,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Antisepsis",
    "erklaerung": "Maßnahmen zur Reduktion oder Inaktivierung von Mikroorganismen auf lebendem Gewebe.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 410,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Händehygiene",
    "erklaerung": "Maßnahmen zur Reinigung, Desinfektion und Pflege der Hände.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 411,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Händedesinfektion",
    "erklaerung": "Anwendung eines geeigneten Desinfektionsmittels zur Keimreduktion an Händen.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 412,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Flächendesinfektion",
    "erklaerung": "Desinfektion geeigneter unbelebter Oberflächen.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 413,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Instrumentenaufbereitung",
    "erklaerung": "Abfolge geeigneter Schritte zur sicheren Wiederverwendung von Instrumenten.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 414,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Einwirkzeit",
    "erklaerung": "Vorgeschriebene Dauer des Kontakts eines Mittels mit der behandelten Oberfläche.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 415,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Gebrauchskonzentration",
    "erklaerung": "Für eine konkrete Anwendung vorgesehene Konzentration eines Mittels.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 416,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Hygieneplan",
    "erklaerung": "Dokumentierte Festlegung erforderlicher Hygienemaßnahmen.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 417,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Infektionskette",
    "erklaerung": "Abfolge von Übertragungswegen zwischen Erregerquelle und empfänglichem Organismus.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 418,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Kontaktübertragung",
    "erklaerung": "Übertragung von Erregern durch direkten oder indirekten Kontakt.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 419,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Aerosol",
    "erklaerung": "Gemisch aus Gas und darin schwebenden festen oder flüssigen Partikeln.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 420,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Feinstaub",
    "erklaerung": "Luftgetragene kleine Partikel mit definierten aerodynamischen Eigenschaften.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 421,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Absaugung",
    "erklaerung": "Erfassung und Abführung luftgetragener Verunreinigungen.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 422,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Quellenabsaugung",
    "erklaerung": "Erfassung von Emissionen möglichst nahe am Entstehungsort.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 423,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Lüftung",
    "erklaerung": "Austausch von Raumluft zur Verbesserung der Luftqualität.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 424,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Atemschutz",
    "erklaerung": "Schutz der Atemwege durch geeignete Atemschutzgeräte.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 425,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Partikelfilter",
    "erklaerung": "Filter zur Abscheidung luftgetragener Partikel.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 426,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Schutzbrille",
    "erklaerung": "Augenschutz gegen geeignete mechanische oder chemische Gefährdungen.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 427,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Gesichtsschutz",
    "erklaerung": "Schutzausrüstung zur Abdeckung des Gesichts gegen geeignete Gefährdungen.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 428,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Schutzhandschuhe",
    "erklaerung": "Handschutz, der passend zur jeweiligen Gefährdung ausgewählt wird.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 429,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Gehörschutz",
    "erklaerung": "Schutzausrüstung zur Verringerung der Lärmbelastung am Ohr.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 430,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Schutzkleidung",
    "erklaerung": "Kleidung zum Schutz vor bestimmten arbeitsbedingten Gefährdungen.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 431,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Gefährdungsbeurteilung",
    "erklaerung": "Systematische Ermittlung und Bewertung arbeitsbedingter Gefährdungen.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 432,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Gefahrstoff",
    "erklaerung": "Stoff oder Gemisch mit gefährlichen Eigenschaften im rechtlichen Sinn.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 433,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Sicherheitsdatenblatt",
    "erklaerung": "Dokument mit Informationen zur sicheren Verwendung eines Stoffs oder Gemischs.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 434,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Betriebsanweisung",
    "erklaerung": "Arbeitsplatzbezogene Vorgabe zum sicheren Umgang mit Gefährdungen.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 435,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Unterweisung",
    "erklaerung": "Vermittlung arbeitsplatzbezogener Sicherheitsinformationen und Verhaltensregeln.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 436,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "GHS",
    "erklaerung": "Global harmonisiertes System zur Einstufung und Kennzeichnung von Chemikalien.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 437,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Gefahrenpiktogramm",
    "erklaerung": "Grafisches Symbol zur Kennzeichnung einer Gefahr.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 438,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "H-Satz",
    "erklaerung": "Standardisierter Hinweis auf eine chemische Gefahr.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 439,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "P-Satz",
    "erklaerung": "Standardisierter Sicherheitshinweis für den Umgang mit Chemikalien.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 440,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Arbeitsplatzgrenzwert",
    "erklaerung": "Grenzwert für die zeitlich gewichtete Konzentration eines Stoffs in der Arbeitsplatzluft.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 441,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Substitution",
    "erklaerung": "Ersatz eines gefährdenden Stoffs oder Verfahrens durch eine weniger gefährdende Alternative.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 442,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "STOP-Prinzip",
    "erklaerung": "Rangfolge von Substitution, technischen, organisatorischen und persönlichen Schutzmaßnahmen.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 443,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Ergonomie",
    "erklaerung": "Anpassung von Arbeit und Arbeitsplatz an menschliche Fähigkeiten und Bedürfnisse.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 444,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Brandschutz",
    "erklaerung": "Maßnahmen zur Vermeidung und Begrenzung von Bränden.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 445,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Fluchtweg",
    "erklaerung": "Vorgesehener Weg zum Verlassen eines Gefahrenbereichs.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 446,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Erste Hilfe",
    "erklaerung": "Unmittelbare Hilfsmaßnahmen bei Verletzungen oder akuten Erkrankungen.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 447,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Arbeitsunfall",
    "erklaerung": "Unfall im Zusammenhang mit einer versicherten Tätigkeit nach gesetzlichen Voraussetzungen.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 448,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Abfalltrennung",
    "erklaerung": "Getrennte Erfassung von Abfällen entsprechend ihren Eigenschaften und Entsorgungswegen.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 449,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Sonderabfall",
    "erklaerung": "Umgangssprachliche Bezeichnung für Abfälle mit besonderen Entsorgungsanforderungen.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 450,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Hautschutzplan",
    "erklaerung": "Festlegung geeigneter Maßnahmen zum Schutz, zur Reinigung und Pflege der Haut.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 851,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Schmierinfektion",
    "erklaerung": "Übertragung von Krankheitserregern durch verunreinigte Hände oder Gegenstände.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 852,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Reinbereich",
    "erklaerung": "Arbeitszone für bereits hygienisch aufbereitete Gegenstände.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 853,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Unreinbereich",
    "erklaerung": "Arbeitszone zur Annahme und Bearbeitung potenziell kontaminierter Gegenstände.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 854,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Schutzleiter",
    "erklaerung": "Elektrischer Leiter, der berührbare leitfähige Gehäuse in die Schutzmaßnahme einbindet.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 855,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Not-Aus",
    "erklaerung": "Einrichtung zum Abschalten einer Energieversorgung im Notfall.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 856,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Not-Halt",
    "erklaerung": "Einrichtung zum schnellen Stillsetzen gefährlicher Maschinenbewegungen.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 857,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Augenspülstation",
    "erklaerung": "Einrichtung zum sofortigen Spülen der Augen nach einer Verunreinigung.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 858,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Sammelstelle",
    "erklaerung": "Festgelegter Treffpunkt nach der Räumung eines Gebäudes.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 859,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Hautreinigung",
    "erklaerung": "Entfernung von Verschmutzungen der Haut mit geeigneten Reinigungsmitteln.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 860,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Hautpflege",
    "erklaerung": "Unterstützung der Hautbarriere durch geeignete Pflegeprodukte.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 861,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Stichverletzung",
    "erklaerung": "Verletzung durch einen spitzen Gegenstand mit möglichem Infektionsrisiko.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 862,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Schnittschutz",
    "erklaerung": "Maßnahmen zur Verringerung von Verletzungen durch scharfe Kanten.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 863,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Schutzhaube",
    "erklaerung": "Abdeckung zur Abschirmung gefährlicher Maschinenbereiche.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 864,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Verschlucken",
    "erklaerung": "Aufnahme eines Stoffes über den Mund in den Verdauungstrakt.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 865,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Abzug",
    "erklaerung": "Belüftete Einhausung zur Erfassung und Abführung freigesetzter Stoffe.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 866,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Viruzidie",
    "erklaerung": "Wirksamkeit eines Desinfektionsmittels gegen behüllte und unbehüllte Viren.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 867,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Bakterizidie",
    "erklaerung": "Eigenschaft eines Mittels, Bakterien abzutöten.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 868,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Fungizidie",
    "erklaerung": "Eigenschaft eines Mittels, Pilze abzutöten.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 869,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Sporizidie",
    "erklaerung": "Wirksamkeit gegen bakterielle Sporen.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 870,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Sensibilisierung",
    "erklaerung": "Entstehung einer erhöhten spezifischen Immunreaktionsbereitschaft gegenüber einem Stoff.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 871,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Kontaktdermatitis",
    "erklaerung": "Entzündliche Hautreaktion nach Kontakt mit reizenden oder allergieauslösenden Stoffen.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 872,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Feuchtarbeit",
    "erklaerung": "Berufliche Tätigkeit mit hautbelastendem Wasserkontakt oder vergleichbaren Belastungen nach den einschlägigen Regeln.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 873,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Expositionsdauer",
    "erklaerung": "Zeitspanne, während der eine Person einem Arbeitsstoff oder einer Einwirkung ausgesetzt ist.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 874,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Gefahrstoffverzeichnis",
    "erklaerung": "Übersicht der im Betrieb verwendeten Gefahrstoffe mit vorgeschriebenen Angaben.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 875,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Schutzstufe",
    "erklaerung": "Zuordnung biologischer Tätigkeiten zu einem abgestuften System von Schutzmaßnahmen.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 876,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Alveolengängige Staubfraktion",
    "erklaerung": "Anteil luftgetragener Partikel, der bis in die Lungenbläschen gelangen kann.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 877,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Einatembare Staubfraktion",
    "erklaerung": "Anteil luftgetragener Partikel, der durch Mund und Nase aufgenommen werden kann.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 878,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Quarzfeinstaub",
    "erklaerung": "Feine Partikel kristallinen Siliciumdioxids mit gesundheitsschädlicher Wirkung beim Einatmen.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 879,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Silikose",
    "erklaerung": "Durch Einatmen kristallinen Siliciumdioxidstaubs verursachte Lungenerkrankung.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 880,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Biologischer Grenzwert",
    "erklaerung": "Arbeitsmedizinisch-toxikologisch abgeleiteter Grenzwert eines Stoffes oder seiner Marker in biologischem Material.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 881,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Biomonitoring",
    "erklaerung": "Bestimmung von Arbeitsstoffen oder deren Wirkungsmarkern in biologischem Material zur Expositionsbeurteilung.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 882,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Schichtmittelwert",
    "erklaerung": "Über eine Arbeitsschicht zeitlich gemittelte Expositionskonzentration.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 883,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Kurzzeitwert",
    "erklaerung": "Vorgabe zur Begrenzung kurzzeitiger Konzentrationsspitzen eines Arbeitsstoffes.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 884,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Expositionsmessung",
    "erklaerung": "Messtechnische Ermittlung der Belastung durch einen Arbeitsstoff am Arbeitsplatz.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 885,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Dermale Exposition",
    "erklaerung": "Einwirkung eines Stoffes auf die Haut.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 886,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Inhalative Exposition",
    "erklaerung": "Aufnahme oder Einwirkung eines Stoffes über die Atemwege.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 887,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Permeation",
    "erklaerung": "Durchtritt eines Stoffes auf molekularer Ebene durch ein Schutzmaterial.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 888,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Penetration",
    "erklaerung": "Durchtritt eines Stoffes durch Poren, Nähte oder Fehlstellen eines Schutzmaterials.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 889,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Handschuhdegradation",
    "erklaerung": "Veränderung der Materialeigenschaften eines Handschuhs durch Chemikalienkontakt.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 890,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Durchbruchzeit",
    "erklaerung": "Unter definierten Prüfbedingungen ermittelte Zeit bis zum festgelegten Stoffdurchtritt durch ein Schutzmaterial.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 891,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "HEPA-Filter",
    "erklaerung": "Hochleistungsfilter zur Abscheidung luftgetragener Partikel nach definierter Filterklasse.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 892,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Abscheidegrad",
    "erklaerung": "Anteil der zugeführten Partikel, den ein Abscheidesystem zurückhält.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 893,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Erfassungsgeschwindigkeit",
    "erklaerung": "Luftgeschwindigkeit am Freisetzungsort zur Aufnahme von Verunreinigungen durch eine Absaugung.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 894,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Luftwechselrate",
    "erklaerung": "Verhältnis des pro Stunde ausgetauschten Luftvolumens zum Raumvolumen.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 895,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Differenzdrucküberwachung",
    "erklaerung": "Kontrolle des Druckunterschieds etwa über einem Filter zur Beurteilung seines Betriebszustands.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 896,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Logarithmische Keimreduktion",
    "erklaerung": "Angabe der Verringerung lebensfähiger Keime in Zehnerpotenzen.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 897,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Proteinfixierung",
    "erklaerung": "Anhaften oder Verfestigen von Eiweißrückständen auf Oberflächen durch bestimmte Einwirkungen.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 898,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Postexpositionsprophylaxe",
    "erklaerung": "Medizinische Maßnahmen nach möglichem Erregerkontakt zur Verringerung des Infektionsrisikos.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 899,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Akzeptanzkonzentration",
    "erklaerung": "Risikobezogene Konzentration eines krebserzeugenden Arbeitsstoffes, die dem festgelegten Akzeptanzrisiko entspricht.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 900,
    "kategorie": "Hygiene und Arbeitsschutz",
    "begriff": "Toleranzkonzentration",
    "erklaerung": "Risikobezogene Konzentration eines krebserzeugenden Arbeitsstoffes, die dem festgelegten Toleranzrisiko entspricht.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 901,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Harztank",
    "erklaerung": "Behälter für flüssiges Photopolymer im Harzdrucker.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 902,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Tankfolie",
    "erklaerung": "Lichtdurchlässige Trennfolie am Boden eines Harztanks.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 903,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Druckauftrag",
    "erklaerung": "Datensatz mit den Einstellungen und Objekten eines Druckvorgangs.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 904,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Druckschicht",
    "erklaerung": "Ein einzelner Materialquerschnitt des schichtweise aufgebauten Bauteils.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 905,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Druckraum",
    "erklaerung": "Für die Herstellung eines Bauteils verfügbarer Bereich im Drucker.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 906,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Druckkopf",
    "erklaerung": "Baugruppe zur gezielten Abgabe von Material bei bestimmten Druckverfahren.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 907,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Filament",
    "erklaerung": "Strangförmiges Ausgangsmaterial für die Materialextrusion.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 908,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Druckdüse",
    "erklaerung": "Öffnung zur dosierten Ausgabe von Druckmaterial.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 909,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Harzkartusche",
    "erklaerung": "Wechselbarer Vorratsbehälter für flüssiges Druckmaterial.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 910,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Harzmischer",
    "erklaerung": "Vorrichtung zum Homogenisieren eines flüssigen Druckmaterials.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 911,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Waschstation",
    "erklaerung": "Gerät zum Entfernen anhaftenden ungehärteten Harzes von Druckteilen.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 912,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Lichthärtegerät",
    "erklaerung": "Gerät zur lichtgestützten abschließenden Aushärtung geeigneter Druckteile.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 913,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Druckmodell",
    "erklaerung": "Additiv hergestellte physische Wiedergabe einer digitalen Modellsituation.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 914,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Gedruckte Bohrschablone",
    "erklaerung": "Additiv gefertigte Führung für die geplante Positionierung chirurgischer Bohrungen.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 915,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Schienenharz",
    "erklaerung": "Für die Herstellung bestimmter dentaler Schienen vorgesehenes Photopolymer.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 916,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Modellharz",
    "erklaerung": "Druckmaterial zur Herstellung dentaler Arbeits- oder Situationsmodelle.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 917,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Gussfähiges Druckharz",
    "erklaerung": "Material für gedruckte verlorene Formen mit abgestimmtem Ausbrennverhalten.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 918,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Prothesenbasisharz",
    "erklaerung": "Für den Druck von Prothesenbasen vorgesehenes Material.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 919,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Prothesenzahnharz",
    "erklaerung": "Für additiv gefertigte Prothesenzähne vorgesehenes Material.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 920,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Druckdatei",
    "erklaerung": "Vom Drucksystem verarbeitbare Datei mit Fertigungsinformationen.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 921,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Druckvorschau",
    "erklaerung": "Darstellung des geplanten Aufbaus vor Beginn der Fertigung.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 922,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Druckzeit",
    "erklaerung": "Zeitspanne für den eigentlichen additiven Aufbau eines Auftrags.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 923,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Materialverbrauch",
    "erklaerung": "Für einen Druckauftrag benötigte Menge an Ausgangsmaterial.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 924,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Harzfilter",
    "erklaerung": "Sieb zum Abtrennen fester Partikel aus flüssigem Druckharz.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 925,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Druckabbruch",
    "erklaerung": "Vorzeitige Beendigung eines laufenden additiven Fertigungsauftrags.",
    "schwierigkeit": "Grundlage"
  },
  {
    "id": 926,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Materialextrusion",
    "erklaerung": "Additives Verfahren, bei dem Material gezielt durch eine Öffnung abgegeben wird.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 927,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Material Jetting",
    "erklaerung": "Additives Verfahren mit gezieltem Auftrag einzelner Materialtröpfchen.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 928,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Binder Jetting",
    "erklaerung": "Additives Verfahren, bei dem ein Bindemittel selektiv Pulverpartikel verbindet.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 929,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Pulverbettfusion",
    "erklaerung": "Additives Verfahren mit selektiver thermischer Verbindung von Pulverbereichen.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 930,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Wannenphotopolymerisation",
    "erklaerung": "Additives Verfahren mit selektiver Lichthärtung eines flüssigen Photopolymers in einer Wanne.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 931,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Laserpulverbettschmelzen",
    "erklaerung": "Verfahren, bei dem ein Laser ausgewählte Bereiche eines Metallpulverbetts aufschmilzt.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 932,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Fused Filament Fabrication (FFF)",
    "erklaerung": "Materialextrusion mit einem erwärmten thermoplastischen Filament.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 933,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Raft",
    "erklaerung": "Zusätzliche gedruckte Grundstruktur zwischen Bauteilstützen und Baufläche.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 934,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Bodenschichten",
    "erklaerung": "Erste Drucklagen mit häufig gesonderten Belichtungseinstellungen zur Haftung.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 935,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Übergangsschichten",
    "erklaerung": "Lagen zwischen Boden- und Normalschichten mit abgestuften Prozessparametern.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 936,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Hohllegung",
    "erklaerung": "Digitale Gestaltung eines Druckobjekts mit innerem Hohlraum zur Materialeinsparung.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 937,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Entleerungsöffnung",
    "erklaerung": "Öffnung zum Abführen von flüssigem Restharz aus einem hohlen Druckteil.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 938,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Belüftungsöffnung",
    "erklaerung": "Öffnung zum Druckausgleich in einem Hohlkörper während der Fertigung oder Reinigung.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 939,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Infill",
    "erklaerung": "Innere Füllstruktur eines additiv gefertigten Bauteils.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 940,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Wandanzahl",
    "erklaerung": "Anzahl der nebeneinander angeordneten Konturbahnen beim Extrusionsdruck.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 941,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Bridging",
    "erklaerung": "Drucken einer frei überspannten Strecke zwischen zwei tragenden Bereichen.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 942,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Überhang",
    "erklaerung": "Bauteilbereich, der seitlich über darunterliegende Drucklagen hinausragt.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 943,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Druckinsel",
    "erklaerung": "Separater Schichtbereich ohne Verbindung zu bereits aufgebautem Material.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 944,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Stützstamm",
    "erklaerung": "Tragender Hauptabschnitt einer gedruckten Hilfsstütze.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 945,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Stützspitze",
    "erklaerung": "Endbereich einer Hilfsstütze mit Kontakt zum Druckobjekt.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 946,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Stützabstand",
    "erklaerung": "Abstand zwischen benachbarten Hilfsstützen eines Druckobjekts.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 947,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Waschmedium",
    "erklaerung": "Für die Reinigung eines bestimmten Druckmaterials vorgesehenes Flüssigmedium.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 948,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Zwischentrocknung",
    "erklaerung": "Entfernung verbliebener Reinigungsflüssigkeit vor einem weiteren Prozessschritt.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 949,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Grünteil",
    "erklaerung": "Noch nicht abschließend verfestigtes additiv gefertigtes Bauteil.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 950,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Entbindern",
    "erklaerung": "Entfernung organischer Bindemittel aus einem pulverhaltigen Formkörper vor der Endverdichtung.",
    "schwierigkeit": "Aufbau"
  },
  {
    "id": 951,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Schichtversatz",
    "erklaerung": "Seitliche Fehlpositionierung aufeinanderfolgender Drucklagen.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 952,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Delamination beim Druck",
    "erklaerung": "Trennung benachbarter Drucklagen infolge unzureichender Verbindung oder Belastung.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 953,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Treppenstufeneffekt",
    "erklaerung": "Stufenartige Annäherung geneigter Oberflächen durch diskrete Drucklagen.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 954,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Elefantenfuß",
    "erklaerung": "Seitliche Aufweitung der unteren Bauteillagen gegenüber der Sollkontur.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 955,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Harzverschleppung",
    "erklaerung": "Übertragung anhaftenden flüssigen Druckmaterials in nachfolgende Prozessbereiche.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 956,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Saugeffekt im Harzdruck",
    "erklaerung": "Unterdruckbedingte Belastung bei der Trennung geschlossener Hohlquerschnitte von der Tankfolie.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 957,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Hubgeschwindigkeit",
    "erklaerung": "Geschwindigkeit der vertikalen Bewegung zur Trennung und Neupositionierung einer Drucklage.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 958,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Rückfahrgeschwindigkeit",
    "erklaerung": "Geschwindigkeit der Plattformbewegung zurück zur nächsten Belichtungsposition.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 959,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Harznachfluss",
    "erklaerung": "Einströmen flüssigen Photopolymers in den Spalt für die nächste Drucklage.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 960,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Beruhigungszeit",
    "erklaerung": "Warteintervall zur Stabilisierung des Harzes vor der nächsten Belichtung.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 961,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Belichtungsmatrix",
    "erklaerung": "Anordnung von Testfeldern mit unterschiedlichen Belichtungsparametern.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 962,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Graustufenbelichtung",
    "erklaerung": "Räumliche Abstufung der wirksamen Lichtdosis durch unterschiedliche Intensitäten oder Einschaltzeiten.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 963,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Kantenglättung beim Druck",
    "erklaerung": "Digitale Reduktion sichtbarer Rasterkanten durch abgestufte Randpixel.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 964,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "XY-Skalierung",
    "erklaerung": "Gezielte Größenanpassung der Druckgeometrie in der horizontalen Ebene.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 965,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Z-Skalierung",
    "erklaerung": "Gezielte Größenanpassung der Druckgeometrie entlang der Aufbauachse.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 966,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Druckbett-Nivellierung",
    "erklaerung": "Ausrichtung der Baufläche zur vorgesehenen ersten Materiallage.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 967,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Düsenverstopfung",
    "erklaerung": "Blockierung des Materialaustritts bei einem extrusionsbasierten Drucksystem.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 968,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Stringing",
    "erklaerung": "Bildung dünner Materialfäden zwischen getrennten Bereichen beim Extrusionsdruck.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 969,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Retraktion",
    "erklaerung": "Zeitweises Zurückziehen des Filaments zur Verringerung ungewollten Materialaustritts.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 970,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Pulverauftrag",
    "erklaerung": "Verteilung einer neuen Pulverschicht auf der Baufläche.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 971,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Recoater",
    "erklaerung": "Vorrichtung zur gleichmäßigen Verteilung von Pulver im Pulverbettverfahren.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 972,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Schutzgasatmosphäre",
    "erklaerung": "Kontrollierte Gasumgebung zur Begrenzung unerwünschter Reaktionen während der Fertigung.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 973,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Pulverrecycling",
    "erklaerung": "Aufbereitung und kontrollierte Wiederverwendung nicht verbrauchten Druckpulvers.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 974,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Auspacken des Pulverbetts",
    "erklaerung": "Freilegen gefertigter Bauteile aus dem umgebenden losen Pulver.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 975,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Druckrichtungsabhängigkeit",
    "erklaerung": "Abhängigkeit der Bauteileigenschaften von ihrer Orientierung im additiven Aufbau.",
    "schwierigkeit": "Vertiefung"
  },
  {
    "id": 976,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Kritische Belichtungsdosis",
    "erklaerung": "Mindestlichtenergie pro Fläche für den Beginn der Gelbildung im Photopolymermodell.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 977,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Optische Eindringtiefe",
    "erklaerung": "Charakteristische Tiefe, in der die Lichtintensität im Harz auf den Faktor 1/e abnimmt.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 978,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Gelpunkt",
    "erklaerung": "Zustand der Reaktion, bei dem erstmals ein durchgehendes Polymernetzwerk entsteht.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 979,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Photobleichung",
    "erklaerung": "Abnahme der Lichtabsorption eines lichtempfindlichen Stoffes während der Bestrahlung.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 980,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Dunkelreaktion",
    "erklaerung": "Fortsetzung chemischer Reaktionen nach dem Ende der Lichtbestrahlung.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 981,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Konversionsgradient",
    "erklaerung": "Räumliche Änderung des Anteils umgesetzter reaktiver Gruppen im Druckteil.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 982,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Lichtdosis-Homogenität",
    "erklaerung": "Gleichmäßigkeit der zugeführten Strahlungsenergie pro Fläche im Belichtungsfeld.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 983,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Optische Punktspreizfunktion",
    "erklaerung": "Beschreibung der räumlichen Lichtverteilung eines ideal punktförmigen Bildsignals.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 984,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Modulationstransferfunktion",
    "erklaerung": "Beschreibung der Kontrastübertragung eines optischen Systems in Abhängigkeit von der Ortsfrequenz.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 985,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Telezentrische Projektion",
    "erklaerung": "Optische Abbildung mit weitgehend parallelen Hauptstrahlen auf der relevanten Bild- oder Objektseite.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 986,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Projektionsverzeichnung",
    "erklaerung": "Ortsabhängige geometrische Abweichung des projizierten Bildes von der Sollform.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 987,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Pixelübersprechen",
    "erklaerung": "Unbeabsichtigte Beeinflussung benachbarter Bildpunkte durch Lichtausbreitung oder Systemeffekte.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 988,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Vitrifikation",
    "erklaerung": "Übergang eines reagierenden Polymers in einen glasartigen Zustand mit eingeschränkter molekularer Beweglichkeit.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 989,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Reaktionsdiffusion",
    "erklaerung": "Kopplung chemischer Reaktionen mit dem Stofftransport durch Diffusion.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 990,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Harzalterung durch Streulicht",
    "erklaerung": "Unbeabsichtigte Veränderung des flüssigen Druckmaterials durch wiederholte indirekte Lichteinwirkung.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 991,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Volumetrische additive Fertigung",
    "erklaerung": "Erzeugung dreidimensionaler Strukturen durch räumlich gesteuerte Materialverfestigung im Volumen.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 992,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Zwei-Photonen-Polymerisation",
    "erklaerung": "Lokalisierte Photoreaktion durch nahezu gleichzeitige Absorption zweier Photonen.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 993,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Kontinuierliche Flüssiggrenzflächenfertigung",
    "erklaerung": "Harzdruck mit einer reaktionsgehemmten Grenzschicht, die einen kontinuierlichen Aufbau ermöglicht.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 994,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Hatch-Abstand",
    "erklaerung": "Abstand zwischen benachbarten Laserbelichtungsbahnen im Pulverbett.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 995,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Volumetrische Energiedichte",
    "erklaerung": "Vereinfachte Kenngröße der Laserenergie bezogen auf das bearbeitete Volumen.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 996,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Keyhole-Porosität",
    "erklaerung": "Porenbildung durch Instabilität einer tiefen dampfgefüllten Vertiefung im Schmelzbad.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 997,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Bindefehlerporosität",
    "erklaerung": "Hohlraumbildung infolge unvollständiger Verbindung benachbarter Schmelzbereiche.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 998,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Balling-Effekt",
    "erklaerung": "Aufbrechen einer flüssigen Schmelzspur in einzelne Tropfen durch Oberflächeninstabilität.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 999,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Schmelzbadüberwachung",
    "erklaerung": "Sensorische Erfassung von Signalen des lokalen Schmelzbereichs während des Metallpulverdrucks.",
    "schwierigkeit": "Meisterhaft"
  },
  {
    "id": 1000,
    "kategorie": "3D-Druck und additive Fertigung",
    "begriff": "Scanvektorrotation",
    "erklaerung": "Änderung der Richtung von Laserbelichtungsbahnen zwischen aufeinanderfolgenden Pulverlagen.",
    "schwierigkeit": "Meisterhaft"
  }
];
