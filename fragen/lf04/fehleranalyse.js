window.TRAININGS = window.TRAININGS || {};
window.TRAININGS["lf4-fehleranalyse"] = {
  "title": "LF 4 – Fehleranalyse",
  "analysisCases": [
    {
      "title": "Passungsfehler und übermäßige Retention",
      "situation": "Eine Interimsprothese lässt sich auf dem kontrollierten Arbeitsmodell nicht vollständig in der geplanten Einschubrichtung einsetzen. Eine Anfärbeprüfung zeigt Kontakt eines starren Basisanteils an einem nicht ausgeblockten approximalen Unterschnitt. Die flexiblen Klammerenden liegen an den vorgesehenen Retentionsbereichen.",
      "details": [
        [
          "Befund",
          "Unvollständiger Sitz"
        ],
        [
          "Kontaktspur",
          "Starrer Basisanteil"
        ],
        [
          "Unterschnitt",
          "Nicht ausreichend ausgeblockt"
        ],
        [
          "Klammerenden",
          "Vorgesehene Retentionsbereiche"
        ],
        [
          "Freigabe",
          "Gesperrt"
        ]
      ],
      "task": "01   Fehler analysieren\n\n02   Maßnahme beurteilen\n\n03   Qualität sichern\n\nErkennen. Analysieren. Verbessern."
    },
    {
      "title": "Materialbruch im Bereich eines Verbinders",
      "situation": "Eine Teilprothese mit Kunststoffbasis zeigt einen Riss an einem schmalen Basisverbinder zwischen zwei Prothesenabschnitten. An der Rissstelle bestehen eine scharfkantige Materialverjüngung und ausgeprägte Schleifriefen. Die Unterlagen zeigen keine für diesen Bereich dokumentierte Querschnittsprüfung.",
      "details": [
        [
          "Fehler",
          "Riss im Basisverbinder"
        ],
        [
          "Querschnitt",
          "Lokal verengt"
        ],
        [
          "Geometrie",
          "Scharfkantiger Übergang"
        ],
        [
          "Oberfläche",
          "Schleifriefen"
        ],
        [
          "Belastung",
          "Wiederholt"
        ],
        [
          "Dokumentation",
          "Querschnittsprüfung fehlt"
        ]
      ],
      "task": "04   Fehler analysieren\n\n05   Maßnahme beurteilen\n\n06   Qualität sichern\n\nErkennen. Analysieren. Verbessern."
    },
    {
      "title": "Verbundversagen eines künstlichen Zahnes",
      "situation": "Bei der Qualitätskontrolle löst sich ein Kunststoffzahn aus der Prothesenbasis. Die basale Zahnfläche ist weitgehend glatt; es sind Reste eines Trennmittels erkennbar. Die Anleitung des verwendeten Materialsystems sieht saubere, vorbereitete Verbundflächen vor.",
      "details": [
        [
          "Fehler",
          "Zahnablösung"
        ],
        [
          "Bruchbild",
          "Überwiegend Grenzflächenablösung"
        ],
        [
          "Verbundfläche",
          "Trennmittelrückstände"
        ],
        [
          "Vorbereitung",
          "Nicht dokumentiert"
        ],
        [
          "Freigabe",
          "Gesperrt"
        ]
      ],
      "task": "07   Fehler analysieren\n\n08   Maßnahme beurteilen\n\n09   Qualität sichern\n\nErkennen. Analysieren. Verbessern."
    },
    {
      "title": "Porosität durch Verarbeitungsabweichungen",
      "situation": "Eine frisch hergestellte Prothesenbasis weist in mehreren Bereichen sichtbare Poren auf. Die Prozessaufzeichnung zeigt, dass das materialbezogen vorgeschriebene Mischungsverhältnis nicht eingehalten und der vorgeschriebene Druckpolymerisationsschritt ausgelassen wurde. Ein im Labor validiertes Vergleichswerkstück weist die Abweichung nicht auf.",
      "details": [
        [
          "Fehler",
          "Poren in der Basis"
        ],
        [
          "Mischung",
          "Abweichend"
        ],
        [
          "Druckpolymerisation",
          "Vorgeschriebener Schritt ausgelassen"
        ],
        [
          "Vergleichswerkstück",
          "Unauffällig"
        ],
        [
          "Werkstoff",
          "Chemisch härtender Basiskunststoff"
        ],
        [
          "Freigabe",
          "Gesperrt"
        ]
      ],
      "task": "10   Fehler analysieren\n\n11   Maßnahme beurteilen\n\n12   Qualität sichern\n\nErkennen. Analysieren. Verbessern."
    },
    {
      "title": "Fehlkontakte und unzuverlässige Kieferrelation",
      "situation": "Bei der Eingliederung einer Interimsprothese zeigt sich trotz vollständig sitzender Basis ein einzelner deutlich vorzeitiger Kontakt; im Gegenkieferbereich fehlen die geplanten Kontakte. Der Laborprüfung zufolge war das Registrat verformt und die Modellzuordnung wurde nicht erneut kontrolliert.",
      "details": [
        [
          "Sitz",
          "Vollständig"
        ],
        [
          "Okklusion",
          "Vorzeitiger Kontakt"
        ],
        [
          "Registrat",
          "Verformt"
        ],
        [
          "Modellzuordnung",
          "Nicht erneut geprüft"
        ],
        [
          "Auftrag",
          "Kontakte gemäß vorgegebener Relation"
        ],
        [
          "Freigabe",
          "Zurückgestellt"
        ]
      ],
      "task": "13   Fehler analysieren\n\n14   Maßnahme beurteilen\n\n15   Qualität sichern\n\nErkennen. Analysieren. Verbessern."
    }
  ],
  "questions": [
    {
      "question": "Welches Fehlerbild passt am besten zu den Befunden?",
      "options": [
        "Unzureichende okklusale Kontakte bei vollständigem Sitz",
        "Mechanische Blockierung des starren Basisanteils im störenden Unterschnitt",
        "Zu geringe Retention der elastischen Klammerenden",
        "Ausschließlich eine falsche Zahnfarbe"
      ],
      "correct": 1,
      "explanation": "Der starre Anteil stößt am nachgewiesenen Hindernis an. Das ist von der erwünschten elastischen Klammerretention zu unterscheiden.",
      "merksatz": "Starre Anteile brauchen einen freien Einschubweg.",
      "case": 0,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nEine Interimsprothese lässt sich auf dem kontrollierten Arbeitsmodell nicht vollständig in der geplanten Einschubrichtung einsetzen. Eine Anfärbeprüfung zeigt Kontakt eines starren Basisanteils an einem nicht ausgeblockten approximalen Unterschnitt. Die flexiblen Klammerenden liegen an den vorgesehenen Retentionsbereichen.\n\n📋 Fehlerprotokoll\n\n• Befund: Unvollständiger Sitz\n\n• Kontaktspur: Starrer Basisanteil\n\n• Unterschnitt: Nicht ausreichend ausgeblockt\n\n• Klammerenden: Vorgesehene Retentionsbereiche\n\n• Freigabe: Gesperrt"
    },
    {
      "question": "Welche Korrekturentscheidung ist fachgerecht?",
      "options": [
        "Die gesamte Basisinnenfläche gleichmäßig reduzieren.",
        "Den Zahnstumpf am Arbeitsmodell verändern, bis die Prothese sitzt.",
        "Alle retentiven Klammerzonen ausschleifen, ohne den starren Anteil zu prüfen.",
        "Störstelle und Einschubweg beurteilen; nur gezielt korrigieren, wenn Passung und Mindeststärke erhalten bleiben, andernfalls neu fertigen."
      ],
      "correct": 3,
      "explanation": "Das identifizierte Hindernis wird ursachenbezogen behandelt. Die Passung muss nach jeder zulässigen Korrektur erneut geprüft werden.",
      "merksatz": "Lokal korrigieren statt ungezielt ausschleifen.",
      "case": 0,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nEine Interimsprothese lässt sich auf dem kontrollierten Arbeitsmodell nicht vollständig in der geplanten Einschubrichtung einsetzen. Eine Anfärbeprüfung zeigt Kontakt eines starren Basisanteils an einem nicht ausgeblockten approximalen Unterschnitt. Die flexiblen Klammerenden liegen an den vorgesehenen Retentionsbereichen.\n\n📋 Fehlerprotokoll\n\n• Befund: Unvollständiger Sitz\n\n• Kontaktspur: Starrer Basisanteil\n\n• Unterschnitt: Nicht ausreichend ausgeblockt\n\n• Klammerenden: Vorgesehene Retentionsbereiche\n\n• Freigabe: Gesperrt"
    },
    {
      "question": "Welche vorbeugende Maßnahme ist sinnvoll?",
      "options": [
        "Vermessung und Ausblockung dokumentieren und den Einschubweg vor der Fertigung überprüfen.",
        "Die Basis stets stärker ausdehnen.",
        "Bei jeder Prothese sämtliche Unterschnitte ohne Unterscheidung ausblocken.",
        "Die Klammern unabhängig von der Einschubrichtung bukkal positionieren."
      ],
      "correct": 0,
      "explanation": "Eine planmäßige Analyse unterscheidet gewünschte Retention und störende Unterschnitte und beugt Blockierungen vor.",
      "merksatz": "Einschubweg vor der Fertigung kontrollieren.",
      "case": 0,
      "part": 3,
      "prompt": "🔍 Qualität sichern\n\nEine Interimsprothese lässt sich auf dem kontrollierten Arbeitsmodell nicht vollständig in der geplanten Einschubrichtung einsetzen. Eine Anfärbeprüfung zeigt Kontakt eines starren Basisanteils an einem nicht ausgeblockten approximalen Unterschnitt. Die flexiblen Klammerenden liegen an den vorgesehenen Retentionsbereichen.\n\n📋 Fehlerprotokoll\n\n• Befund: Unvollständiger Sitz\n\n• Kontaktspur: Starrer Basisanteil\n\n• Unterschnitt: Nicht ausreichend ausgeblockt\n\n• Klammerenden: Vorgesehene Retentionsbereiche\n\n• Freigabe: Gesperrt"
    },
    {
      "question": "Welche Ursache ist aufgrund des Fehlerbildes besonders plausibel?",
      "options": [
        "Eine ungeeignete Farbe der Ersatzzähne",
        "Lokale Spannungsspitzen durch engen Querschnitt, Kerbwirkung und wiederkehrende Belastungen",
        "Ein zu breiter Interdentalraum als alleinige Ursache",
        "Ausschließlich eine zu geringe Klammerretention an einem unbeteiligten Zahn"
      ],
      "correct": 1,
      "explanation": "Die örtlich geschwächte und gekerbte Geometrie kann Spannungsspitzen begünstigen. Wiederholte Lastwechsel können zur Rissentwicklung beitragen.",
      "merksatz": "Schmale Querschnitte und Kerben gezielt beurteilen.",
      "case": 1,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nEine Teilprothese mit Kunststoffbasis zeigt einen Riss an einem schmalen Basisverbinder zwischen zwei Prothesenabschnitten. An der Rissstelle bestehen eine scharfkantige Materialverjüngung und ausgeprägte Schleifriefen. Die Unterlagen zeigen keine für diesen Bereich dokumentierte Querschnittsprüfung.\n\n📋 Fehlerprotokoll\n\n• Fehler: Riss im Basisverbinder\n\n• Querschnitt: Lokal verengt\n\n• Geometrie: Scharfkantiger Übergang\n\n• Oberfläche: Schleifriefen\n\n• Belastung: Wiederholt\n\n• Dokumentation: Querschnittsprüfung fehlt"
    },
    {
      "question": "Wie gehst du mit dem Riss um?",
      "options": [
        "Freigabe unterbrechen, Passung und Belastung prüfen und eine tragfähige Reparatur oder Neuanfertigung nach Abstimmung planen.",
        "Nur das Halteelement an einem anderen Zahn austauschen.",
        "Den Übergang weiter verjüngen, um die Risskante zu entfernen.",
        "Den Riss ausschließlich mit Polierpaste glätten."
      ],
      "correct": 0,
      "explanation": "Eine rein kosmetische Behandlung beseitigt die mechanische Ursache nicht. Die Maßnahme muss Aufbau, Werkstoff und Belastung berücksichtigen.",
      "merksatz": "Rissursache klären, nicht nur den Riss verdecken.",
      "case": 1,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nEine Teilprothese mit Kunststoffbasis zeigt einen Riss an einem schmalen Basisverbinder zwischen zwei Prothesenabschnitten. An der Rissstelle bestehen eine scharfkantige Materialverjüngung und ausgeprägte Schleifriefen. Die Unterlagen zeigen keine für diesen Bereich dokumentierte Querschnittsprüfung.\n\n📋 Fehlerprotokoll\n\n• Fehler: Riss im Basisverbinder\n\n• Querschnitt: Lokal verengt\n\n• Geometrie: Scharfkantiger Übergang\n\n• Oberfläche: Schleifriefen\n\n• Belastung: Wiederholt\n\n• Dokumentation: Querschnittsprüfung fehlt"
    },
    {
      "question": "Wie kann dieser Fehler konstruktiv vermieden werden?",
      "options": [
        "Werkstoffgerechte Querschnitte und abgerundete Übergänge vorsehen und nach der Ausarbeitung kontrollieren.",
        "Den Querschnitt an jedem Übergang unabhängig von der Last verkleinern.",
        "Nur den Außenglanz nach der Fertigung dokumentieren.",
        "Den gesamten Verbinder mit tiefen Rillen versehen."
      ],
      "correct": 0,
      "explanation": "Geeignete Geometrie und kontrollierte Ausarbeitung können Kerbwirkung und lokale Schwächung begrenzen.",
      "merksatz": "Querschnitt, Übergänge und Oberfläche gemeinsam prüfen.",
      "case": 1,
      "part": 3,
      "prompt": "🔍 Qualität sichern\n\nEine Teilprothese mit Kunststoffbasis zeigt einen Riss an einem schmalen Basisverbinder zwischen zwei Prothesenabschnitten. An der Rissstelle bestehen eine scharfkantige Materialverjüngung und ausgeprägte Schleifriefen. Die Unterlagen zeigen keine für diesen Bereich dokumentierte Querschnittsprüfung.\n\n📋 Fehlerprotokoll\n\n• Fehler: Riss im Basisverbinder\n\n• Querschnitt: Lokal verengt\n\n• Geometrie: Scharfkantiger Übergang\n\n• Oberfläche: Schleifriefen\n\n• Belastung: Wiederholt\n\n• Dokumentation: Querschnittsprüfung fehlt"
    },
    {
      "question": "Welches Versagensbild liegt nahe?",
      "options": [
        "Ermüdungsbruch des Klammerdrahts",
        "Reiner Oberflächenfarbfehler",
        "Adhäsives Versagen im Bereich der Verbundgrenze zwischen Zahn und Basis",
        "Ausschließlich kohäsiver Bruch mitten im Zahnmaterial"
      ],
      "correct": 2,
      "explanation": "Eine weitgehend saubere Trennung an der Grenzfläche deutet auf mangelnden Verbund hin. Trennmittel können die Haftung beeinträchtigen.",
      "merksatz": "Grenzfläche prüfen, wenn sich der Zahn sauber löst.",
      "case": 2,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nBei der Qualitätskontrolle löst sich ein Kunststoffzahn aus der Prothesenbasis. Die basale Zahnfläche ist weitgehend glatt; es sind Reste eines Trennmittels erkennbar. Die Anleitung des verwendeten Materialsystems sieht saubere, vorbereitete Verbundflächen vor.\n\n📋 Fehlerprotokoll\n\n• Fehler: Zahnablösung\n\n• Bruchbild: Überwiegend Grenzflächenablösung\n\n• Verbundfläche: Trennmittelrückstände\n\n• Vorbereitung: Nicht dokumentiert\n\n• Freigabe: Gesperrt"
    },
    {
      "question": "Welche Maßnahme ist geeignet?",
      "options": [
        "Ausschließlich die Außenfläche der Basis polieren.",
        "Materialkompatibilität und Vorbehandlung prüfen; geeignete Verbundflächen nach Systemvorgabe vorbereiten und sicher wiederherstellen.",
        "Den Zahn ohne Prüfung nur mechanisch in den vorhandenen Hohlraum drücken.",
        "Die Ablösung mit erneutem Trennmittel behandeln."
      ],
      "correct": 1,
      "explanation": "Ein belastbarer Verbund ist von kompatiblen Materialien und geeigneten, sauberen Flächen abhängig.",
      "merksatz": "Verbund braucht eine vorbereitete Grenzfläche.",
      "case": 2,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nBei der Qualitätskontrolle löst sich ein Kunststoffzahn aus der Prothesenbasis. Die basale Zahnfläche ist weitgehend glatt; es sind Reste eines Trennmittels erkennbar. Die Anleitung des verwendeten Materialsystems sieht saubere, vorbereitete Verbundflächen vor.\n\n📋 Fehlerprotokoll\n\n• Fehler: Zahnablösung\n\n• Bruchbild: Überwiegend Grenzflächenablösung\n\n• Verbundfläche: Trennmittelrückstände\n\n• Vorbereitung: Nicht dokumentiert\n\n• Freigabe: Gesperrt"
    },
    {
      "question": "Welche dokumentierte Kontrolle beugt Wiederholungen vor?",
      "options": [
        "Nur den Druckwert ohne Kontrolle der übrigen Prozessschritte dokumentieren.",
        "Alle Zahnflächen grundsätzlich mit einem beliebigen Lösungsmittel behandeln.",
        "Nur die Zahnfarbe vor dem Einbetten schriftlich erfassen.",
        "Zahnmaterial, Basissystem, Sauberkeit und werkstoffgerechte Flächenvorbereitung kontrollieren und erfassen."
      ],
      "correct": 3,
      "explanation": "Die Überwachung der tatsächlichen Verbundvorbereitung ist ein entscheidender Schritt zur Fehlervermeidung.",
      "merksatz": "Sauberkeit, Systemvorgaben und Verbundvorbereitung kontrollieren.",
      "case": 2,
      "part": 3,
      "prompt": "🔍 Qualität sichern\n\nBei der Qualitätskontrolle löst sich ein Kunststoffzahn aus der Prothesenbasis. Die basale Zahnfläche ist weitgehend glatt; es sind Reste eines Trennmittels erkennbar. Die Anleitung des verwendeten Materialsystems sieht saubere, vorbereitete Verbundflächen vor.\n\n📋 Fehlerprotokoll\n\n• Fehler: Zahnablösung\n\n• Bruchbild: Überwiegend Grenzflächenablösung\n\n• Verbundfläche: Trennmittelrückstände\n\n• Vorbereitung: Nicht dokumentiert\n\n• Freigabe: Gesperrt"
    },
    {
      "question": "Welche Ursache ist vorrangig zu untersuchen?",
      "options": [
        "Eine Änderung der Kennedy-Klassifikation",
        "Ausschließlich die Anatomie des Restgebisses",
        "Nur die Form der Drahtklammerenden",
        "Abweichungen von der vorgesehenen Dosierung und Prozessführung"
      ],
      "correct": 3,
      "explanation": "Die festgestellten Prozessabweichungen können Porenbildung und weitere Materialeigenschaften beeinflussen. Sie müssen untersucht werden.",
      "merksatz": "Poren können ein Hinweis auf Verarbeitungsfehler sein.",
      "case": 3,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nEine frisch hergestellte Prothesenbasis weist in mehreren Bereichen sichtbare Poren auf. Die Prozessaufzeichnung zeigt, dass das materialbezogen vorgeschriebene Mischungsverhältnis nicht eingehalten und der vorgeschriebene Druckpolymerisationsschritt ausgelassen wurde. Ein im Labor validiertes Vergleichswerkstück weist die Abweichung nicht auf.\n\n📋 Fehlerprotokoll\n\n• Fehler: Poren in der Basis\n\n• Mischung: Abweichend\n\n• Druckpolymerisation: Vorgeschriebener Schritt ausgelassen\n\n• Vergleichswerkstück: Unauffällig\n\n• Werkstoff: Chemisch härtender Basiskunststoff\n\n• Freigabe: Gesperrt"
    },
    {
      "question": "Wie behandelst du das Werkstück?",
      "options": [
        "Nur den Klammerdraht neu biegen.",
        "Die Basis ohne Verfahrensprüfung mit einem anderen Kunststoff überziehen.",
        "Sperrung beibehalten, Prozessabweichungen klären und bei nicht sicher behebbaren Mängeln systemkonform neu fertigen.",
        "Alle Poren ausschließlich durch Polieren entfernen und sofort freigeben."
      ],
      "correct": 2,
      "explanation": "Poren im Material und nicht eingehaltene Prozessparameter lassen sich nicht zwangsläufig durch Oberflächenbearbeitung beheben. Eine fachgerechte Entscheidung erfordert eine Prozessbewertung.",
      "merksatz": "Sichtbarer Glanz ersetzt keine Materialqualität.",
      "case": 3,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nEine frisch hergestellte Prothesenbasis weist in mehreren Bereichen sichtbare Poren auf. Die Prozessaufzeichnung zeigt, dass das materialbezogen vorgeschriebene Mischungsverhältnis nicht eingehalten und der vorgeschriebene Druckpolymerisationsschritt ausgelassen wurde. Ein im Labor validiertes Vergleichswerkstück weist die Abweichung nicht auf.\n\n📋 Fehlerprotokoll\n\n• Fehler: Poren in der Basis\n\n• Mischung: Abweichend\n\n• Druckpolymerisation: Vorgeschriebener Schritt ausgelassen\n\n• Vergleichswerkstück: Unauffällig\n\n• Werkstoff: Chemisch härtender Basiskunststoff\n\n• Freigabe: Gesperrt"
    },
    {
      "question": "Welche Maßnahme verbessert zukünftige Prozesssicherheit?",
      "options": [
        "Mischungsanteile stets nach optischem Eindruck verändern.",
        "Bei sichtbarer Porosität grundsätzlich nur längere Polierzeiten ansetzen.",
        "Mischungsverhältnis, Druck, Temperatur und Zeit nach Produktvorgaben festlegen, kontrollieren und dokumentieren.",
        "Für alle Basiskunststoffe unabhängig vom System dieselben Verarbeitungswerte übernehmen."
      ],
      "correct": 2,
      "explanation": "Eine nachvollziehbare Kontrolle der materialspezifischen Parameter hilft, Abweichungen früh zu erkennen. Betriebliche Vorgaben sind einzuhalten.",
      "merksatz": "Dosierung und Prozessschritte kontrolliert dokumentieren.",
      "case": 3,
      "part": 3,
      "prompt": "🔍 Qualität sichern\n\nEine frisch hergestellte Prothesenbasis weist in mehreren Bereichen sichtbare Poren auf. Die Prozessaufzeichnung zeigt, dass das materialbezogen vorgeschriebene Mischungsverhältnis nicht eingehalten und der vorgeschriebene Druckpolymerisationsschritt ausgelassen wurde. Ein im Labor validiertes Vergleichswerkstück weist die Abweichung nicht auf.\n\n📋 Fehlerprotokoll\n\n• Fehler: Poren in der Basis\n\n• Mischung: Abweichend\n\n• Druckpolymerisation: Vorgeschriebener Schritt ausgelassen\n\n• Vergleichswerkstück: Unauffällig\n\n• Werkstoff: Chemisch härtender Basiskunststoff\n\n• Freigabe: Gesperrt"
    },
    {
      "question": "Welche Ursache erklärt die Abweichung am ehesten?",
      "options": [
        "Die falsche Auswahl des Klammermaterials als alleinige Ursache",
        "Fehlerhafte Übertragung der Kieferrelation und dadurch unzutreffende Kontaktgestaltung",
        "Eine generell zu große Auflagefläche trotz vollständigem Sitz",
        "Eine übermäßig glänzende Außenfläche"
      ],
      "correct": 1,
      "explanation": "Das verformte Registrat kann die Modellzuordnung und damit die simulierten Kontakte verfälschen.",
      "merksatz": "Zahnkontakte brauchen eine verlässliche Kieferrelation.",
      "case": 4,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nBei der Eingliederung einer Interimsprothese zeigt sich trotz vollständig sitzender Basis ein einzelner deutlich vorzeitiger Kontakt; im Gegenkieferbereich fehlen die geplanten Kontakte. Der Laborprüfung zufolge war das Registrat verformt und die Modellzuordnung wurde nicht erneut kontrolliert.\n\n📋 Fehlerprotokoll\n\n• Sitz: Vollständig\n\n• Okklusion: Vorzeitiger Kontakt\n\n• Registrat: Verformt\n\n• Modellzuordnung: Nicht erneut geprüft\n\n• Auftrag: Kontakte gemäß vorgegebener Relation\n\n• Freigabe: Zurückgestellt"
    },
    {
      "question": "Was ist die richtige weitere Vorgehensweise?",
      "options": [
        "Nur die Halteklammern enger biegen.",
        "Alle Ersatzzähne gleichmäßig abschleifen, ohne die Zuordnung zu prüfen.",
        "Zuverlässige Kieferrelationsdaten mit der Praxis klären, Modelle korrekt zuordnen und Kontaktgestaltung kontrolliert überprüfen.",
        "Die Basisinnenfläche zur Veränderung der Okklusionshöhe ausschleifen."
      ],
      "correct": 2,
      "explanation": "Die Ursache liegt möglicherweise in der Modellzuordnung. Eine ungezielte Korrektur kann funktionelle Fehler verstärken.",
      "merksatz": "Erst Relation sichern, dann Kontakte korrigieren.",
      "case": 4,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nBei der Eingliederung einer Interimsprothese zeigt sich trotz vollständig sitzender Basis ein einzelner deutlich vorzeitiger Kontakt; im Gegenkieferbereich fehlen die geplanten Kontakte. Der Laborprüfung zufolge war das Registrat verformt und die Modellzuordnung wurde nicht erneut kontrolliert.\n\n📋 Fehlerprotokoll\n\n• Sitz: Vollständig\n\n• Okklusion: Vorzeitiger Kontakt\n\n• Registrat: Verformt\n\n• Modellzuordnung: Nicht erneut geprüft\n\n• Auftrag: Kontakte gemäß vorgegebener Relation\n\n• Freigabe: Zurückgestellt"
    },
    {
      "question": "Was muss vor der abschließenden Freigabe geschehen?",
      "options": [
        "Passung und Funktionskontakte erneut prüfen, Abweichungen und Maßnahmen dokumentieren und die klinische Kontrolle abstimmen.",
        "Nur den frühzeitigen Kontakt polieren und alle anderen Kriterien weglassen.",
        "Ausschließlich das Registrat archivieren, ohne die neue Zahnstellung zu prüfen.",
        "Die Freigabe allein anhand der Farbübereinstimmung erteilen."
      ],
      "correct": 0,
      "explanation": "Qualitätsprüfung umfasst Verankerung, Sitz, Kaufunktion und Oberflächen. Nichtkonformitäten und Korrekturen müssen nachvollziehbar sein.",
      "merksatz": "Abweichung dokumentieren, Funktion erneut prüfen.",
      "case": 4,
      "part": 3,
      "prompt": "🔍 Qualität sichern\n\nBei der Eingliederung einer Interimsprothese zeigt sich trotz vollständig sitzender Basis ein einzelner deutlich vorzeitiger Kontakt; im Gegenkieferbereich fehlen die geplanten Kontakte. Der Laborprüfung zufolge war das Registrat verformt und die Modellzuordnung wurde nicht erneut kontrolliert.\n\n📋 Fehlerprotokoll\n\n• Sitz: Vollständig\n\n• Okklusion: Vorzeitiger Kontakt\n\n• Registrat: Verformt\n\n• Modellzuordnung: Nicht erneut geprüft\n\n• Auftrag: Kontakte gemäß vorgegebener Relation\n\n• Freigabe: Zurückgestellt"
    }
  ],
  "intro": "LF 4 – Temporäre partielle Prothesen herstellen\n\nVom Fehler zur fachgerechten Lösung.\n\nAnalysiere realistische Fehlersituationen aus dem Dentallabor. Erkenne Qualitätsmängel, beurteile mögliche Fehlerursachen und entscheide, welche Maßnahmen zur Korrektur und Fehlervermeidung geeignet sind.\n\n5\n\nFehlerfälle\n\n15\n\nTeilaufgaben\n\n15\n\nErreichbare Punkte\n\n📋 So ist dein Training aufgebaut\n\n01 – Fehler erkennen\n\nBeurteile die vorliegende Fehlersituation und identifiziere den Qualitätsmangel.\n\n02 – Fehlerursache analysieren\n\nErmittle anhand der vorliegenden Informationen die wahrscheinlichste Fehlerursache.\n\n03 – Korrekturmaßnahmen bestimmen\n\nWähle eine fachgerechte Maßnahme zur Fehlerbehebung oder Fehlervermeidung.\n\n💡 Hinweise zur Bearbeitung\n\n✓ Lies jede Fehlersituation aufmerksam durch.\n\n✓ Berücksichtige die angegebenen Werkstoffe und Fertigungsverfahren.\n\n✓ Unterscheide zwischen Fehlerbild, Fehlerursache und Korrekturmaßnahme.\n\n✓ Beachte die werkstoffbezogenen und fertigungstechnischen Anforderungen.\n\n✓ Wähle jeweils die fachlich zutreffendste Antwort aus.\n\nNach Abschluss deines Trainings erhältst du die richtigen Lösungen mit ausführlichen fachlichen Erklärungen und einprägsamen Merksätzen.\n\nErkennen. Analysieren. Verbessern.\n\nDein Wissen. Dein Handwerk. Deine Kompetenz."
};
