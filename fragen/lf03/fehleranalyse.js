window.TRAININGS = window.TRAININGS || {};
window.TRAININGS["lf3-fehleranalyse"] = {
  "title": "LF 3 – Fehleranalyse",
  "analysisCases": [
    {
      "title": "Passung und übermäßige Retention",
      "situation": "Eine gefräste PMMA-Schiene lässt sich nur mit erheblichem Kraftaufwand einsetzen und entnehmen. Im Prämolarenbereich wurden ausgeprägte Unterschnitte nicht ausreichend berücksichtigt.",
      "details": [
        [
          "Verfahren",
          "Fräsen"
        ],
        [
          "Werkstoff",
          "PMMA"
        ],
        [
          "Einsetzen",
          "Erhöhter Widerstand"
        ],
        [
          "Problembereich",
          "Prämolaren"
        ],
        [
          "Unterschnittanalyse",
          "Unzureichend"
        ],
        [
          "Freigabe",
          "Gesperrt"
        ]
      ],
      "task": "01   Fehler analysieren\n\n02   Maßnahme beurteilen\n\n03   Qualität sichern\n\nErkennen. Analysieren. Verbessern."
    },
    {
      "title": "Rissbildung und Materialstärke",
      "situation": "Nach kurzer Tragezeit zeigt eine Schiene einen Riss am Übergang von Kaufläche zum Rand. Die Mindeststärke wurde lokal unterschritten; der Übergang ist scharfkantig.",
      "details": [
        [
          "Mindeststärke (Beispiel)",
          "1,50 mm"
        ],
        [
          "Iststärke",
          "0,85 mm"
        ],
        [
          "Geometrie",
          "Scharfkantig"
        ],
        [
          "Oberfläche",
          "Schleifspuren"
        ],
        [
          "Belastung",
          "Wiederkehrend"
        ]
      ],
      "task": "04   Fehler analysieren\n\n05   Maßnahme beurteilen\n\n06   Qualität sichern\n\nErkennen. Analysieren. Verbessern."
    },
    {
      "title": "Statische und dynamische Okklusion",
      "situation": "Bei klinischer Eingliederung treten ungleichmäßige statische Kontakte und unerwünschte dynamische Seitenzahnkontakte auf. Ein verformtes Registrat wurde verwendet und die Gelenkbahnwerte wurden vertauscht.",
      "details": [
        [
          "Sitz",
          "Vollständig"
        ],
        [
          "Registrat",
          "Verformt"
        ],
        [
          "Gelenkbahn rechts Soll/Ist",
          "40° / 28°"
        ],
        [
          "Gelenkbahn links Soll/Ist",
          "28° / 40°"
        ],
        [
          "Statik",
          "Ungleichmäßig"
        ],
        [
          "Dynamik",
          "Störkontakte"
        ]
      ],
      "task": "07   Fehler analysieren\n\n08   Maßnahme beurteilen\n\n09   Qualität sichern\n\nErkennen. Analysieren. Verbessern."
    },
    {
      "title": "Kunststoffverarbeitung und Verbundversagen",
      "situation": "Der Aufbaukunststoff löst sich von der Tiefziehbasis. Die Trennfläche ist überwiegend glatt. Die Vorbehandlung wurde ausgelassen und der Flüssigkeitsanteil erhöht.",
      "details": [
        [
          "Schaden",
          "Ablösung"
        ],
        [
          "Trennfläche",
          "Glatt"
        ],
        [
          "Vorbehandlung",
          "Fehlt"
        ],
        [
          "Soll",
          "10 g / 4 ml"
        ],
        [
          "Ist",
          "10 g / 6 ml"
        ],
        [
          "Freigabe",
          "Gesperrt"
        ]
      ],
      "task": "10   Fehler analysieren\n\n11   Maßnahme beurteilen\n\n12   Qualität sichern\n\nErkennen. Analysieren. Verbessern."
    },
    {
      "title": "Additive Fertigung und Maßabweichungen",
      "situation": "Drei Schienen einer Charge passen nicht vollständig auf validierte Referenzmodelle. Die Konstruktionen stimmen mit den Referenzdaten überein. Nach einem Softwareupdate wurde ein nicht freigegebenes Druckprofil verwendet.",
      "details": [
        [
          "Werkstücke",
          "3"
        ],
        [
          "Fehler",
          "Passungsabweichungen"
        ],
        [
          "Konstruktion",
          "Geprüft"
        ],
        [
          "Referenzmodelle",
          "Maßhaltig"
        ],
        [
          "Druckprofil",
          "Nicht freigegeben"
        ],
        [
          "Charge",
          "Gesperrt"
        ]
      ],
      "task": "13   Fehler analysieren\n\n14   Maßnahme beurteilen\n\n15   Qualität sichern\n\nErkennen. Analysieren. Verbessern."
    }
  ],
  "questions": [
    {
      "question": "Welche Ursache erklärt die erhöhte Einsetz- und Entnahmekraft?",
      "options": [
        "Ungeeignete Nutzung anatomischer Unterschnitte",
        "Zu geringe Neigung der Führungsflächen",
        "Ungeeignete Verteilung statischer Kontakte",
        "Zu geringe Ausdehnung der Kauflächen"
      ],
      "correct": 0,
      "explanation": "Ausgeprägte Unterschnitte können bei starren Schienen mechanische Blockierungen erzeugen.",
      "merksatz": "Übermäßige Retention kann ein Passungsfehler sein.",
      "case": 0,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nEine gefräste PMMA-Schiene lässt sich nur mit erheblichem Kraftaufwand einsetzen und entnehmen. Im Prämolarenbereich wurden ausgeprägte Unterschnitte nicht ausreichend berücksichtigt.\n\n📋 Fehlerprotokoll\n\n• Verfahren: Fräsen\n\n• Werkstoff: PMMA\n\n• Einsetzen: Erhöhter Widerstand\n\n• Problembereich: Prämolaren\n\n• Unterschnittanalyse: Unzureichend\n\n• Freigabe: Gesperrt"
    },
    {
      "question": "Welche Korrektur ist fachgerecht?",
      "options": [
        "Schienenränder ohne Innenprüfung kürzen",
        "Gesamte Innenfläche gleichmäßig erweitern",
        "Funktionelle Kauflächen reduzieren",
        "Störende Innenbereiche gezielt korrigieren, wenn Stärke und Retention erhalten bleiben"
      ],
      "correct": 3,
      "explanation": "Lokale Korrekturen können helfen; bei nicht sicher korrigierbarer Geometrie ist eine Neuanfertigung nötig.",
      "merksatz": "Passungsfehler ursachenbezogen korrigieren.",
      "case": 0,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nEine gefräste PMMA-Schiene lässt sich nur mit erheblichem Kraftaufwand einsetzen und entnehmen. Im Prämolarenbereich wurden ausgeprägte Unterschnitte nicht ausreichend berücksichtigt.\n\n📋 Fehlerprotokoll\n\n• Verfahren: Fräsen\n\n• Werkstoff: PMMA\n\n• Einsetzen: Erhöhter Widerstand\n\n• Problembereich: Prämolaren\n\n• Unterschnittanalyse: Unzureichend\n\n• Freigabe: Gesperrt"
    },
    {
      "question": "Welche Maßnahme verhindert Wiederholungsfehler?",
      "options": [
        "Individuelle Einschubrichtungs- und Unterschnittanalyse",
        "Standardisierte Erhöhung der Schienenstärke",
        "Standardisierte Erweiterung aller Innenflächen",
        "Standardisierte Kürzung aller Ränder"
      ],
      "correct": 0,
      "explanation": "Anatomische Unterschiede erfordern individuelle Parameter.",
      "merksatz": "Individuelle Anatomie individuell berücksichtigen.",
      "case": 0,
      "part": 3,
      "prompt": "🔍 Qualität sichern\n\nEine gefräste PMMA-Schiene lässt sich nur mit erheblichem Kraftaufwand einsetzen und entnehmen. Im Prämolarenbereich wurden ausgeprägte Unterschnitte nicht ausreichend berücksichtigt.\n\n📋 Fehlerprotokoll\n\n• Verfahren: Fräsen\n\n• Werkstoff: PMMA\n\n• Einsetzen: Erhöhter Widerstand\n\n• Problembereich: Prämolaren\n\n• Unterschnittanalyse: Unzureichend\n\n• Freigabe: Gesperrt"
    },
    {
      "question": "Welche Kombination begünstigt den Riss?",
      "options": [
        "Hohe Materialstärke und gleichmäßige Spannungsverteilung",
        "Geringe Materialstärke und ausgeprägte Kerbwirkung",
        "Hohe Materialstärke und gerundete Übergänge",
        "Geringe Materialstärke und großflächige Abstützung"
      ],
      "correct": 1,
      "explanation": "Ein dünner Querschnitt und Kerben begünstigen Spannungsspitzen und Ermüdung.",
      "merksatz": "Kerbwirkung und Mindeststärke beachten.",
      "case": 1,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nNach kurzer Tragezeit zeigt eine Schiene einen Riss am Übergang von Kaufläche zum Rand. Die Mindeststärke wurde lokal unterschritten; der Übergang ist scharfkantig.\n\n📋 Fehlerprotokoll\n\n• Mindeststärke (Beispiel): 1,50 mm\n\n• Iststärke: 0,85 mm\n\n• Geometrie: Scharfkantig\n\n• Oberfläche: Schleifspuren\n\n• Belastung: Wiederkehrend"
    },
    {
      "question": "Welche Schadensbehebung ist sinnvoll?",
      "options": [
        "Neuanfertigung mit ausreichender Stärke und gerundeten Übergängen",
        "Rand kürzen und übrige Konstruktion beibehalten",
        "Riss oberflächlich glätten und polieren",
        "Riss verschließen und Geometrie beibehalten"
      ],
      "correct": 0,
      "explanation": "Eine oberflächliche Reparatur beseitigt die konstruktive Schwächung nicht zuverlässig.",
      "merksatz": "Schadensursache mit beseitigen.",
      "case": 1,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nNach kurzer Tragezeit zeigt eine Schiene einen Riss am Übergang von Kaufläche zum Rand. Die Mindeststärke wurde lokal unterschritten; der Übergang ist scharfkantig.\n\n📋 Fehlerprotokoll\n\n• Mindeststärke (Beispiel): 1,50 mm\n\n• Iststärke: 0,85 mm\n\n• Geometrie: Scharfkantig\n\n• Oberfläche: Schleifspuren\n\n• Belastung: Wiederkehrend"
    },
    {
      "question": "Welche Kontrolle hätte das Risiko vermindert?",
      "options": [
        "Kontrolle des gesamten Schienengewichts",
        "Kontrolle der mittleren Stärke vor Endbearbeitung",
        "Lokale Wandstärkenkontrolle nach Endbearbeitung",
        "Kontrolle der ursprünglichen Rohlingstärke"
      ],
      "correct": 2,
      "explanation": "Mittlere Stärken schließen lokale Schwachstellen nicht aus.",
      "merksatz": "Endstärke lokal prüfen.",
      "case": 1,
      "part": 3,
      "prompt": "🔍 Qualität sichern\n\nNach kurzer Tragezeit zeigt eine Schiene einen Riss am Übergang von Kaufläche zum Rand. Die Mindeststärke wurde lokal unterschritten; der Übergang ist scharfkantig.\n\n📋 Fehlerprotokoll\n\n• Mindeststärke (Beispiel): 1,50 mm\n\n• Iststärke: 0,85 mm\n\n• Geometrie: Scharfkantig\n\n• Oberfläche: Schleifspuren\n\n• Belastung: Wiederkehrend"
    },
    {
      "question": "Was erklärt die statischen Abweichungen unmittelbar?",
      "options": [
        "Vollständige Einzelkieferpassung",
        "Fehlerhafte Modellzuordnung durch verformtes Registrat",
        "Vollständige Abdeckung der Zahnreihe",
        "Seitenverkehrte Gelenkbahnneigungen"
      ],
      "correct": 1,
      "explanation": "Ein verformtes Registrat verfälscht die räumliche Zuordnung.",
      "merksatz": "Einzelkieferpassung garantiert keine Okklusion.",
      "case": 2,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nBei klinischer Eingliederung treten ungleichmäßige statische Kontakte und unerwünschte dynamische Seitenzahnkontakte auf. Ein verformtes Registrat wurde verwendet und die Gelenkbahnwerte wurden vertauscht.\n\n📋 Fehlerprotokoll\n\n• Sitz: Vollständig\n\n• Registrat: Verformt\n\n• Gelenkbahn rechts Soll/Ist: 40° / 28°\n\n• Gelenkbahn links Soll/Ist: 28° / 40°\n\n• Statik: Ungleichmäßig\n\n• Dynamik: Störkontakte"
    },
    {
      "question": "Welche Folge haben vertauschte Gelenkbahnwerte?",
      "options": [
        "Fehlerhafte Wiedergabe anatomischer Zahnbreiten",
        "Fehlerhafte Simulation der Polymerisationsschrumpfung",
        "Fehlerhafte Wiedergabe der Innenflächen",
        "Fehlerhafte Simulation individueller Bewegungsbahnen"
      ],
      "correct": 3,
      "explanation": "Vertauschte Werte verändern die simulierten Bewegungsabläufe.",
      "merksatz": "Parameter seitenrichtig übertragen.",
      "case": 2,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nBei klinischer Eingliederung treten ungleichmäßige statische Kontakte und unerwünschte dynamische Seitenzahnkontakte auf. Ein verformtes Registrat wurde verwendet und die Gelenkbahnwerte wurden vertauscht.\n\n📋 Fehlerprotokoll\n\n• Sitz: Vollständig\n\n• Registrat: Verformt\n\n• Gelenkbahn rechts Soll/Ist: 40° / 28°\n\n• Gelenkbahn links Soll/Ist: 28° / 40°\n\n• Statik: Ungleichmäßig\n\n• Dynamik: Störkontakte"
    },
    {
      "question": "Welche Reihenfolge ist sinnvoll?",
      "options": [
        "Werte einstellen, Führung korrigieren, montieren",
        "Dynamik korrigieren, montieren, Statik prüfen",
        "Statik korrigieren, Werte einstellen, Registrat prüfen",
        "Relation sichern, montieren, Artikulator einstellen, Kontakte prüfen"
      ],
      "correct": 3,
      "explanation": "Erst eine korrekte Arbeitsgrundlage ermöglicht eine sichere Werkstückkorrektur.",
      "merksatz": "Erst Grundlage, dann Werkstück.",
      "case": 2,
      "part": 3,
      "prompt": "🔍 Qualität sichern\n\nBei klinischer Eingliederung treten ungleichmäßige statische Kontakte und unerwünschte dynamische Seitenzahnkontakte auf. Ein verformtes Registrat wurde verwendet und die Gelenkbahnwerte wurden vertauscht.\n\n📋 Fehlerprotokoll\n\n• Sitz: Vollständig\n\n• Registrat: Verformt\n\n• Gelenkbahn rechts Soll/Ist: 40° / 28°\n\n• Gelenkbahn links Soll/Ist: 28° / 40°\n\n• Statik: Ungleichmäßig\n\n• Dynamik: Störkontakte"
    },
    {
      "question": "Welches Versagen wird durch die glatte Trennfläche gestützt?",
      "options": [
        "Kohäsives Versagen im Tiefziehmaterial",
        "Mechanisches Versagen durch Modellmontage",
        "Adhäsives Versagen an der Grenzfläche",
        "Kohäsives Versagen im Aufbaukunststoff"
      ],
      "correct": 2,
      "explanation": "Adhäsives Versagen liegt an der Grenzfläche, kohäsives im Material.",
      "merksatz": "Adhäsion und Kohäsion unterscheiden.",
      "case": 3,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nDer Aufbaukunststoff löst sich von der Tiefziehbasis. Die Trennfläche ist überwiegend glatt. Die Vorbehandlung wurde ausgelassen und der Flüssigkeitsanteil erhöht.\n\n📋 Fehlerprotokoll\n\n• Schaden: Ablösung\n\n• Trennfläche: Glatt\n\n• Vorbehandlung: Fehlt\n\n• Soll: 10 g / 4 ml\n\n• Ist: 10 g / 6 ml\n\n• Freigabe: Gesperrt"
    },
    {
      "question": "Welche Folge kann der erhöhte Flüssigkeitsanteil haben?",
      "options": [
        "Veränderte Polymerisation und erhöhter Restmonomergehalt",
        "Zuverlässig höhere Vernetzungsdichte",
        "Veränderte Artikulatorparameter",
        "Zuverlässig geringere Schrumpfung"
      ],
      "correct": 0,
      "explanation": "Abweichende Mischungsverhältnisse können Materialeigenschaften beeinträchtigen.",
      "merksatz": "Mischungsverhältnis einhalten.",
      "case": 3,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nDer Aufbaukunststoff löst sich von der Tiefziehbasis. Die Trennfläche ist überwiegend glatt. Die Vorbehandlung wurde ausgelassen und der Flüssigkeitsanteil erhöht.\n\n📋 Fehlerprotokoll\n\n• Schaden: Ablösung\n\n• Trennfläche: Glatt\n\n• Vorbehandlung: Fehlt\n\n• Soll: 10 g / 4 ml\n\n• Ist: 10 g / 6 ml\n\n• Freigabe: Gesperrt"
    },
    {
      "question": "Welche Maßnahme berücksichtigt beide Fehler?",
      "options": [
        "Verlängerte Nachhärtung ohne Vorbehandlung",
        "Randverstärkung bei unverändertem Aufbau",
        "Systemkonforme Neuanfertigung mit Vorbehandlung und korrekter Dosierung",
        "Erneute Befestigung bei unveränderter Dosierung"
      ],
      "correct": 2,
      "explanation": "Beide Prozessabweichungen müssen behoben werden.",
      "merksatz": "Alle relevanten Ursachen berücksichtigen.",
      "case": 3,
      "part": 3,
      "prompt": "🔍 Qualität sichern\n\nDer Aufbaukunststoff löst sich von der Tiefziehbasis. Die Trennfläche ist überwiegend glatt. Die Vorbehandlung wurde ausgelassen und der Flüssigkeitsanteil erhöht.\n\n📋 Fehlerprotokoll\n\n• Schaden: Ablösung\n\n• Trennfläche: Glatt\n\n• Vorbehandlung: Fehlt\n\n• Soll: 10 g / 4 ml\n\n• Ist: 10 g / 6 ml\n\n• Freigabe: Gesperrt"
    },
    {
      "question": "Welche gemeinsame Ursache ist vorrangig zu untersuchen?",
      "options": [
        "Individuelle Zahnstellungsabweichung je Patient",
        "Systematische Maßabweichung durch ungeeignete Druckparameter",
        "Individuelle Einschubrichtungsabweichung je Konstruktion",
        "Individuelle Kieferrelationsabweichung je Patient"
      ],
      "correct": 1,
      "explanation": "Wiederkehrende Fehler derselben Charge sprechen für eine gemeinsame Prozessursache.",
      "merksatz": "Systematische Fehler systematisch untersuchen.",
      "case": 4,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nDrei Schienen einer Charge passen nicht vollständig auf validierte Referenzmodelle. Die Konstruktionen stimmen mit den Referenzdaten überein. Nach einem Softwareupdate wurde ein nicht freigegebenes Druckprofil verwendet.\n\n📋 Fehlerprotokoll\n\n• Werkstücke: 3\n\n• Fehler: Passungsabweichungen\n\n• Konstruktion: Geprüft\n\n• Referenzmodelle: Maßhaltig\n\n• Druckprofil: Nicht freigegeben\n\n• Charge: Gesperrt"
    },
    {
      "question": "Wie ist mit der Charge umzugehen?",
      "options": [
        "Außenflächen verstärken und nach Sichtprüfung freigeben",
        "Gesperrt halten, Prozessabweichung klären und systemkonform neu fertigen",
        "Nachbelichtung verlängern und nach Oberflächenprüfung freigeben",
        "Innenflächen ausschleifen und nach Passungsprüfung freigeben"
      ],
      "correct": 1,
      "explanation": "Ein ungeeignetes Profil kann auch weitere Werkstoffeigenschaften beeinträchtigen.",
      "merksatz": "Passung ersetzt keine Prozesskonformität.",
      "case": 4,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nDrei Schienen einer Charge passen nicht vollständig auf validierte Referenzmodelle. Die Konstruktionen stimmen mit den Referenzdaten überein. Nach einem Softwareupdate wurde ein nicht freigegebenes Druckprofil verwendet.\n\n📋 Fehlerprotokoll\n\n• Werkstücke: 3\n\n• Fehler: Passungsabweichungen\n\n• Konstruktion: Geprüft\n\n• Referenzmodelle: Maßhaltig\n\n• Druckprofil: Nicht freigegeben\n\n• Charge: Gesperrt"
    },
    {
      "question": "Welche Maßnahme verhindert Fehler nach Updates?",
      "options": [
        "Nachbelichtungszeiten nach jedem Update verlängern",
        "Wandstärken nach jedem Update erhöhen",
        "Freigegebene Profile prüfen und Prozess vor Produktion verifizieren",
        "Innenabstände nach jedem Update vergrößern"
      ],
      "correct": 2,
      "explanation": "Updates können Profile und Parameter verändern. Änderungen müssen dokumentiert geprüft werden.",
      "merksatz": "Prozessänderungen verifizieren.",
      "case": 4,
      "part": 3,
      "prompt": "🔍 Qualität sichern\n\nDrei Schienen einer Charge passen nicht vollständig auf validierte Referenzmodelle. Die Konstruktionen stimmen mit den Referenzdaten überein. Nach einem Softwareupdate wurde ein nicht freigegebenes Druckprofil verwendet.\n\n📋 Fehlerprotokoll\n\n• Werkstücke: 3\n\n• Fehler: Passungsabweichungen\n\n• Konstruktion: Geprüft\n\n• Referenzmodelle: Maßhaltig\n\n• Druckprofil: Nicht freigegeben\n\n• Charge: Gesperrt"
    }
  ],
  "intro": "LF 3 – Adjustierte Schienen herstellen\n\nVom Fehler zur fachgerechten Lösung.\n\nAnalysiere realistische Fehlersituationen aus dem Dentallabor. Erkenne Qualitätsmängel, beurteile mögliche Fehlerursachen und entscheide, welche Maßnahmen zur Korrektur und Fehlervermeidung geeignet sind.\n\n5\n\nFehlerfälle\n\n15\n\nTeilaufgaben\n\n15\n\nErreichbare Punkte\n\n📋 So ist dein Training aufgebaut\n\n01 – Fehler erkennen\n\nBeurteile die vorliegende Fehlersituation und identifiziere den Qualitätsmangel.\n\n02 – Fehlerursache analysieren\n\nErmittle anhand der vorliegenden Informationen die wahrscheinlichste Fehlerursache.\n\n03 – Korrekturmaßnahmen bestimmen\n\nWähle eine fachgerechte Maßnahme zur Fehlerbehebung oder Fehlervermeidung.\n\n💡 Hinweise zur Bearbeitung\n\n✓ Lies jede Fehlersituation aufmerksam durch.\n\n✓ Berücksichtige die angegebenen Werkstoffe und Fertigungsverfahren.\n\n✓ Unterscheide zwischen Fehlerbild, Fehlerursache und Korrekturmaßnahme.\n\n✓ Beachte die werkstoffbezogenen und fertigungstechnischen Anforderungen.\n\n✓ Wähle jeweils die fachlich zutreffendste Antwort aus.\n\nNach Abschluss deines Trainings erhältst du die richtigen Lösungen mit ausführlichen fachlichen Erklärungen und einprägsamen Merksätzen.\n\nErkennen. Analysieren. Verbessern.\n\nDein Wissen. Dein Handwerk. Deine Kompetenz."
};