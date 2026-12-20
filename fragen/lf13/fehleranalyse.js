window.TRAININGS = window.TRAININGS || {};
window.TRAININGS["lf13-fehleranalyse"] = {
  "title": "LF 13 – Fehleranalyse",
  "analysisCases": [
    {
      "title": "Fehlerfall 1 – Schraube blockiert",
      "situation": "Die aktive Platte ist nach der Kunststofffertigung vollständig ausgearbeitet. Beim technischen Funktionstest lässt sich die Schraube nicht wie vorgesehen bewegen. Im Bereich der Funktionsteile sind Kunststoffreste sichtbar.",
      "details": [
        [
          "Symptom",
          "Schraube blockiert"
        ],
        [
          "Befund",
          "Kunststoffreste"
        ],
        [
          "Gerät",
          "Aktive Platte"
        ],
        [
          "Status",
          "Vor Abgabe"
        ]
      ],
      "task": "01   Fehler analysieren\n\n02   Maßnahme beurteilen\n\n03   Qualität sichern\n\nErkennen. Analysieren. Verbessern.",
      "motto": "Erkennen. Analysieren. Verbessern."
    },
    {
      "title": "Fehlerfall 2 – Gebrochener Federdraht",
      "situation": "Eine Platte kommt zur Reparatur zurück. Der Federdraht ist nahe einem mehrfach nachgebogenen Übergang gebrochen. Die Bruchstelle zeigt eine kleine Kerbe.",
      "details": [
        [
          "Symptom",
          "Drahtbruch"
        ],
        [
          "Befund",
          "Kerbe"
        ],
        [
          "Belastung",
          "Wiederholte Biegung"
        ],
        [
          "Status",
          "Reparatur"
        ]
      ],
      "task": "01   Fehler analysieren\n\n02   Maßnahme beurteilen\n\n03   Qualität sichern\n\nErkennen. Analysieren. Verbessern.",
      "motto": "Erkennen. Analysieren. Verbessern."
    },
    {
      "title": "Fehlerfall 3 – Platte kippelt auf dem Modell",
      "situation": "Eine passiv geplante Retentionsplatte sitzt auf dem verifizierten Modell nicht vollständig. Ein Randbereich steht ab. Die einzelnen Klammern lassen sich zwar einhängen, die Gesamtplatte kippelt jedoch.",
      "details": [
        [
          "Symptom",
          "Kippeln"
        ],
        [
          "Gerät",
          "Retentionsplatte"
        ],
        [
          "Befund",
          "Rand steht ab"
        ],
        [
          "Modell",
          "Verifiziert"
        ]
      ],
      "task": "01   Fehler analysieren\n\n02   Maßnahme beurteilen\n\n03   Qualität sichern\n\nErkennen. Analysieren. Verbessern.",
      "motto": "Erkennen. Analysieren. Verbessern."
    },
    {
      "title": "Fehlerfall 4 – Funktionsgerät in falscher Relation",
      "situation": "Ein neu angefertigtes Funktionsgerät zeigt im Artikulator eine vom bestätigten Konstruktionsbiss abweichende Zuordnung. Zwei ältere Registrate lagen ebenfalls am Arbeitsplatz.",
      "details": [
        [
          "Symptom",
          "Relationsabweichung"
        ],
        [
          "Unterlagen",
          "Mehrere Registrate"
        ],
        [
          "Status",
          "Vor Freigabe"
        ],
        [
          "Gerät",
          "Funktionsgerät"
        ]
      ],
      "task": "01   Fehler analysieren\n\n02   Maßnahme beurteilen\n\n03   Qualität sichern\n\nErkennen. Analysieren. Verbessern.",
      "motto": "Erkennen. Analysieren. Verbessern."
    },
    {
      "title": "Fehlerfall 5 – Obturator zeigt Oberflächendefekt",
      "situation": "Eine Defektversorgung mit Hohlkörper wird bei der technischen Endprüfung beanstandet. An einem Übergang ist ein sichtbarer Riss erkennbar. Ein möglicher Flüssigkeitseintritt ist noch ungeklärt.",
      "details": [
        [
          "Symptom",
          "Riss"
        ],
        [
          "Bauteil",
          "Hohlkörper"
        ],
        [
          "Befund",
          "Integrität fraglich"
        ],
        [
          "Status",
          "Gesperrt"
        ]
      ],
      "task": "01   Fehler analysieren\n\n02   Maßnahme beurteilen\n\n03   Qualität sichern\n\nErkennen. Analysieren. Verbessern.",
      "motto": "Erkennen. Analysieren. Verbessern."
    }
  ],
  "questions": [
    {
      "question": "Welche Ursache muss zuerst untersucht werden?",
      "options": [
        "Verminderte Klammerretention am Molar",
        "Kunststoff in Gewinde- oder Führungsbereichen",
        "Veränderte Farbe im Plattenkörper",
        "Zu große horizontale Frontzahnstufe des Modells"
      ],
      "correct": 1,
      "explanation": "Rückstände können die beweglichen Bauteile einer Schraube blockieren.",
      "merksatz": "Funktionsflächen sauber halten.",
      "case": 0,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nDie aktive Platte ist nach der Kunststofffertigung vollständig ausgearbeitet. Beim technischen Funktionstest lässt sich die Schraube nicht wie vorgesehen bewegen. Im Bereich der Funktionsteile sind Kunststoffreste sichtbar.\n\n📋 Fehlerprotokoll\n\n• Symptom: Schraube blockiert\n\n• Befund: Kunststoffreste\n\n• Gerät: Aktive Platte\n\n• Status: Vor Abgabe"
    },
    {
      "question": "Welche Korrektur ist fachgerecht, wenn die Blockade bestätigt ist?",
      "options": [
        "Schraube mit höherem Drehmoment unabhängig vom Widerstand öffnen",
        "Plattenspalt mit zusätzlichem Kunststoff schließen",
        "Führungsstifte zum leichteren Verstellen abschleifen",
        "Rückstände systemgerecht entfernen und Funktion erneut prüfen"
      ],
      "correct": 3,
      "explanation": "Die Korrektur darf die Geometrie und Integrität des Bauteils nicht beschädigen.",
      "merksatz": "Bei unklärbarer Blockade nicht freigeben.",
      "case": 0,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nDie aktive Platte ist nach der Kunststofffertigung vollständig ausgearbeitet. Beim technischen Funktionstest lässt sich die Schraube nicht wie vorgesehen bewegen. Im Bereich der Funktionsteile sind Kunststoffreste sichtbar.\n\n📋 Fehlerprotokoll\n\n• Symptom: Schraube blockiert\n\n• Befund: Kunststoffreste\n\n• Gerät: Aktive Platte\n\n• Status: Vor Abgabe"
    },
    {
      "question": "Welche Vorbeugung ist für den Folgeauftrag geeignet?",
      "options": [
        "Funktionsflächen schützen und Endfunktion prüfen",
        "Schraube vor Kunststofffertigung ohne Abschlusskontrolle testen",
        "Bewegliche Schraubenteile komplett mit Kunststoff umgeben",
        "Klammerretention erst nach Schraubenaktivierung beurteilen"
      ],
      "correct": 0,
      "explanation": "Der Schutz der Funktionsteile während der Fertigung und eine Endprüfung verhindern wiederholte Fehler.",
      "merksatz": "Schutz und Kontrolle verbinden.",
      "case": 0,
      "part": 3,
      "prompt": "🔍 Qualität sichern\n\nDie aktive Platte ist nach der Kunststofffertigung vollständig ausgearbeitet. Beim technischen Funktionstest lässt sich die Schraube nicht wie vorgesehen bewegen. Im Bereich der Funktionsteile sind Kunststoffreste sichtbar.\n\n📋 Fehlerprotokoll\n\n• Symptom: Schraube blockiert\n\n• Befund: Kunststoffreste\n\n• Gerät: Aktive Platte\n\n• Status: Vor Abgabe"
    },
    {
      "question": "Welche Ursache ist technisch plausibel?",
      "options": [
        "Homogene Druckbeanspruchung des ganzen Plattenkörpers",
        "Lokale Spannungsspitzen im Bereich der Kerbe zusammen mit wiederkehrender Biegebeanspruchung",
        "Elastische Rückstellung ohne lokale Spannungen",
        "Verminderte Dichte des Drahts durch Politur"
      ],
      "correct": 1,
      "explanation": "Kerben und zyklische Beanspruchung können einen Drahtbruch begünstigen.",
      "merksatz": "Übergänge und Oberflächen prüfen.",
      "case": 1,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nEine Platte kommt zur Reparatur zurück. Der Federdraht ist nahe einem mehrfach nachgebogenen Übergang gebrochen. Die Bruchstelle zeigt eine kleine Kerbe.\n\n📋 Fehlerprotokoll\n\n• Symptom: Drahtbruch\n\n• Befund: Kerbe\n\n• Belastung: Wiederholte Biegung\n\n• Status: Reparatur"
    },
    {
      "question": "Wie wird über die Instandsetzung entschieden?",
      "options": [
        "Gebrochenes Ende ohne Prüfung wieder in die Einbettung drücken",
        "Die Platte durch maximale Kunststoffstärke an der Bruchstelle festlegen",
        "Neuen Draht mit beliebiger Geometrie in die Basis einbetten",
        "Bruchursache, Draht, Verankerung und Sollfunktion bewerten"
      ],
      "correct": 3,
      "explanation": "Eine geeignete Reparatur muss die ursprüngliche Funktion und mechanische Integrität wiederherstellen.",
      "merksatz": "Ursache vor Reparatur klären.",
      "case": 1,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nEine Platte kommt zur Reparatur zurück. Der Federdraht ist nahe einem mehrfach nachgebogenen Übergang gebrochen. Die Bruchstelle zeigt eine kleine Kerbe.\n\n📋 Fehlerprotokoll\n\n• Symptom: Drahtbruch\n\n• Befund: Kerbe\n\n• Belastung: Wiederholte Biegung\n\n• Status: Reparatur"
    },
    {
      "question": "Welche Maßnahme unterstützt die Vorbeugung?",
      "options": [
        "Den Draht werkstoffgerecht biegen und im belasteten Bereich glatte Übergänge ohne Kerben sicherstellen",
        "Trennung des Drahts im hoch belasteten Übergang",
        "Mehrmaliges Zurückbiegen an derselben schmalen Stelle",
        "Verkleinerung aller Radien unabhängig vom Drahtwerkstoff"
      ],
      "correct": 0,
      "explanation": "Biegeführung und Oberflächenkontrolle sind für die Drahtfunktion wichtig.",
      "merksatz": "Knicks und Kerben vermeiden.",
      "case": 1,
      "part": 3,
      "prompt": "🔍 Qualität sichern\n\nEine Platte kommt zur Reparatur zurück. Der Federdraht ist nahe einem mehrfach nachgebogenen Übergang gebrochen. Die Bruchstelle zeigt eine kleine Kerbe.\n\n📋 Fehlerprotokoll\n\n• Symptom: Drahtbruch\n\n• Befund: Kerbe\n\n• Belastung: Wiederholte Biegung\n\n• Status: Reparatur"
    },
    {
      "question": "Welche Prüfung sollte Vorrang haben?",
      "options": [
        "Eine stärkere Klammeraktivierung als Standardmaßnahme wählen",
        "Den sichtbaren Randbereich ohne weiteren Befund entfernen",
        "Einsetzweg, lokale Innenkontakte und Verformung prüfen",
        "Den Modellgips auf seine Farbe untersuchen"
      ],
      "correct": 2,
      "explanation": "Kippeln muss geometrisch lokalisiert werden, bevor eine Korrektur erfolgt.",
      "merksatz": "Sitzprobleme nicht mit Kraft verdecken.",
      "case": 2,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nEine passiv geplante Retentionsplatte sitzt auf dem verifizierten Modell nicht vollständig. Ein Randbereich steht ab. Die einzelnen Klammern lassen sich zwar einhängen, die Gesamtplatte kippelt jedoch.\n\n📋 Fehlerprotokoll\n\n• Symptom: Kippeln\n\n• Gerät: Retentionsplatte\n\n• Befund: Rand steht ab\n\n• Modell: Verifiziert"
    },
    {
      "question": "Welche Maßnahme passt bei bestätigtem lokalem Störkontakt?",
      "options": [
        "Alle Innenflächen gleichmäßig großflächig abschleifen",
        "Die Platte in umgekehrter Richtung auf das Modell setzen",
        "Gezielt korrigieren, Mindestgeometrie und Sitz erneut prüfen",
        "Klammern unabhängig von der Sollfunktion stark vorspannen"
      ],
      "correct": 2,
      "explanation": "Die Korrektur muss Materialstärke, Gesamtpassung und passive Funktion erhalten.",
      "merksatz": "Korrektur gezielt und kontrolliert.",
      "case": 2,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nEine passiv geplante Retentionsplatte sitzt auf dem verifizierten Modell nicht vollständig. Ein Randbereich steht ab. Die einzelnen Klammern lassen sich zwar einhängen, die Gesamtplatte kippelt jedoch.\n\n📋 Fehlerprotokoll\n\n• Symptom: Kippeln\n\n• Gerät: Retentionsplatte\n\n• Befund: Rand steht ab\n\n• Modell: Verifiziert"
    },
    {
      "question": "Welche Information hilft bei der Ursachenanalyse künftiger Fälle?",
      "options": [
        "Die tatsächlich verwendete Datenversion, die Prozessparameter und Abweichungen zwischen Soll- und Ist-Passung",
        "Einmalige Aufnahme der polierten Außenfläche",
        "Verpackungsmaß und Datum der Farbauswahl",
        "Nur die Anzahl eingebauter Halteelemente"
      ],
      "correct": 0,
      "explanation": "Der Vergleich von Entwurf, Fertigung und Endzustand erleichtert die Fehlerlokalisation.",
      "merksatz": "Prozesskette nachvollziehbar sichern.",
      "case": 2,
      "part": 3,
      "prompt": "🔍 Qualität sichern\n\nEine passiv geplante Retentionsplatte sitzt auf dem verifizierten Modell nicht vollständig. Ein Randbereich steht ab. Die einzelnen Klammern lassen sich zwar einhängen, die Gesamtplatte kippelt jedoch.\n\n📋 Fehlerprotokoll\n\n• Symptom: Kippeln\n\n• Gerät: Retentionsplatte\n\n• Befund: Rand steht ab\n\n• Modell: Verifiziert"
    },
    {
      "question": "Welche Fehlerquelle ist besonders naheliegend?",
      "options": [
        "Abweichender Poliergrad bei gleicher Kieferrelation",
        "Verschleiß der Halteklammer bei unveränderter Relation",
        "Verwechslung oder fehlerhafte Zuordnung der Registrate",
        "Systematischer Farbfehler des Plattenkunststoffs"
      ],
      "correct": 2,
      "explanation": "Die falsche Zuordnung kann die funktionelle Geräteform verändern.",
      "merksatz": "Auftragszuordnung prüfen.",
      "case": 3,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nEin neu angefertigtes Funktionsgerät zeigt im Artikulator eine vom bestätigten Konstruktionsbiss abweichende Zuordnung. Zwei ältere Registrate lagen ebenfalls am Arbeitsplatz.\n\n📋 Fehlerprotokoll\n\n• Symptom: Relationsabweichung\n\n• Unterlagen: Mehrere Registrate\n\n• Status: Vor Freigabe\n\n• Gerät: Funktionsgerät"
    },
    {
      "question": "Wie ist bei bestätigtem Relationsfehler vorzugehen?",
      "options": [
        "Freigabe stoppen, korrekte Relation sichern, neu bewerten",
        "Funktionsflächen verändern, ohne die klinische Relation zu klären",
        "Modelle in mittlerer Stellung zwischen beiden Registraten montieren",
        "Das abweichende Registrat als neuen Konstruktionsbiss übernehmen"
      ],
      "correct": 0,
      "explanation": "Die klinisch vorgegebene Relation ist Grundlage des Geräts und muss gesichert bleiben.",
      "merksatz": "Keine Kompensation ohne geklärte Relation.",
      "case": 3,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nEin neu angefertigtes Funktionsgerät zeigt im Artikulator eine vom bestätigten Konstruktionsbiss abweichende Zuordnung. Zwei ältere Registrate lagen ebenfalls am Arbeitsplatz.\n\n📋 Fehlerprotokoll\n\n• Symptom: Relationsabweichung\n\n• Unterlagen: Mehrere Registrate\n\n• Status: Vor Freigabe\n\n• Gerät: Funktionsgerät"
    },
    {
      "question": "Welche Maßnahme schützt vor Wiederholung?",
      "options": [
        "Funktionskontrolle ohne Referenz zum bestätigten Auftrag durchführen",
        "Die Modellmontage nach dem neuesten Lieferdatum abschätzen",
        "Eindeutige Kennzeichnung und dokumentierter Relationsabgleich",
        "Alle älteren Registrate gemeinsam am Arbeitsplatz bereitlegen"
      ],
      "correct": 2,
      "explanation": "Eindeutige Auftragsdaten und Referenzen sind zentrale QM-Maßnahmen.",
      "merksatz": "Eindeutigkeit vor Verarbeitung.",
      "case": 3,
      "part": 3,
      "prompt": "🔍 Qualität sichern\n\nEin neu angefertigtes Funktionsgerät zeigt im Artikulator eine vom bestätigten Konstruktionsbiss abweichende Zuordnung. Zwei ältere Registrate lagen ebenfalls am Arbeitsplatz.\n\n📋 Fehlerprotokoll\n\n• Symptom: Relationsabweichung\n\n• Unterlagen: Mehrere Registrate\n\n• Status: Vor Freigabe\n\n• Gerät: Funktionsgerät"
    },
    {
      "question": "Welches Qualitätsmerkmal ist vorrangig zu prüfen?",
      "options": [
        "Gewicht der ursprünglichen Abformung",
        "Dichtheit und strukturelle Integrität",
        "Materialpreis der verwendeten Kunststoffe",
        "Helligkeit des Kunststoffs in Seitenansicht"
      ],
      "correct": 1,
      "explanation": "Ein Riss kann die Dichtheit und mechanische Integrität des Hohlkörpers beeinträchtigen.",
      "merksatz": "Riss im Funktionskörper untersuchen.",
      "case": 4,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nEine Defektversorgung mit Hohlkörper wird bei der technischen Endprüfung beanstandet. An einem Übergang ist ein sichtbarer Riss erkennbar. Ein möglicher Flüssigkeitseintritt ist noch ungeklärt.\n\n📋 Fehlerprotokoll\n\n• Symptom: Riss\n\n• Bauteil: Hohlkörper\n\n• Befund: Integrität fraglich\n\n• Status: Gesperrt"
    },
    {
      "question": "Wie ist bei nicht nachweisbar sicher behebbarer Schädigung zu entscheiden?",
      "options": [
        "Den Hohlraum öffnen, ohne das Verschlusskonzept erneut zu beurteilen",
        "Die Dichtheit durch Einfärben des Materials voraussetzen",
        "Den Riss nur optisch polieren und das Gerät übergeben",
        "Neufertigung oder anderes geeignetes Konzept abstimmen"
      ],
      "correct": 3,
      "explanation": "Unsichere Struktur oder Dichtheit rechtfertigt keine technische Freigabe.",
      "merksatz": "Nicht sicher reparierbar: Alternative klären.",
      "case": 4,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nEine Defektversorgung mit Hohlkörper wird bei der technischen Endprüfung beanstandet. An einem Übergang ist ein sichtbarer Riss erkennbar. Ein möglicher Flüssigkeitseintritt ist noch ungeklärt.\n\n📋 Fehlerprotokoll\n\n• Symptom: Riss\n\n• Bauteil: Hohlkörper\n\n• Befund: Integrität fraglich\n\n• Status: Gesperrt"
    },
    {
      "question": "Welche Prüfungen werden nach einer geeigneten Korrektur dokumentiert?",
      "options": [
        "Nur der sichtbare Zustand des bisherigen Risses",
        "Dichtheit, Integrität, Sitz und Pflegezugang",
        "Glanzgrad und Gesamtkosten des Verschlusskörpers",
        "Materialfarbe, Verpackung und Bearbeitungsdauer"
      ],
      "correct": 1,
      "explanation": "Eine vollständige technische Endkontrolle berücksichtigt die Funktion der gesamten Versorgung.",
      "merksatz": "Nach Korrektur Gesamtfunktion prüfen.",
      "case": 4,
      "part": 3,
      "prompt": "🔍 Qualität sichern\n\nEine Defektversorgung mit Hohlkörper wird bei der technischen Endprüfung beanstandet. An einem Übergang ist ein sichtbarer Riss erkennbar. Ein möglicher Flüssigkeitseintritt ist noch ungeklärt.\n\n📋 Fehlerprotokoll\n\n• Symptom: Riss\n\n• Bauteil: Hohlkörper\n\n• Befund: Integrität fraglich\n\n• Status: Gesperrt"
    }
  ],
  "intro": "LF 13 – Therapeutische Geräte herstellen\n\nVom Fehler zur fachgerechten Lösung.\n\nAnalysiere realistische Fehlersituationen aus dem Dentallabor. Erkenne Qualitätsmängel, beurteile mögliche Fehlerursachen und entscheide, welche Maßnahmen zur Korrektur und Fehlervermeidung geeignet sind.\n\n5\n\nFehlerfälle\n\n15\n\nTeilaufgaben\n\n15\n\nErreichbare Punkte\n\n📋 So ist dein Training aufgebaut\n\n01 – Fehler erkennen und analysieren\n\nBeurteile den Qualitätsmangel und seine wahrscheinliche Ursache.\n\n02 – Korrektur beurteilen\n\nEntscheide über eine geeignete Maßnahme zur Korrektur.\n\n03 – Qualität sichern\n\nWähle eine geeignete Kontroll- oder Vorbeugemaßnahme.\n\n💡 Hinweise zur Bearbeitung\n\n✓ Lies jede Fehlersituation aufmerksam durch.\n\n✓ Berücksichtige die angegebenen Werkstoffe und Fertigungsverfahren.\n\n✓ Unterscheide zwischen Fehlerbild, Fehlerursache und Korrekturmaßnahme.\n\n✓ Beachte die werkstoffbezogenen und fertigungstechnischen Anforderungen.\n\n✓ Wähle jeweils die fachlich zutreffendste Antwort aus.\n\nNach Abschluss deines Trainings erhältst du die richtigen Lösungen mit ausführlichen fachlichen Erklärungen und einprägsamen Merksätzen.\n\nErkennen. Analysieren. Verbessern.\n\nDein Wissen. Dein Handwerk. Deine Kompetenz."
};
