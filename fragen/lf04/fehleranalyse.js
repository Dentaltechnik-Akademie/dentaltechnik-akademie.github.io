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
        "Ausschließlich eine falsche Zahnfarbe",
        "Unzureichende okklusale Kontakte bei vollständigem Sitz",
        "Zu geringe Retention der elastischen Klammerenden",
        "Mechanische Blockierung des starren Basisanteils im störenden Unterschnitt"
      ],
      "correct": 3,
      "explanation": "Der starre Anteil stößt am nachgewiesenen Hindernis an. Das ist von der erwünschten elastischen Klammerretention zu unterscheiden.",
      "merksatz": "Starre Anteile brauchen einen freien Einschubweg.",
      "case": 0,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nEine Interimsprothese lässt sich auf dem kontrollierten Arbeitsmodell nicht vollständig in der geplanten Einschubrichtung einsetzen. Eine Anfärbeprüfung zeigt Kontakt eines starren Basisanteils an einem nicht ausgeblockten approximalen Unterschnitt. Die flexiblen Klammerenden liegen an den vorgesehenen Retentionsbereichen.\n\n📋 Fehlerprotokoll\n\n• Befund: Unvollständiger Sitz\n\n• Kontaktspur: Starrer Basisanteil\n\n• Unterschnitt: Nicht ausreichend ausgeblockt\n\n• Klammerenden: Vorgesehene Retentionsbereiche\n\n• Freigabe: Gesperrt"
    },
    {
      "question": "Welche Korrekturentscheidung ist fachgerecht?",
      "options": [
        "Einschub prüfen, zulässig korrigieren oder eine Neufertigung vornehmen",
        "Die gesamte Basisinnenfläche gleichmäßig reduzieren",
        "Alle retentiven Klammerzonen ausschleifen, ohne den starren Anteil zu prüfen",
        "Den Zahnstumpf am Arbeitsmodell verändern, bis die Prothese sitzt"
      ],
      "correct": 0,
      "explanation": "Das identifizierte Hindernis wird ursachenbezogen behandelt. Die Passung muss nach jeder zulässigen Korrektur erneut geprüft werden.",
      "merksatz": "Lokal korrigieren statt ungezielt ausschleifen.",
      "case": 0,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nEine Interimsprothese lässt sich auf dem kontrollierten Arbeitsmodell nicht vollständig in der geplanten Einschubrichtung einsetzen. Eine Anfärbeprüfung zeigt Kontakt eines starren Basisanteils an einem nicht ausgeblockten approximalen Unterschnitt. Die flexiblen Klammerenden liegen an den vorgesehenen Retentionsbereichen.\n\n📋 Fehlerprotokoll\n\n• Befund: Unvollständiger Sitz\n\n• Kontaktspur: Starrer Basisanteil\n\n• Unterschnitt: Nicht ausreichend ausgeblockt\n\n• Klammerenden: Vorgesehene Retentionsbereiche\n\n• Freigabe: Gesperrt"
    },
    {
      "question": "Welche vorbeugende Maßnahme ist sinnvoll?",
      "options": [
        "Die Basis stets stärker ausdehnen",
        "Vermessung und Ausblockung dokumentieren und den Einschubweg vor der Fertigung überprüfen",
        "Die Klammern unabhängig von der Einschubrichtung bukkal positionieren",
        "Bei jeder Prothese sämtliche Unterschnitte ohne Unterscheidung ausblocken"
      ],
      "correct": 1,
      "explanation": "Eine planmäßige Analyse unterscheidet gewünschte Retention und störende Unterschnitte und beugt Blockierungen vor.",
      "merksatz": "Einschubweg vor der Fertigung kontrollieren.",
      "case": 0,
      "part": 3,
      "prompt": "🔍 Qualität sichern\n\nEine Interimsprothese lässt sich auf dem kontrollierten Arbeitsmodell nicht vollständig in der geplanten Einschubrichtung einsetzen. Eine Anfärbeprüfung zeigt Kontakt eines starren Basisanteils an einem nicht ausgeblockten approximalen Unterschnitt. Die flexiblen Klammerenden liegen an den vorgesehenen Retentionsbereichen.\n\n📋 Fehlerprotokoll\n\n• Befund: Unvollständiger Sitz\n\n• Kontaktspur: Starrer Basisanteil\n\n• Unterschnitt: Nicht ausreichend ausgeblockt\n\n• Klammerenden: Vorgesehene Retentionsbereiche\n\n• Freigabe: Gesperrt"
    },
    {
      "question": "Welche Ursache ist aufgrund des Fehlerbildes besonders plausibel?",
      "options": [
        "Kerbspannung und Ermüdungsbelastung",
        "Eine ungeeignete Farbe der Ersatzzähne",
        "Ausschließlich eine zu geringe Klammerretention an einem unbeteiligten Zahn",
        "Ein zu breiter Interdentalraum als alleinige Ursache"
      ],
      "correct": 0,
      "explanation": "Die örtlich geschwächte und gekerbte Geometrie kann Spannungsspitzen begünstigen. Wiederholte Lastwechsel können zur Rissentwicklung beitragen.",
      "merksatz": "Schmale Querschnitte und Kerben gezielt beurteilen.",
      "case": 1,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nEine Teilprothese mit Kunststoffbasis zeigt einen Riss an einem schmalen Basisverbinder zwischen zwei Prothesenabschnitten. An der Rissstelle bestehen eine scharfkantige Materialverjüngung und ausgeprägte Schleifriefen. Die Unterlagen zeigen keine für diesen Bereich dokumentierte Querschnittsprüfung.\n\n📋 Fehlerprotokoll\n\n• Fehler: Riss im Basisverbinder\n\n• Querschnitt: Lokal verengt\n\n• Geometrie: Scharfkantiger Übergang\n\n• Oberfläche: Schleifriefen\n\n• Belastung: Wiederholt\n\n• Dokumentation: Querschnittsprüfung fehlt"
    },
    {
      "question": "Wie gehst du mit dem Riss um?",
      "options": [
        "Den Übergang weiter verjüngen, um die Risskante zu entfernen",
        "Den Riss ausschließlich mit Polierpaste glätten",
        "Sperren, Belastung prüfen, Reparatur oder erneute Fertigung klären",
        "Nur das Halteelement an einem anderen Zahn austauschen"
      ],
      "correct": 2,
      "explanation": "Eine rein kosmetische Behandlung beseitigt die mechanische Ursache nicht. Die Maßnahme muss Aufbau, Werkstoff und Belastung berücksichtigen.",
      "merksatz": "Rissursache klären, nicht nur den Riss verdecken.",
      "case": 1,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nEine Teilprothese mit Kunststoffbasis zeigt einen Riss an einem schmalen Basisverbinder zwischen zwei Prothesenabschnitten. An der Rissstelle bestehen eine scharfkantige Materialverjüngung und ausgeprägte Schleifriefen. Die Unterlagen zeigen keine für diesen Bereich dokumentierte Querschnittsprüfung.\n\n📋 Fehlerprotokoll\n\n• Fehler: Riss im Basisverbinder\n\n• Querschnitt: Lokal verengt\n\n• Geometrie: Scharfkantiger Übergang\n\n• Oberfläche: Schleifriefen\n\n• Belastung: Wiederholt\n\n• Dokumentation: Querschnittsprüfung fehlt"
    },
    {
      "question": "Wie kann dieser Fehler konstruktiv vermieden werden?",
      "options": [
        "Den gesamten Verbinder mit tiefen Rillen versehen",
        "Nur den Außenglanz nach der Fertigung dokumentieren",
        "Den Querschnitt an jedem Übergang unabhängig von der Last verkleinern",
        "Querschnitte und Rundungen kontrollieren"
      ],
      "correct": 3,
      "explanation": "Geeignete Geometrie und kontrollierte Ausarbeitung können Kerbwirkung und lokale Schwächung begrenzen.",
      "merksatz": "Querschnitt, Übergänge und Oberfläche gemeinsam prüfen.",
      "case": 1,
      "part": 3,
      "prompt": "🔍 Qualität sichern\n\nEine Teilprothese mit Kunststoffbasis zeigt einen Riss an einem schmalen Basisverbinder zwischen zwei Prothesenabschnitten. An der Rissstelle bestehen eine scharfkantige Materialverjüngung und ausgeprägte Schleifriefen. Die Unterlagen zeigen keine für diesen Bereich dokumentierte Querschnittsprüfung.\n\n📋 Fehlerprotokoll\n\n• Fehler: Riss im Basisverbinder\n\n• Querschnitt: Lokal verengt\n\n• Geometrie: Scharfkantiger Übergang\n\n• Oberfläche: Schleifriefen\n\n• Belastung: Wiederholt\n\n• Dokumentation: Querschnittsprüfung fehlt"
    },
    {
      "question": "Welches Versagensbild liegt nahe?",
      "options": [
        "Ausschließlich kohäsiver Bruch mitten im Zahnmaterial",
        "Ermüdungsbruch des Klammerdrahts",
        "Adhäsionsversagen an Zahn/Basis",
        "Reiner Oberflächenfarbfehler"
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
        "Die Ablösung mit erneutem Trennmittel behandeln",
        "Ausschließlich die Außenfläche der Basis polieren",
        "Den Zahn ohne Prüfung nur mechanisch in den vorhandenen Hohlraum drücken",
        "Kompatibilität und Verbundflächen nach Systemvorgabe prüfen"
      ],
      "correct": 3,
      "explanation": "Ein belastbarer Verbund ist von kompatiblen Materialien und geeigneten, sauberen Flächen abhängig.",
      "merksatz": "Verbund braucht eine vorbereitete Grenzfläche.",
      "case": 2,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nBei der Qualitätskontrolle löst sich ein Kunststoffzahn aus der Prothesenbasis. Die basale Zahnfläche ist weitgehend glatt; es sind Reste eines Trennmittels erkennbar. Die Anleitung des verwendeten Materialsystems sieht saubere, vorbereitete Verbundflächen vor.\n\n📋 Fehlerprotokoll\n\n• Fehler: Zahnablösung\n\n• Bruchbild: Überwiegend Grenzflächenablösung\n\n• Verbundfläche: Trennmittelrückstände\n\n• Vorbereitung: Nicht dokumentiert\n\n• Freigabe: Gesperrt"
    },
    {
      "question": "Welche dokumentierte Kontrolle beugt Wiederholungen vor?",
      "options": [
        "Alle Zahnflächen grundsätzlich mit einem beliebigen Lösungsmittel behandeln",
        "Zahnmaterial, Basissystem, Sauberkeit und werkstoffgerechte Flächenvorbereitung kontrollieren und erfassen",
        "Nur den Druckwert ohne Kontrolle der übrigen Prozessschritte dokumentieren",
        "Nur die Zahnfarbe vor dem Einbetten schriftlich erfassen"
      ],
      "correct": 1,
      "explanation": "Die Überwachung der tatsächlichen Verbundvorbereitung ist ein entscheidender Schritt zur Fehlervermeidung.",
      "merksatz": "Sauberkeit, Systemvorgaben und Verbundvorbereitung kontrollieren.",
      "case": 2,
      "part": 3,
      "prompt": "🔍 Qualität sichern\n\nBei der Qualitätskontrolle löst sich ein Kunststoffzahn aus der Prothesenbasis. Die basale Zahnfläche ist weitgehend glatt; es sind Reste eines Trennmittels erkennbar. Die Anleitung des verwendeten Materialsystems sieht saubere, vorbereitete Verbundflächen vor.\n\n📋 Fehlerprotokoll\n\n• Fehler: Zahnablösung\n\n• Bruchbild: Überwiegend Grenzflächenablösung\n\n• Verbundfläche: Trennmittelrückstände\n\n• Vorbereitung: Nicht dokumentiert\n\n• Freigabe: Gesperrt"
    },
    {
      "question": "Welche Ursache ist vorrangig zu untersuchen?",
      "options": [
        "Nur die Form der Drahtklammerenden",
        "Abweichungen von der vorgesehenen Dosierung und Prozessführung",
        "Ausschließlich die Anatomie des Restgebisses",
        "Eine Änderung der Kennedy-Klassifikation"
      ],
      "correct": 1,
      "explanation": "Die festgestellten Prozessabweichungen können Porenbildung und weitere Materialeigenschaften beeinflussen. Sie müssen untersucht werden.",
      "merksatz": "Poren können ein Hinweis auf Verarbeitungsfehler sein.",
      "case": 3,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nEine frisch hergestellte Prothesenbasis weist in mehreren Bereichen sichtbare Poren auf. Die Prozessaufzeichnung zeigt, dass das materialbezogen vorgeschriebene Mischungsverhältnis nicht eingehalten und der vorgeschriebene Druckpolymerisationsschritt ausgelassen wurde. Ein im Labor validiertes Vergleichswerkstück weist die Abweichung nicht auf.\n\n📋 Fehlerprotokoll\n\n• Fehler: Poren in der Basis\n\n• Mischung: Abweichend\n\n• Druckpolymerisation: Vorgeschriebener Schritt ausgelassen\n\n• Vergleichswerkstück: Unauffällig\n\n• Werkstoff: Chemisch härtender Basiskunststoff\n\n• Freigabe: Gesperrt"
    },
    {
      "question": "Wie behandelst du das Werkstück?",
      "options": [
        "Sperren, Ursache klären, nötigenfalls neu fertigen",
        "Nur den Klammerdraht neu biegen",
        "Die Basis ohne Verfahrensprüfung mit einem anderen Kunststoff überziehen",
        "Alle Poren ausschließlich durch Polieren entfernen und sofort freigeben"
      ],
      "correct": 0,
      "explanation": "Poren im Material und nicht eingehaltene Prozessparameter lassen sich nicht zwangsläufig durch Oberflächenbearbeitung beheben. Eine fachgerechte Entscheidung erfordert eine Prozessbewertung.",
      "merksatz": "Sichtbarer Glanz ersetzt keine Materialqualität.",
      "case": 3,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nEine frisch hergestellte Prothesenbasis weist in mehreren Bereichen sichtbare Poren auf. Die Prozessaufzeichnung zeigt, dass das materialbezogen vorgeschriebene Mischungsverhältnis nicht eingehalten und der vorgeschriebene Druckpolymerisationsschritt ausgelassen wurde. Ein im Labor validiertes Vergleichswerkstück weist die Abweichung nicht auf.\n\n📋 Fehlerprotokoll\n\n• Fehler: Poren in der Basis\n\n• Mischung: Abweichend\n\n• Druckpolymerisation: Vorgeschriebener Schritt ausgelassen\n\n• Vergleichswerkstück: Unauffällig\n\n• Werkstoff: Chemisch härtender Basiskunststoff\n\n• Freigabe: Gesperrt"
    },
    {
      "question": "Welche Maßnahme verbessert zukünftige Prozesssicherheit?",
      "options": [
        "Bei sichtbarer Porosität grundsätzlich nur längere Polierzeiten ansetzen",
        "Mischungsanteile stets nach optischem Eindruck verändern",
        "Dosierung, Druck, Temperatur, Zeit nachvollziehbar dokumentiert kontrollieren",
        "Für alle Basiskunststoffe unabhängig vom System dieselben Verarbeitungswerte übernehmen"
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
        "Eine generell zu große Auflagefläche trotz vollständigem Sitz",
        "Die falsche Auswahl des Klammermaterials als alleinige Ursache",
        "Fehlerhafte Zuordnung der Kiefer",
        "Eine übermäßig glänzende Außenfläche"
      ],
      "correct": 2,
      "explanation": "Das verformte Registrat kann die Modellzuordnung und damit die simulierten Kontakte verfälschen.",
      "merksatz": "Zahnkontakte brauchen eine verlässliche Kieferrelation.",
      "case": 4,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nBei der Eingliederung einer Interimsprothese zeigt sich trotz vollständig sitzender Basis ein einzelner deutlich vorzeitiger Kontakt; im Gegenkieferbereich fehlen die geplanten Kontakte. Der Laborprüfung zufolge war das Registrat verformt und die Modellzuordnung wurde nicht erneut kontrolliert.\n\n📋 Fehlerprotokoll\n\n• Sitz: Vollständig\n\n• Okklusion: Vorzeitiger Kontakt\n\n• Registrat: Verformt\n\n• Modellzuordnung: Nicht erneut geprüft\n\n• Auftrag: Kontakte gemäß vorgegebener Relation\n\n• Freigabe: Zurückgestellt"
    },
    {
      "question": "Was ist die richtige weitere Vorgehensweise?",
      "options": [
        "Relation klären, Modelle neu zuordnen",
        "Nur die Halteklammern enger biegen",
        "Die Basisinnenfläche zur Veränderung der Okklusionshöhe ausschleifen",
        "Alle Ersatzzähne gleichmäßig abschleifen, ohne die Zuordnung zu prüfen"
      ],
      "correct": 0,
      "explanation": "Die Ursache liegt möglicherweise in der Modellzuordnung. Eine ungezielte Korrektur kann funktionelle Fehler verstärken.",
      "merksatz": "Erst Relation sichern, dann Kontakte korrigieren.",
      "case": 4,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nBei der Eingliederung einer Interimsprothese zeigt sich trotz vollständig sitzender Basis ein einzelner deutlich vorzeitiger Kontakt; im Gegenkieferbereich fehlen die geplanten Kontakte. Der Laborprüfung zufolge war das Registrat verformt und die Modellzuordnung wurde nicht erneut kontrolliert.\n\n📋 Fehlerprotokoll\n\n• Sitz: Vollständig\n\n• Okklusion: Vorzeitiger Kontakt\n\n• Registrat: Verformt\n\n• Modellzuordnung: Nicht erneut geprüft\n\n• Auftrag: Kontakte gemäß vorgegebener Relation\n\n• Freigabe: Zurückgestellt"
    },
    {
      "question": "Was muss vor der abschließenden Freigabe geschehen?",
      "options": [
        "Nur den frühzeitigen Kontakt polieren und alle anderen Kriterien weglassen",
        "Passung, Kontakte und Dokumentation; klinische Kontrolle",
        "Ausschließlich das Registrat archivieren, ohne die neue Zahnstellung zu prüfen",
        "Die Freigabe allein anhand der Farbübereinstimmung erteilen"
      ],
      "correct": 1,
      "explanation": "Qualitätsprüfung umfasst Verankerung, Sitz, Kaufunktion und Oberflächen. Nichtkonformitäten und Korrekturen müssen nachvollziehbar sein.",
      "merksatz": "Abweichung dokumentieren, Funktion erneut prüfen.",
      "case": 4,
      "part": 3,
      "prompt": "🔍 Qualität sichern\n\nBei der Eingliederung einer Interimsprothese zeigt sich trotz vollständig sitzender Basis ein einzelner deutlich vorzeitiger Kontakt; im Gegenkieferbereich fehlen die geplanten Kontakte. Der Laborprüfung zufolge war das Registrat verformt und die Modellzuordnung wurde nicht erneut kontrolliert.\n\n📋 Fehlerprotokoll\n\n• Sitz: Vollständig\n\n• Okklusion: Vorzeitiger Kontakt\n\n• Registrat: Verformt\n\n• Modellzuordnung: Nicht erneut geprüft\n\n• Auftrag: Kontakte gemäß vorgegebener Relation\n\n• Freigabe: Zurückgestellt"
    }
  ],
  "intro": "LF 4 – Temporäre partielle Prothesen herstellen\n\nVom Fehler zur fachgerechten Lösung.\n\nAnalysiere realistische Fehlersituationen aus dem Dentallabor. Erkenne Qualitätsmängel, beurteile mögliche Fehlerursachen und entscheide, welche Maßnahmen zur Korrektur und Fehlervermeidung geeignet sind.\n\n5\n\nFehlerfälle\n\n15\n\nTeilaufgaben\n\n15\n\nErreichbare Punkte\n\n📋 So ist dein Training aufgebaut\n\n01 – Fehler erkennen\n\nBeurteile die vorliegende Fehlersituation und identifiziere den Qualitätsmangel.\n\n02 – Fehlerursache analysieren\n\nErmittle anhand der vorliegenden Informationen die wahrscheinlichste Fehlerursache.\n\n03 – Korrekturmaßnahmen bestimmen\n\nWähle eine fachgerechte Maßnahme zur Fehlerbehebung oder Fehlervermeidung.\n\n💡 Hinweise zur Bearbeitung\n\n✓ Lies jede Fehlersituation aufmerksam durch.\n\n✓ Berücksichtige die angegebenen Werkstoffe und Fertigungsverfahren.\n\n✓ Unterscheide zwischen Fehlerbild, Fehlerursache und Korrekturmaßnahme.\n\n✓ Beachte die werkstoffbezogenen und fertigungstechnischen Anforderungen.\n\n✓ Wähle jeweils die fachlich zutreffendste Antwort aus.\n\nNach Abschluss deines Trainings erhältst du die richtigen Lösungen mit ausführlichen fachlichen Erklärungen und einprägsamen Merksätzen.\n\nErkennen. Analysieren. Verbessern.\n\nDein Wissen. Dein Handwerk. Deine Kompetenz."
};
