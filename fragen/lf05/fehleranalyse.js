window.TRAININGS = window.TRAININGS || {};
window.TRAININGS["lf5-fehleranalyse"] = {
  "title": "LF 5 – Fehleranalyse",
  "analysisCases": [
    {
      "title": "Offener Kronenrand – beschädigter Stumpf",
      "situation": "Am Modellstumpf für Zahn 24 fehlt nach dem Abheben eine kleine Ecke an der Präparationsgrenze. Im Vergleich zum zuvor kontrollierten Scan weicht der Randverlauf ab. Der Kronenentwurf wurde auf dem beschädigten Modell erstellt.",
      "details": [
        [
          "Befund",
          "Randdiskrepanz"
        ],
        [
          "Stumpf",
          "Randbereich beschädigt"
        ],
        [
          "Referenz",
          "Vorheriger kontrollierter Scan"
        ],
        [
          "Freigabe",
          "Gesperrt"
        ]
      ],
      "task": "01   Fehler analysieren\n\n02   Maßnahme beurteilen\n\n03   Qualität sichern\n\nErkennen. Analysieren. Verbessern.",
      "motto": "Erkennen. Analysieren. Verbessern."
    },
    {
      "title": "Verzogene Wachsmodellation",
      "situation": "Die Rand- und Kontaktkontrolle der Wachsmodellierung 46 war zunächst unauffällig. Nach längerer Lagerung neben einer Wärmequelle zeigt sie Verzug; am unveränderten Modell liegen nun Randspalten vor.",
      "details": [
        [
          "Hilfswerkstoff",
          "Modellierwachs"
        ],
        [
          "Lagerung",
          "Neben Wärmequelle"
        ],
        [
          "Modell",
          "Unverändert"
        ],
        [
          "Befund",
          "Veränderte Passung"
        ]
      ],
      "task": "01   Fehler analysieren\n\n02   Maßnahme beurteilen\n\n03   Qualität sichern\n\nErkennen. Analysieren. Verbessern.",
      "motto": "Erkennen. Analysieren. Verbessern."
    },
    {
      "title": "Zu strammer Approximalkontakt",
      "situation": "Eine Kronenprobe 15 sitzt auf dem Einzelstumpf vollständig. Im unbeschädigten Sägemodell bleibt sie jedoch vor dem vollständigen Sitz stehen. Ein geeignetes Prüfmittel zeigt einen ausgeprägten Kontakt mesial.",
      "details": [
        [
          "Einzelstumpf",
          "Sitz vollständig"
        ],
        [
          "Zahnreihe",
          "Sitz blockiert"
        ],
        [
          "Prüfspur",
          "Mesial"
        ],
        [
          "Modell",
          "Kontrolliert"
        ]
      ],
      "task": "01   Fehler analysieren\n\n02   Maßnahme beurteilen\n\n03   Qualität sichern\n\nErkennen. Analysieren. Verbessern.",
      "motto": "Erkennen. Analysieren. Verbessern."
    },
    {
      "title": "Fehlerhafte Bisszuordnung",
      "situation": "Die Krone 47 zeigt in der Simulation einen unerwartet starken Kontakt. Ein Vergleich der Auftragsdaten zeigt, dass das verwendete digitale Bissregistrat einer älteren Modellversion zugeordnet wurde.",
      "details": [
        [
          "Befund",
          "Vorzeitiger Kontakt"
        ],
        [
          "Bissdatei",
          "Ältere Version"
        ],
        [
          "Kronendatei",
          "Aktueller Scan"
        ],
        [
          "Freigabe",
          "Zurückgestellt"
        ]
      ],
      "task": "01   Fehler analysieren\n\n02   Maßnahme beurteilen\n\n03   Qualität sichern\n\nErkennen. Analysieren. Verbessern.",
      "motto": "Erkennen. Analysieren. Verbessern."
    },
    {
      "title": "Überkontur und unzureichende Wandstärke",
      "situation": "Am CAD-Entwurf Zahn 12 fällt eine zervikale Überkontur auf. Zusätzlich unterschreitet ein anderer Bereich bereits die für das gewählte Werkstoffsystem angegebene Mindeststärke.",
      "details": [
        [
          "Kontur",
          "Zervikal zu voluminös"
        ],
        [
          "Wandstärke",
          "Lokal zu gering"
        ],
        [
          "Werkstoff",
          "Systemabhängige Vorgabe"
        ],
        [
          "Freigabe",
          "Gesperrt"
        ]
      ],
      "task": "01   Fehler analysieren\n\n02   Maßnahme beurteilen\n\n03   Qualität sichern\n\nErkennen. Analysieren. Verbessern.",
      "motto": "Erkennen. Analysieren. Verbessern."
    }
  ],
  "questions": [
    {
      "question": "Welche Ursache ist durch diesen Befund besonders naheliegend?",
      "options": [
        "Ein grundsätzlich zu hoher Höcker",
        "Eine falsche Zahnfarbe",
        "Eine veränderte Arbeitsunterlage durch den Stumpfdefekt",
        "Eine zu geringe Modellierwachsdichte"
      ],
      "correct": 2,
      "explanation": "Die beschädigte Grenze kann zu einer fehlerhaften Randfestlegung führen.",
      "merksatz": "Arbeitsunterlage vor Randbestimmung prüfen.",
      "case": 0,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nAm Modellstumpf für Zahn 24 fehlt nach dem Abheben eine kleine Ecke an der Präparationsgrenze. Im Vergleich zum zuvor kontrollierten Scan weicht der Randverlauf ab. Der Kronenentwurf wurde auf dem beschädigten Modell erstellt.\n\n📋 Fehlerprotokoll\n\n• Befund: Randdiskrepanz\n\n• Stumpf: Randbereich beschädigt\n\n• Referenz: Vorheriger kontrollierter Scan\n\n• Freigabe: Gesperrt"
    },
    {
      "question": "Was ist die geeignete Maßnahme?",
      "options": [
        "Die Abweichung durch Polieren verdecken",
        "Unterlage erneuern, Rand kontrollieren",
        "Den gesamten Kronenrand tiefer legen",
        "Die fehlende Ecke am Entwurf frei ergänzen"
      ],
      "correct": 1,
      "explanation": "Die Randgeometrie muss aus verlässlichen Daten stammen.",
      "merksatz": "Datenfehler an der Ursache beheben.",
      "case": 0,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nAm Modellstumpf für Zahn 24 fehlt nach dem Abheben eine kleine Ecke an der Präparationsgrenze. Im Vergleich zum zuvor kontrollierten Scan weicht der Randverlauf ab. Der Kronenentwurf wurde auf dem beschädigten Modell erstellt.\n\n📋 Fehlerprotokoll\n\n• Befund: Randdiskrepanz\n\n• Stumpf: Randbereich beschädigt\n\n• Referenz: Vorheriger kontrollierter Scan\n\n• Freigabe: Gesperrt"
    },
    {
      "question": "Wie vermeidest du eine Wiederholung?",
      "options": [
        "Nur die Farbe der Modellation kontrollieren",
        "Stümpfe vor und nach der Handhabung kontrollieren und Schäden dokumentieren",
        "Die Präparationsgrenze nach Belieben markieren",
        "Stümpfe stets kräftig aus dem Modell hebeln"
      ],
      "correct": 1,
      "explanation": "Sorgfältige Handhabung und wiederholte Sichtprüfung helfen, Beschädigungen früh zu erkennen.",
      "merksatz": "Unversehrte Referenz vor Freigabe.",
      "case": 0,
      "part": 3,
      "prompt": "🔍 Qualität sichern\n\nAm Modellstumpf für Zahn 24 fehlt nach dem Abheben eine kleine Ecke an der Präparationsgrenze. Im Vergleich zum zuvor kontrollierten Scan weicht der Randverlauf ab. Der Kronenentwurf wurde auf dem beschädigten Modell erstellt.\n\n📋 Fehlerprotokoll\n\n• Befund: Randdiskrepanz\n\n• Stumpf: Randbereich beschädigt\n\n• Referenz: Vorheriger kontrollierter Scan\n\n• Freigabe: Gesperrt"
    },
    {
      "question": "Welche Ursache passt am besten zur Beobachtung?",
      "options": [
        "Eine andere FDI-Zahnnummer",
        "Eine Veränderung des Antagonisten durch die Lagerung",
        "Eine zu starke digitale Glättung",
        "Temperaturbedingte Maßänderung oder Spannungsabbau im Wachs"
      ],
      "correct": 3,
      "explanation": "Wachs ist temperatur- und belastungsempfindlich; innere Spannungen können sich abbauen.",
      "merksatz": "Wachs ist nicht dauerhaft dimensionsstabil.",
      "case": 1,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nDie Rand- und Kontaktkontrolle der Wachsmodellierung 46 war zunächst unauffällig. Nach längerer Lagerung neben einer Wärmequelle zeigt sie Verzug; am unveränderten Modell liegen nun Randspalten vor.\n\n📋 Fehlerprotokoll\n\n• Hilfswerkstoff: Modellierwachs\n\n• Lagerung: Neben Wärmequelle\n\n• Modell: Unverändert\n\n• Befund: Veränderte Passung"
    },
    {
      "question": "Wie stellst du die Qualität wieder her?",
      "options": [
        "Die Randspalten durch Änderung des Arbeitsmodells beseitigen",
        "Die Verformung ignorieren, weil sie später immer verschwindet",
        "Den verzogenen Rand mit Druck auf den Stumpf pressen und ungeprüft weiterverwenden",
        "Modellation korrigieren, Rand und Zahnkontakte kontrollieren"
      ],
      "correct": 3,
      "explanation": "Unkontrollierter Druck oder das Verändern der Referenz kann den Fehler verschleiern.",
      "merksatz": "Verzogene Modellation nicht blind freigeben.",
      "case": 1,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nDie Rand- und Kontaktkontrolle der Wachsmodellierung 46 war zunächst unauffällig. Nach längerer Lagerung neben einer Wärmequelle zeigt sie Verzug; am unveränderten Modell liegen nun Randspalten vor.\n\n📋 Fehlerprotokoll\n\n• Hilfswerkstoff: Modellierwachs\n\n• Lagerung: Neben Wärmequelle\n\n• Modell: Unverändert\n\n• Befund: Veränderte Passung"
    },
    {
      "question": "Welche vorbeugende Arbeitsweise ist sinnvoll?",
      "options": [
        "Ablage dicht an einer Wärmequelle",
        "Temperatur, Lagerung und Weiterverarbeitung gemeinsam gemeinsam abstimmen",
        "Dauerhafte Belastung der Modellation beim Lagern",
        "Häufiges Aufheizen und Abkühlen der fertigen Form"
      ],
      "correct": 1,
      "explanation": "Kontrollierte Bedingungen reduzieren vermeidbare Maßänderungen.",
      "merksatz": "Wärme und Zeit bewusst kontrollieren.",
      "case": 1,
      "part": 3,
      "prompt": "🔍 Qualität sichern\n\nDie Rand- und Kontaktkontrolle der Wachsmodellierung 46 war zunächst unauffällig. Nach längerer Lagerung neben einer Wärmequelle zeigt sie Verzug; am unveränderten Modell liegen nun Randspalten vor.\n\n📋 Fehlerprotokoll\n\n• Hilfswerkstoff: Modellierwachs\n\n• Lagerung: Neben Wärmequelle\n\n• Modell: Unverändert\n\n• Befund: Veränderte Passung"
    },
    {
      "question": "Welche Fehlerursache ist am wahrscheinlichsten?",
      "options": [
        "Der Gegenkiefer ist zu schwer",
        "Der zervikale Rand ist farblich unauffällig",
        "Ein zu ausgeprägter mesialer Approximalkontakt behindert das Einsetzen",
        "Die Krone ist zu niedrig im Schlussbiss"
      ],
      "correct": 2,
      "explanation": "Der Unterschied zwischen Einzelstumpf und Zahnreihe sowie die Kontaktspur weisen auf approximale Interferenz hin.",
      "merksatz": "Passung einzeln und in der Zahnreihe prüfen.",
      "case": 2,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nEine Kronenprobe 15 sitzt auf dem Einzelstumpf vollständig. Im unbeschädigten Sägemodell bleibt sie jedoch vor dem vollständigen Sitz stehen. Ein geeignetes Prüfmittel zeigt einen ausgeprägten Kontakt mesial.\n\n📋 Fehlerprotokoll\n\n• Einzelstumpf: Sitz vollständig\n\n• Zahnreihe: Sitz blockiert\n\n• Prüfspur: Mesial\n\n• Modell: Kontrolliert"
    },
    {
      "question": "Welche Korrektur ist angemessen?",
      "options": [
        "Mesialen Kontakt korrigieren, Sitz nachprüfen",
        "Beide Approximalkontakte ganz entfernen",
        "Den Nachbarzahn am Modell beschleifen",
        "Die gesamte Innenfläche ohne Befund ausarbeiten"
      ],
      "correct": 0,
      "explanation": "Die Korrektur sollte sich auf den nachgewiesenen Störbereich beschränken.",
      "merksatz": "Störkontakt reduzieren, Kontaktfunktion erhalten.",
      "case": 2,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nEine Kronenprobe 15 sitzt auf dem Einzelstumpf vollständig. Im unbeschädigten Sägemodell bleibt sie jedoch vor dem vollständigen Sitz stehen. Ein geeignetes Prüfmittel zeigt einen ausgeprägten Kontakt mesial.\n\n📋 Fehlerprotokoll\n\n• Einzelstumpf: Sitz vollständig\n\n• Zahnreihe: Sitz blockiert\n\n• Prüfspur: Mesial\n\n• Modell: Kontrolliert"
    },
    {
      "question": "Welche Abschlussprüfung ist erforderlich?",
      "options": [
        "Nur die Form der vestibulären Fläche beurteilen",
        "Die Krone unabhängig von der Zahnreihe freigeben",
        "Nur die ursprüngliche Einzelstumpfpassung übernehmen",
        "Sitz, Rand und beide Zahnkontakte"
      ],
      "correct": 3,
      "explanation": "Einzelstumpfpassung beweist nicht den korrekten Sitz in der Zahnreihe.",
      "merksatz": "Gesamtsituation kontrollieren.",
      "case": 2,
      "part": 3,
      "prompt": "🔍 Qualität sichern\n\nEine Kronenprobe 15 sitzt auf dem Einzelstumpf vollständig. Im unbeschädigten Sägemodell bleibt sie jedoch vor dem vollständigen Sitz stehen. Ein geeignetes Prüfmittel zeigt einen ausgeprägten Kontakt mesial.\n\n📋 Fehlerprotokoll\n\n• Einzelstumpf: Sitz vollständig\n\n• Zahnreihe: Sitz blockiert\n\n• Prüfspur: Mesial\n\n• Modell: Kontrolliert"
    },
    {
      "question": "Welcher Fehler muss zuerst ausgeschlossen werden?",
      "options": [
        "Datensatz- und Relationsfehler",
        "Eine zu geringe Zahnfarbe",
        "Ein zu großes Bildschirmformat",
        "Eine falsche Fissurenfarbe"
      ],
      "correct": 0,
      "explanation": "Ein unpassendes Registrat kann die simulierte räumliche Beziehung verfälschen.",
      "merksatz": "Zahn- und Bissdaten müssen zusammengehören.",
      "case": 3,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nDie Krone 47 zeigt in der Simulation einen unerwartet starken Kontakt. Ein Vergleich der Auftragsdaten zeigt, dass das verwendete digitale Bissregistrat einer älteren Modellversion zugeordnet wurde.\n\n📋 Fehlerprotokoll\n\n• Befund: Vorzeitiger Kontakt\n\n• Bissdatei: Ältere Version\n\n• Kronendatei: Aktueller Scan\n\n• Freigabe: Zurückgestellt"
    },
    {
      "question": "Wie gehst du vor, bevor du Kauflächen korrigierst?",
      "options": [
        "Korrekte Relationsdaten klären",
        "Die Krone generell um 0,5 mm absenken",
        "Die Gegenkieferdatei willkürlich verschieben",
        "Den Einzelkontakt sofort großflächig abtragen"
      ],
      "correct": 0,
      "explanation": "Eine Korrektur auf einer falschen Relation kann eine ursprünglich passende Form verfälschen.",
      "merksatz": "Erst Bisszuordnung, dann Formkorrektur.",
      "case": 3,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nDie Krone 47 zeigt in der Simulation einen unerwartet starken Kontakt. Ein Vergleich der Auftragsdaten zeigt, dass das verwendete digitale Bissregistrat einer älteren Modellversion zugeordnet wurde.\n\n📋 Fehlerprotokoll\n\n• Befund: Vorzeitiger Kontakt\n\n• Bissdatei: Ältere Version\n\n• Kronendatei: Aktueller Scan\n\n• Freigabe: Zurückgestellt"
    },
    {
      "question": "Wie sicherst du die Nachvollziehbarkeit?",
      "options": [
        "Dateinamen bei jeder Änderung identisch lassen",
        "Version, Zuordnung und Kontaktanalyse",
        "Den fehlerhaften Datensatz als einziges Ergebnis speichern",
        "Die erneute Funktionsprüfung auslassen"
      ],
      "correct": 1,
      "explanation": "Eine kontrollierte Versionszuordnung und dokumentierte Prüfung reduzieren Wiederholungsfehler.",
      "merksatz": "Versionen eindeutig verwalten.",
      "case": 3,
      "part": 3,
      "prompt": "🔍 Qualität sichern\n\nDie Krone 47 zeigt in der Simulation einen unerwartet starken Kontakt. Ein Vergleich der Auftragsdaten zeigt, dass das verwendete digitale Bissregistrat einer älteren Modellversion zugeordnet wurde.\n\n📋 Fehlerprotokoll\n\n• Befund: Vorzeitiger Kontakt\n\n• Bissdatei: Ältere Version\n\n• Kronendatei: Aktueller Scan\n\n• Freigabe: Zurückgestellt"
    },
    {
      "question": "Welche Qualitätsprobleme liegen zugleich vor?",
      "options": [
        "Pflegeproblem und zu geringe Stärke",
        "Ausschließlich ein zu großer Zementspalt",
        "Ein hinreichender Grund für sofortige Freigabe",
        "Nur ein farblicher Unterschied"
      ],
      "correct": 0,
      "explanation": "Kontur und Mindeststärke sind eigenständige Qualitätsmerkmale; beide müssen erfüllt sein.",
      "merksatz": "Hygiene und Werkstoffanforderungen getrennt prüfen.",
      "case": 4,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nAm CAD-Entwurf Zahn 12 fällt eine zervikale Überkontur auf. Zusätzlich unterschreitet ein anderer Bereich bereits die für das gewählte Werkstoffsystem angegebene Mindeststärke.\n\n📋 Fehlerprotokoll\n\n• Kontur: Zervikal zu voluminös\n\n• Wandstärke: Lokal zu gering\n\n• Werkstoff: Systemabhängige Vorgabe\n\n• Freigabe: Gesperrt"
    },
    {
      "question": "Welche Maßnahme ist fachgerecht?",
      "options": [
        "Die gesamte Wandstärke pauschal weiter reduzieren",
        "Den Rand verlegen, ohne die Präparation zu beachten",
        "Kontur und Stärke korrigieren, Platzkonflikt abklären",
        "Die Mindeststärke im Programm einfach kleiner einstellen"
      ],
      "correct": 2,
      "explanation": "Eine Formänderung darf keine neue Werkstoffinkompatibilität erzeugen; Konflikte müssen abgestimmt werden.",
      "merksatz": "Keine Vorgaben durch bloßes Umstellen umgehen.",
      "case": 4,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nAm CAD-Entwurf Zahn 12 fällt eine zervikale Überkontur auf. Zusätzlich unterschreitet ein anderer Bereich bereits die für das gewählte Werkstoffsystem angegebene Mindeststärke.\n\n📋 Fehlerprotokoll\n\n• Kontur: Zervikal zu voluminös\n\n• Wandstärke: Lokal zu gering\n\n• Werkstoff: Systemabhängige Vorgabe\n\n• Freigabe: Gesperrt"
    },
    {
      "question": "Welche Kontrolle schließt die Bearbeitung ab?",
      "options": [
        "Nur die optische Ansicht der Krone beurteilen",
        "Nur die ursprüngliche Überkontur fotografieren",
        "Rand, Kontur, Stärke, Kontakte, Auftrag",
        "Nur den Export erfolgreich durchführen"
      ],
      "correct": 2,
      "explanation": "Die abschließende Prüfung überprüft die zusammenhängenden Anforderungen am aktuellen Entwurf.",
      "merksatz": "Freigabe erst nach vollständiger Kontrolle.",
      "case": 4,
      "part": 3,
      "prompt": "🔍 Qualität sichern\n\nAm CAD-Entwurf Zahn 12 fällt eine zervikale Überkontur auf. Zusätzlich unterschreitet ein anderer Bereich bereits die für das gewählte Werkstoffsystem angegebene Mindeststärke.\n\n📋 Fehlerprotokoll\n\n• Kontur: Zervikal zu voluminös\n\n• Wandstärke: Lokal zu gering\n\n• Werkstoff: Systemabhängige Vorgabe\n\n• Freigabe: Gesperrt"
    }
  ],
  "intro": "LF 5 – Anatomische Einzelkronen gestalten\n\nVom Fehler zur fachgerechten Lösung.\n\nAnalysiere realistische Fehlersituationen aus dem Dentallabor. Erkenne Qualitätsmängel, beurteile mögliche Fehlerursachen und entscheide, welche Maßnahmen zur Korrektur und Fehlervermeidung geeignet sind.\n\n5\n\nFehlerfälle\n\n15\n\nTeilaufgaben\n\n15\n\nErreichbare Punkte\n\n📋 So ist dein Training aufgebaut\n\n01 – Fehler erkennen und analysieren\n\nBeurteile den Qualitätsmangel und seine wahrscheinliche Ursache.\n\n02 – Korrektur beurteilen\n\nEntscheide über eine geeignete Maßnahme zur Korrektur.\n\n03 – Qualität sichern\n\nWähle eine geeignete Kontroll- oder Vorbeugemaßnahme.\n\n💡 Hinweise zur Bearbeitung\n\n✓ Lies jede Fehlersituation aufmerksam durch.\n\n✓ Berücksichtige die angegebenen Werkstoffe und Fertigungsverfahren.\n\n✓ Unterscheide zwischen Fehlerbild, Fehlerursache und Korrekturmaßnahme.\n\n✓ Beachte die werkstoffbezogenen und fertigungstechnischen Anforderungen.\n\n✓ Wähle jeweils die fachlich zutreffendste Antwort aus.\n\nNach Abschluss deines Trainings erhältst du die richtigen Lösungen mit ausführlichen fachlichen Erklärungen und einprägsamen Merksätzen.\n\nErkennen. Analysieren. Verbessern.\n\nDein Wissen. Dein Handwerk. Deine Kompetenz."
};
