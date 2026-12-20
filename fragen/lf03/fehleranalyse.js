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
        "Zu geringe Neigung der Führungsflächen",
        "Zu geringe Ausdehnung der Kauflächen",
        "Ungeeignete Verteilung statischer Kontakte",
        "Ungeeignete Nutzung anatomischer Unterschnitte"
      ],
      "correct": 3,
      "explanation": "Ausgeprägte Unterschnitte können bei starren Schienen mechanische Blockierungen erzeugen.",
      "merksatz": "Übermäßige Retention kann ein Passungsfehler sein.",
      "case": 0,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nEine gefräste PMMA-Schiene lässt sich nur mit erheblichem Kraftaufwand einsetzen und entnehmen. Im Prämolarenbereich wurden ausgeprägte Unterschnitte nicht ausreichend berücksichtigt.\n\n📋 Fehlerprotokoll\n\n• Verfahren: Fräsen\n\n• Werkstoff: PMMA\n\n• Einsetzen: Erhöhter Widerstand\n\n• Problembereich: Prämolaren\n\n• Unterschnittanalyse: Unzureichend\n\n• Freigabe: Gesperrt"
    },
    {
      "question": "Welche Korrektur ist fachgerecht?",
      "options": [
        "Störstellen bei erhaltener Mindeststärke und Retention korrigieren",
        "Gesamte Innenfläche gleichmäßig erweitern",
        "Funktionelle Kauflächen reduzieren",
        "Schienenränder ohne Innenprüfung kürzen"
      ],
      "correct": 0,
      "explanation": "Lokale Korrekturen können helfen; bei nicht sicher korrigierbarer Geometrie ist eine Neuanfertigung nötig.",
      "merksatz": "Passungsfehler ursachenbezogen korrigieren.",
      "case": 0,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nEine gefräste PMMA-Schiene lässt sich nur mit erheblichem Kraftaufwand einsetzen und entnehmen. Im Prämolarenbereich wurden ausgeprägte Unterschnitte nicht ausreichend berücksichtigt.\n\n📋 Fehlerprotokoll\n\n• Verfahren: Fräsen\n\n• Werkstoff: PMMA\n\n• Einsetzen: Erhöhter Widerstand\n\n• Problembereich: Prämolaren\n\n• Unterschnittanalyse: Unzureichend\n\n• Freigabe: Gesperrt"
    },
    {
      "question": "Welche Maßnahme verhindert Wiederholungsfehler?",
      "options": [
        "Standardisierte Kürzung aller Ränder",
        "Standardisierte Erweiterung aller Innenflächen",
        "Einschubweg und Unterschnitte analysieren",
        "Standardisierte Erhöhung der Schienenstärke"
      ],
      "correct": 2,
      "explanation": "Anatomische Unterschiede erfordern individuelle Parameter.",
      "merksatz": "Individuelle Anatomie individuell berücksichtigen.",
      "case": 0,
      "part": 3,
      "prompt": "🔍 Qualität sichern\n\nEine gefräste PMMA-Schiene lässt sich nur mit erheblichem Kraftaufwand einsetzen und entnehmen. Im Prämolarenbereich wurden ausgeprägte Unterschnitte nicht ausreichend berücksichtigt.\n\n📋 Fehlerprotokoll\n\n• Verfahren: Fräsen\n\n• Werkstoff: PMMA\n\n• Einsetzen: Erhöhter Widerstand\n\n• Problembereich: Prämolaren\n\n• Unterschnittanalyse: Unzureichend\n\n• Freigabe: Gesperrt"
    },
    {
      "question": "Welche Kombination begünstigt den Riss?",
      "options": [
        "Geringe Materialstärke und großflächige Abstützung",
        "Hohe Materialstärke und gerundete Übergänge",
        "Geringe Materialstärke und ausgeprägte Kerbwirkung",
        "Hohe Materialstärke und gleichmäßige Spannungsverteilung"
      ],
      "correct": 2,
      "explanation": "Ein dünner Querschnitt und Kerben begünstigen Spannungsspitzen und Ermüdung.",
      "merksatz": "Kerbwirkung und Mindeststärke beachten.",
      "case": 1,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nNach kurzer Tragezeit zeigt eine Schiene einen Riss am Übergang von Kaufläche zum Rand. Die Mindeststärke wurde lokal unterschritten; der Übergang ist scharfkantig.\n\n📋 Fehlerprotokoll\n\n• Mindeststärke (Beispiel): 1,50 mm\n\n• Iststärke: 0,85 mm\n\n• Geometrie: Scharfkantig\n\n• Oberfläche: Schleifspuren\n\n• Belastung: Wiederkehrend"
    },
    {
      "question": "Welche Schadensbehebung ist sinnvoll?",
      "options": [
        "Riss oberflächlich glätten und polieren",
        "erneute Fertigung mit Stärke und Rundungen",
        "Rand kürzen und übrige Konstruktion beibehalten",
        "Riss verschließen und Geometrie beibehalten"
      ],
      "correct": 1,
      "explanation": "Eine oberflächliche Reparatur beseitigt die konstruktive Schwächung nicht zuverlässig.",
      "merksatz": "Schadensursache mit beseitigen.",
      "case": 1,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nNach kurzer Tragezeit zeigt eine Schiene einen Riss am Übergang von Kaufläche zum Rand. Die Mindeststärke wurde lokal unterschritten; der Übergang ist scharfkantig.\n\n📋 Fehlerprotokoll\n\n• Mindeststärke (Beispiel): 1,50 mm\n\n• Iststärke: 0,85 mm\n\n• Geometrie: Scharfkantig\n\n• Oberfläche: Schleifspuren\n\n• Belastung: Wiederkehrend"
    },
    {
      "question": "Welche Kontrolle hätte das Risiko vermindert?",
      "options": [
        "Kontrolle der mittleren Stärke vor Endbearbeitung",
        "Lokale Wandstärkenkontrolle nach Endbearbeitung",
        "Kontrolle der ursprünglichen Rohlingstärke",
        "Kontrolle des gesamten Schienengewichts"
      ],
      "correct": 1,
      "explanation": "Mittlere Stärken schließen lokale Schwachstellen nicht aus.",
      "merksatz": "Endstärke lokal prüfen.",
      "case": 1,
      "part": 3,
      "prompt": "🔍 Qualität sichern\n\nNach kurzer Tragezeit zeigt eine Schiene einen Riss am Übergang von Kaufläche zum Rand. Die Mindeststärke wurde lokal unterschritten; der Übergang ist scharfkantig.\n\n📋 Fehlerprotokoll\n\n• Mindeststärke (Beispiel): 1,50 mm\n\n• Iststärke: 0,85 mm\n\n• Geometrie: Scharfkantig\n\n• Oberfläche: Schleifspuren\n\n• Belastung: Wiederkehrend"
    },
    {
      "question": "Was erklärt die statischen Abweichungen unmittelbar?",
      "options": [
        "Registratverformung",
        "Vollständige Abdeckung der Zahnreihe",
        "Seitenverkehrte Gelenkbahnneigungen",
        "Vollständige Einzelkieferpassung"
      ],
      "correct": 0,
      "explanation": "Ein verformtes Registrat verfälscht die räumliche Zuordnung.",
      "merksatz": "Einzelkieferpassung garantiert keine Okklusion.",
      "case": 2,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nBei klinischer Eingliederung treten ungleichmäßige statische Kontakte und unerwünschte dynamische Seitenzahnkontakte auf. Ein verformtes Registrat wurde verwendet und die Gelenkbahnwerte wurden vertauscht.\n\n📋 Fehlerprotokoll\n\n• Sitz: Vollständig\n\n• Registrat: Verformt\n\n• Gelenkbahn rechts Soll/Ist: 40° / 28°\n\n• Gelenkbahn links Soll/Ist: 28° / 40°\n\n• Statik: Ungleichmäßig\n\n• Dynamik: Störkontakte"
    },
    {
      "question": "Welche Folge haben vertauschte Gelenkbahnwerte?",
      "options": [
        "Fehlerhafte Simulation individueller Bewegungsbahnen",
        "Fehlerhafte Wiedergabe der Innenflächen",
        "Fehlerhafte Wiedergabe anatomischer Zahnbreiten",
        "Fehlerhafte Simulation der Polymerisationsschrumpfung"
      ],
      "correct": 0,
      "explanation": "Vertauschte Werte verändern die simulierten Bewegungsabläufe.",
      "merksatz": "Parameter seitenrichtig übertragen.",
      "case": 2,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nBei klinischer Eingliederung treten ungleichmäßige statische Kontakte und unerwünschte dynamische Seitenzahnkontakte auf. Ein verformtes Registrat wurde verwendet und die Gelenkbahnwerte wurden vertauscht.\n\n📋 Fehlerprotokoll\n\n• Sitz: Vollständig\n\n• Registrat: Verformt\n\n• Gelenkbahn rechts Soll/Ist: 40° / 28°\n\n• Gelenkbahn links Soll/Ist: 28° / 40°\n\n• Statik: Ungleichmäßig\n\n• Dynamik: Störkontakte"
    },
    {
      "question": "Welche Reihenfolge ist sinnvoll?",
      "options": [
        "Statik korrigieren, Werte einstellen, Registrat prüfen",
        "Relation, Montage, Einstellung, Kontaktprüfung",
        "Werte einstellen, Führung korrigieren, montieren",
        "Dynamik korrigieren, montieren, Statik prüfen"
      ],
      "correct": 1,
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
        "Kohäsives Versagen im Aufbaukunststoff",
        "Mechanisches Versagen durch Modellmontage",
        "Adhäsives Versagen an der Grenzfläche"
      ],
      "correct": 3,
      "explanation": "Adhäsives Versagen liegt an der Grenzfläche, kohäsives im Material.",
      "merksatz": "Adhäsion und Kohäsion unterscheiden.",
      "case": 3,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nDer Aufbaukunststoff löst sich von der Tiefziehbasis. Die Trennfläche ist überwiegend glatt. Die Vorbehandlung wurde ausgelassen und der Flüssigkeitsanteil erhöht.\n\n📋 Fehlerprotokoll\n\n• Schaden: Ablösung\n\n• Trennfläche: Glatt\n\n• Vorbehandlung: Fehlt\n\n• Soll: 10 g / 4 ml\n\n• Ist: 10 g / 6 ml\n\n• Freigabe: Gesperrt"
    },
    {
      "question": "Welche Folge kann der erhöhte Flüssigkeitsanteil haben?",
      "options": [
        "Zuverlässig höhere Vernetzungsdichte",
        "Zuverlässig geringere Schrumpfung",
        "Polymerisationsfehler und Restmonomer",
        "Veränderte Artikulatorparameter"
      ],
      "correct": 2,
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
        "Systemgerechte erneute Fertigung",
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
        "Systematische Maßabweichung durch ungeeignete Druckparameter",
        "Individuelle Zahnstellungsabweichung je Patient",
        "Individuelle Kieferrelationsabweichung je Patient",
        "Individuelle Einschubrichtungsabweichung je Konstruktion"
      ],
      "correct": 0,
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
        "Sperren, Ursache abklären, eine Neufertigung vornehmen",
        "Innenflächen ausschleifen und nach Passungsprüfung freigeben",
        "Nachbelichtung verlängern und nach Oberflächenprüfung freigeben"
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
        "Wandstärken nach jedem Update erhöhen",
        "Nachbelichtungszeiten nach jedem Update verlängern",
        "Innenabstände nach jedem Update vergrößern",
        "Profilfreigabe und Prozessprüfung"
      ],
      "correct": 3,
      "explanation": "Updates können Profile und Parameter verändern. Änderungen müssen dokumentiert geprüft werden.",
      "merksatz": "Prozessänderungen verifizieren.",
      "case": 4,
      "part": 3,
      "prompt": "🔍 Qualität sichern\n\nDrei Schienen einer Charge passen nicht vollständig auf validierte Referenzmodelle. Die Konstruktionen stimmen mit den Referenzdaten überein. Nach einem Softwareupdate wurde ein nicht freigegebenes Druckprofil verwendet.\n\n📋 Fehlerprotokoll\n\n• Werkstücke: 3\n\n• Fehler: Passungsabweichungen\n\n• Konstruktion: Geprüft\n\n• Referenzmodelle: Maßhaltig\n\n• Druckprofil: Nicht freigegeben\n\n• Charge: Gesperrt"
    }
  ],
  "intro": "LF 3 – Adjustierte Schienen herstellen\n\nVom Fehler zur fachgerechten Lösung.\n\nAnalysiere realistische Fehlersituationen aus dem Dentallabor. Erkenne Qualitätsmängel, beurteile mögliche Fehlerursachen und entscheide, welche Maßnahmen zur Korrektur und Fehlervermeidung geeignet sind.\n\n5\n\nFehlerfälle\n\n15\n\nTeilaufgaben\n\n15\n\nErreichbare Punkte\n\n📋 So ist dein Training aufgebaut\n\n01 – Fehler erkennen\n\nBeurteile die vorliegende Fehlersituation und identifiziere den Qualitätsmangel.\n\n02 – Fehlerursache analysieren\n\nErmittle anhand der vorliegenden Informationen die wahrscheinlichste Fehlerursache.\n\n03 – Korrekturmaßnahmen bestimmen\n\nWähle eine fachgerechte Maßnahme zur Fehlerbehebung oder Fehlervermeidung.\n\n💡 Hinweise zur Bearbeitung\n\n✓ Lies jede Fehlersituation aufmerksam durch.\n\n✓ Berücksichtige die angegebenen Werkstoffe und Fertigungsverfahren.\n\n✓ Unterscheide zwischen Fehlerbild, Fehlerursache und Korrekturmaßnahme.\n\n✓ Beachte die werkstoffbezogenen und fertigungstechnischen Anforderungen.\n\n✓ Wähle jeweils die fachlich zutreffendste Antwort aus.\n\nNach Abschluss deines Trainings erhältst du die richtigen Lösungen mit ausführlichen fachlichen Erklärungen und einprägsamen Merksätzen.\n\nErkennen. Analysieren. Verbessern.\n\nDein Wissen. Dein Handwerk. Deine Kompetenz."
};
