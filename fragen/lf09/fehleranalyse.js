window.TRAININGS = window.TRAININGS || {};
window.TRAININGS["lf9-fehleranalyse"] = {
  "title": "LF 9 – Fehleranalyse",
  "analysisCases": [
    {
      "title": "Fehlerfall 1 – Chipping an der Kaufläche",
      "situation": "An einer fertiggestellten Verblendkrone ist im Bereich eines Seitenzahnhöckers ein Stück Keramik abgesplittert. Der digitale Querschnitt zeigt eine ausgeprägt dicke, schlecht unterstützte Verblendung und eine lokal konzentrierte Kontaktstelle.",
      "details": [
        [
          "Schaden",
          "Keramische Absplitterung"
        ],
        [
          "Gerüst",
          "Verblendetes Gerüst"
        ],
        [
          "Befund",
          "Ungleichmäßige keramische Schicht"
        ],
        [
          "Kontakt",
          "Konzentrierte Lastzone"
        ]
      ],
      "task": "01   Fehler analysieren\n\n02   Maßnahme beurteilen\n\n03   Qualität sichern\n\nErkennen. Analysieren. Verbessern.",
      "motto": "Erkennen. Analysieren. Verbessern."
    },
    {
      "title": "Fehlerfall 2 – Ablösung nach dem Metallkeramikbrand",
      "situation": "Nach dem Dentinbrand löst sich eine Verblendpartie überwiegend entlang der Grenzfläche vom Metall. In der Auftragsakte fehlt die Dokumentation der Oberflächenbehandlung.",
      "details": [
        [
          "Schaden",
          "Überwiegend Grenzflächenbruch"
        ],
        [
          "Werkstoffe",
          "Metallkeramik"
        ],
        [
          "Prozess",
          "Konditionierung nicht nachvollziehbar"
        ],
        [
          "Befund",
          "Verbundproblem möglich"
        ]
      ],
      "task": "01   Fehler analysieren\n\n02   Maßnahme beurteilen\n\n03   Qualität sichern\n\nErkennen. Analysieren. Verbessern.",
      "motto": "Erkennen. Analysieren. Verbessern."
    },
    {
      "title": "Fehlerfall 3 – Riss nach dem Abkühlen",
      "situation": "Bei mehreren keramisch verblendeten Zirkonoxidkronen entstehen feine Risse nach einem geänderten Kühlzyklus. Die Materialkombination ist grundsätzlich vorgesehen.",
      "details": [
        [
          "Gerüst",
          "Zirkonoxid"
        ],
        [
          "Schaden",
          "Feine Verblendrisse"
        ],
        [
          "Änderung",
          "Kühlprogramm"
        ],
        [
          "Status",
          "Noch nicht ausgeliefert"
        ]
      ],
      "task": "01   Fehler analysieren\n\n02   Maßnahme beurteilen\n\n03   Qualität sichern\n\nErkennen. Analysieren. Verbessern.",
      "motto": "Erkennen. Analysieren. Verbessern."
    },
    {
      "title": "Fehlerfall 4 – Farbabweichung bei Frontzahnkrone",
      "situation": "Die Krone 12 wirkt bei Tageslicht deutlich heller als der Referenzzahn, im Labor erscheint sie passender. Die während des Laborvergleichs benutzte Lichtquelle ist stark warmtonig.",
      "details": [
        [
          "Zahn",
          "12"
        ],
        [
          "Befund",
          "Wechselnde Farbabweichung"
        ],
        [
          "Referenz",
          "Nachbarzahn"
        ],
        [
          "Beleuchtung",
          "Unterschiedliche Lichtquellen"
        ]
      ],
      "task": "01   Fehler analysieren\n\n02   Maßnahme beurteilen\n\n03   Qualität sichern\n\nErkennen. Analysieren. Verbessern.",
      "motto": "Erkennen. Analysieren. Verbessern."
    },
    {
      "title": "Fehlerfall 5 – Kompositverblendung nicht ausreichend gehärtet",
      "situation": "Bei einer Verblendkrone zeigen sich nach dem vorgesehenen Finish ungewöhnlich weiche Bereiche. Der Lichtgerätetest ist überfällig, und die aufgetragene Schicht war lokal auffällig dick.",
      "details": [
        [
          "Werkstoff",
          "Verblendkomposit"
        ],
        [
          "Befund",
          "Lokale Weichheit nach Endhärtung"
        ],
        [
          "Gerät",
          "Prüfung überfällig"
        ],
        [
          "Schichtung",
          "Teilweise auffällig dick"
        ]
      ],
      "task": "01   Fehler analysieren\n\n02   Maßnahme beurteilen\n\n03   Qualität sichern\n\nErkennen. Analysieren. Verbessern.",
      "motto": "Erkennen. Analysieren. Verbessern."
    }
  ],
  "questions": [
    {
      "question": "Welche Ursachenhypothese ist besonders naheliegend?",
      "options": [
        "Ein zwingend ausschließlich chemischer Verbundbruch ohne Berücksichtigung der Geometrie.",
        "Ein Fehler nur in der Modellfarbe.",
        "Ein zu geringer Farbsättigungswert als alleinige Ursache.",
        "Ungünstige mechanische Unterstützung und lokale Lastkonzentration in der Verblendung."
      ],
      "correct": 3,
      "explanation": "Schichtgeometrie und Belastung können Spannungsspitzen begünstigen; Bruchbild und weitere Faktoren sind zu prüfen.",
      "merksatz": "Chipping ist oft multifaktoriell.",
      "case": 0,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nAn einer fertiggestellten Verblendkrone ist im Bereich eines Seitenzahnhöckers ein Stück Keramik abgesplittert. Der digitale Querschnitt zeigt eine ausgeprägt dicke, schlecht unterstützte Verblendung und eine lokal konzentrierte Kontaktstelle.\n\n📋 Fehlerprotokoll\n\n• Schaden: Keramische Absplitterung\n\n• Gerüst: Verblendetes Gerüst\n\n• Befund: Ungleichmäßige keramische Schicht\n\n• Kontakt: Konzentrierte Lastzone"
    },
    {
      "question": "Wie entscheidest du, ob eine Nacharbeit genügt?",
      "options": [
        "Unabhängig von Schaden und Werkstoff sämtliche Kronen neu herstellen.",
        "Den Kontakt allein durch Verändern des Gegenkiefermodells korrigieren.",
        "Schadenstiefe, Restkeramik, Gerüst, Kontakt und geeignete Reparaturmöglichkeit mit der Praxis beurteilen.",
        "Jede Absplitterung mit beliebiger Glasur abdecken."
      ],
      "correct": 2,
      "explanation": "Nicht jeder Schaden ist technisch und klinisch sinnvoll reparierbar.",
      "merksatz": "Nacharbeit nur bei geeigneter Restversorgung.",
      "case": 0,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nAn einer fertiggestellten Verblendkrone ist im Bereich eines Seitenzahnhöckers ein Stück Keramik abgesplittert. Der digitale Querschnitt zeigt eine ausgeprägt dicke, schlecht unterstützte Verblendung und eine lokal konzentrierte Kontaktstelle.\n\n📋 Fehlerprotokoll\n\n• Schaden: Keramische Absplitterung\n\n• Gerüst: Verblendetes Gerüst\n\n• Befund: Ungleichmäßige keramische Schicht\n\n• Kontakt: Konzentrierte Lastzone"
    },
    {
      "question": "Welche Vorbeugung ist bei einem neuen Entwurf sinnvoll?",
      "options": [
        "Nur die Zahnfarbe früher festlegen.",
        "Die gesamte Gerüstwand gleichmäßig ohne Bezug zur Anatomie reduzieren.",
        "Anatomische Gerüstunterstützung, Schichtstärken und funktionelle Kontaktlage bereits vor Fertigung prüfen.",
        "Die Verblendschicht am betroffenen Höcker generell dicker machen."
      ],
      "correct": 2,
      "explanation": "Eine abgestimmte Konstruktion unterstützt die Verblendung dort, wo Kräfte wirken.",
      "merksatz": "Konstruktion und Funktion früh prüfen.",
      "case": 0,
      "part": 3,
      "prompt": "🔍 Qualität sichern\n\nAn einer fertiggestellten Verblendkrone ist im Bereich eines Seitenzahnhöckers ein Stück Keramik abgesplittert. Der digitale Querschnitt zeigt eine ausgeprägt dicke, schlecht unterstützte Verblendung und eine lokal konzentrierte Kontaktstelle.\n\n📋 Fehlerprotokoll\n\n• Schaden: Keramische Absplitterung\n\n• Gerüst: Verblendetes Gerüst\n\n• Befund: Ungleichmäßige keramische Schicht\n\n• Kontakt: Konzentrierte Lastzone"
    },
    {
      "question": "Welche Prüfung ist besonders sinnvoll?",
      "options": [
        "Werkstoffkombination, Oxidschicht, Reinigung, Kontamination und Brennprotokoll nachvollziehen.",
        "Ausschließlich die Farbe des Gegenkiefermodells kontrollieren.",
        "Die Ursache sicher nur als zu hohen WAK bezeichnen.",
        "Die Grenzfläche ungeprüft als kohäsiven Bruch klassifizieren."
      ],
      "correct": 0,
      "explanation": "Grenzflächenversagen kann mehrere chemische, thermische oder mechanische Ursachen haben.",
      "merksatz": "Bruchbild ist Ausgangspunkt der Analyse.",
      "case": 1,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nNach dem Dentinbrand löst sich eine Verblendpartie überwiegend entlang der Grenzfläche vom Metall. In der Auftragsakte fehlt die Dokumentation der Oberflächenbehandlung.\n\n📋 Fehlerprotokoll\n\n• Schaden: Überwiegend Grenzflächenbruch\n\n• Werkstoffe: Metallkeramik\n\n• Prozess: Konditionierung nicht nachvollziehbar\n\n• Befund: Verbundproblem möglich"
    },
    {
      "question": "Wie ist vor einer erneuten Verblendung vorzugehen?",
      "options": [
        "Gerüstzustand und systemgerechte Aufarbeitung prüfen; bei nicht zuverlässig geeigneter Grundlage neu fertigen.",
        "Jede Oxidschicht unabhängig von Legierung möglichst dick wachsen lassen.",
        "Weitere Keramik ohne Vorbehandlung auf die Schadstelle aufbringen.",
        "Das Gerüst grundsätzlich nur hochglanzpolieren, unabhängig vom Verblendsystem."
      ],
      "correct": 0,
      "explanation": "Der vorgesehene Verbund muss auf einer geeigneten Oberfläche wiederhergestellt werden.",
      "merksatz": "Vor Neuverblendung Ursache und Untergrund klären.",
      "case": 1,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nNach dem Dentinbrand löst sich eine Verblendpartie überwiegend entlang der Grenzfläche vom Metall. In der Auftragsakte fehlt die Dokumentation der Oberflächenbehandlung.\n\n📋 Fehlerprotokoll\n\n• Schaden: Überwiegend Grenzflächenbruch\n\n• Werkstoffe: Metallkeramik\n\n• Prozess: Konditionierung nicht nachvollziehbar\n\n• Befund: Verbundproblem möglich"
    },
    {
      "question": "Wie lässt sich die Fehlervermeidung dokumentieren?",
      "options": [
        "Freigegebene Werkstoffkombination, Konditionierungsparameter, Brennprotokoll und Prüfbefund zusammen erfassen.",
        "Nur den Namen der Polierpaste notieren.",
        "Nur die endgültige Zahnfarbe erfassen.",
        "Auf Prozessdaten künftig verzichten."
      ],
      "correct": 0,
      "explanation": "Nachvollziehbare Schritte vereinfachen die Kontrolle und Wiederholbarkeit.",
      "merksatz": "Verbundprozess dokumentieren.",
      "case": 1,
      "part": 3,
      "prompt": "🔍 Qualität sichern\n\nNach dem Dentinbrand löst sich eine Verblendpartie überwiegend entlang der Grenzfläche vom Metall. In der Auftragsakte fehlt die Dokumentation der Oberflächenbehandlung.\n\n📋 Fehlerprotokoll\n\n• Schaden: Überwiegend Grenzflächenbruch\n\n• Werkstoffe: Metallkeramik\n\n• Prozess: Konditionierung nicht nachvollziehbar\n\n• Befund: Verbundproblem möglich"
    },
    {
      "question": "Welche Hypothese sollte gezielt geprüft werden?",
      "options": [
        "Eine grundsätzlich zu hohe Härte des Modells.",
        "Ungünstige thermische Gradienten und Restspannungen infolge der geänderten Kühlführung.",
        "Ein ausschließlich falscher Zahnfarbton.",
        "Die alleinige Annahme eines klinischen Überlastungsfehlers vor der Eingliederung."
      ],
      "correct": 1,
      "explanation": "Zeitlicher Zusammenhang mit der Kühländerung begründet eine Prozesshypothese, beweist sie aber nicht.",
      "merksatz": "Änderung im thermischen Prozess untersuchen.",
      "case": 2,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nBei mehreren keramisch verblendeten Zirkonoxidkronen entstehen feine Risse nach einem geänderten Kühlzyklus. Die Materialkombination ist grundsätzlich vorgesehen.\n\n📋 Fehlerprotokoll\n\n• Gerüst: Zirkonoxid\n\n• Schaden: Feine Verblendrisse\n\n• Änderung: Kühlprogramm\n\n• Status: Noch nicht ausgeliefert"
    },
    {
      "question": "Wie gehst du mit den betroffenen Kronen um?",
      "options": [
        "Nur überglasieren und Risse als vollständig behoben erklären.",
        "Die Risse nur auf Fotos überdecken.",
        "Nicht freigeben, Risse und Werkstoffzustand beurteilen sowie Herstellerprozess und geeignete Neufertigung oder Nacharbeit klären.",
        "Kühlzeiten weiter verkürzen, um Arbeit zu sparen."
      ],
      "correct": 2,
      "explanation": "Eine oberflächliche Kaschierung stellt die Integrität der Verblendung nicht zuverlässig wieder her.",
      "merksatz": "Rissige Arbeiten nicht ungeprüft freigeben.",
      "case": 2,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nBei mehreren keramisch verblendeten Zirkonoxidkronen entstehen feine Risse nach einem geänderten Kühlzyklus. Die Materialkombination ist grundsätzlich vorgesehen.\n\n📋 Fehlerprotokoll\n\n• Gerüst: Zirkonoxid\n\n• Schaden: Feine Verblendrisse\n\n• Änderung: Kühlprogramm\n\n• Status: Noch nicht ausgeliefert"
    },
    {
      "question": "Welche Maßnahme prüft die Wirksamkeit der Prozesskorrektur?",
      "options": [
        "Zukünftig nur die Solltemperatur am Display ansehen.",
        "Vorgesehenen Zyklus wiederherstellen, mit geeigneten Prüfstücken und Protokollen kontrollieren und Ergebnisse dokumentieren.",
        "Nur die Kühlprogrammnummer umbenennen.",
        "Alle Kontrollproben ohne Prüfung entsorgen."
      ],
      "correct": 1,
      "explanation": "Eine kontrollierte Überprüfung zeigt, ob die wiederhergestellte Prozessführung wirksam ist.",
      "merksatz": "Prozessänderung mit Qualitätsbefund überprüfen.",
      "case": 2,
      "part": 3,
      "prompt": "🔍 Qualität sichern\n\nBei mehreren keramisch verblendeten Zirkonoxidkronen entstehen feine Risse nach einem geänderten Kühlzyklus. Die Materialkombination ist grundsätzlich vorgesehen.\n\n📋 Fehlerprotokoll\n\n• Gerüst: Zirkonoxid\n\n• Schaden: Feine Verblendrisse\n\n• Änderung: Kühlprogramm\n\n• Status: Noch nicht ausgeliefert"
    },
    {
      "question": "Welche optische Fehlerursache ist zu untersuchen?",
      "options": [
        "Beleuchtungs- und mögliche Metamerieeffekte sowie Unterschiede in Helligkeit und Schichtoptik.",
        "Eine zu hohe Lichtleistung des Polymerisationsgeräts als sicherer Grund.",
        "Ein Fehler ausschließlich der Präparationsgrenze.",
        "Ein zwangsläufiger Gerüstbruch."
      ],
      "correct": 0,
      "explanation": "Die wechselnde Wahrnehmung kann durch spektrale Unterschiede und Vergleichsbedingungen beeinflusst werden.",
      "merksatz": "Farbe unter geeigneten Vergleichsbedingungen prüfen.",
      "case": 3,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nDie Krone 12 wirkt bei Tageslicht deutlich heller als der Referenzzahn, im Labor erscheint sie passender. Die während des Laborvergleichs benutzte Lichtquelle ist stark warmtonig.\n\n📋 Fehlerprotokoll\n\n• Zahn: 12\n\n• Befund: Wechselnde Farbabweichung\n\n• Referenz: Nachbarzahn\n\n• Beleuchtung: Unterschiedliche Lichtquellen"
    },
    {
      "question": "Welche Korrekturentscheidung ist geeignet?",
      "options": [
        "Sämtliche Schneidemassen unabhängig vom Befund entfernen.",
        "Nur für das warme Laborlicht nacharbeiten.",
        "Die Kronenstärke zur Farbkorrektur beliebig verringern.",
        "Neue abgestimmte Farbreferenz verwenden, Helligkeit und individuelle Merkmale beurteilen und werkstoffgerecht korrigieren."
      ],
      "correct": 3,
      "explanation": "Ästhetische Korrektur braucht kontrollierte Referenzen und ausreichende Restschichtstärke.",
      "merksatz": "Farbanpassung nicht ohne Referenz.",
      "case": 3,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nDie Krone 12 wirkt bei Tageslicht deutlich heller als der Referenzzahn, im Labor erscheint sie passender. Die während des Laborvergleichs benutzte Lichtquelle ist stark warmtonig.\n\n📋 Fehlerprotokoll\n\n• Zahn: 12\n\n• Befund: Wechselnde Farbabweichung\n\n• Referenz: Nachbarzahn\n\n• Beleuchtung: Unterschiedliche Lichtquellen"
    },
    {
      "question": "Was ist für künftige Fälle hilfreich?",
      "options": [
        "Ausschließlich Aufnahme von Fotos ohne Farbvergleichsmuster.",
        "Nur die Farbbestimmung am trockenen Modellstumpf.",
        "Die gleiche Zahnfarbe für alle Frontzähne vorgeben.",
        "Standardisierte Lichtbedingungen, Dokumentation der Farbzonen und geeigneter Referenzfotos."
      ],
      "correct": 3,
      "explanation": "Reproduzierbare Referenzen reduzieren Fehler in der Kommunikation und Schichtung.",
      "merksatz": "Farbkommunikation standardisieren.",
      "case": 3,
      "part": 3,
      "prompt": "🔍 Qualität sichern\n\nDie Krone 12 wirkt bei Tageslicht deutlich heller als der Referenzzahn, im Labor erscheint sie passender. Die während des Laborvergleichs benutzte Lichtquelle ist stark warmtonig.\n\n📋 Fehlerprotokoll\n\n• Zahn: 12\n\n• Befund: Wechselnde Farbabweichung\n\n• Referenz: Nachbarzahn\n\n• Beleuchtung: Unterschiedliche Lichtquellen"
    },
    {
      "question": "Welche Ursachen werden besonders geprüft?",
      "options": [
        "Nur die Farbe der Glanzpolitur.",
        "Lichtleistung, Materialzustand, Schichtdicke und vorgeschriebene Polymerisationsparameter.",
        "Ausschließlich die Masse des Gegenkiefermodells.",
        "Nur der WAK des Metallgerüsts."
      ],
      "correct": 1,
      "explanation": "Unzureichende Lichtdurchdringung oder ein fehlerhafter Prozess können die Polymerisation beeinträchtigen.",
      "merksatz": "Schicht und Härteprozess analysieren.",
      "case": 4,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nBei einer Verblendkrone zeigen sich nach dem vorgesehenen Finish ungewöhnlich weiche Bereiche. Der Lichtgerätetest ist überfällig, und die aufgetragene Schicht war lokal auffällig dick.\n\n📋 Fehlerprotokoll\n\n• Werkstoff: Verblendkomposit\n\n• Befund: Lokale Weichheit nach Endhärtung\n\n• Gerät: Prüfung überfällig\n\n• Schichtung: Teilweise auffällig dick"
    },
    {
      "question": "Was ist vor der Freigabe zu tun?",
      "options": [
        "Eine weitere Deckschicht ohne Prüfung auftragen.",
        "Nur die Oberfläche härter polieren.",
        "Die Arbeit sperren, Gerätestatus und Materialeignung prüfen und eine systemgerechte Korrektur oder Neufertigung festlegen.",
        "Bei beliebig hoher Temperatur einen Keramikbrand ausführen."
      ],
      "correct": 2,
      "explanation": "Unzureichende Aushärtung wird nicht durch optisches Finish zuverlässig behoben.",
      "merksatz": "Keine Freigabe bei unklarer Aushärtung.",
      "case": 4,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nBei einer Verblendkrone zeigen sich nach dem vorgesehenen Finish ungewöhnlich weiche Bereiche. Der Lichtgerätetest ist überfällig, und die aufgetragene Schicht war lokal auffällig dick.\n\n📋 Fehlerprotokoll\n\n• Werkstoff: Verblendkomposit\n\n• Befund: Lokale Weichheit nach Endhärtung\n\n• Gerät: Prüfung überfällig\n\n• Schichtung: Teilweise auffällig dick"
    },
    {
      "question": "Welche Vorbeugung ist sinnvoll?",
      "options": [
        "Alle Komposite mit einem pauschalen Minimalzyklus verarbeiten.",
        "Gerät entsprechend Vorgaben warten und prüfen, geeignete Schichten und dokumentierte Aushärteparameter verwenden.",
        "Den Wartungsplan streichen.",
        "Die Lichtleistung nur anhand der sichtbaren Helligkeit einschätzen."
      ],
      "correct": 1,
      "explanation": "Kontrollierte Gerätebedingungen und produktspezifische Verarbeitung sichern die Wiederholbarkeit.",
      "merksatz": "Polymerisationsgerät und Prozess regelmäßig kontrollieren.",
      "case": 4,
      "part": 3,
      "prompt": "🔍 Qualität sichern\n\nBei einer Verblendkrone zeigen sich nach dem vorgesehenen Finish ungewöhnlich weiche Bereiche. Der Lichtgerätetest ist überfällig, und die aufgetragene Schicht war lokal auffällig dick.\n\n📋 Fehlerprotokoll\n\n• Werkstoff: Verblendkomposit\n\n• Befund: Lokale Weichheit nach Endhärtung\n\n• Gerät: Prüfung überfällig\n\n• Schichtung: Teilweise auffällig dick"
    }
  ],
  "intro": "LF 9 – Verblendkronen herstellen\n\nVom Fehler zur fachgerechten Lösung.\n\nAnalysiere realistische Fehlersituationen aus dem Dentallabor. Erkenne Qualitätsmängel, beurteile mögliche Fehlerursachen und entscheide, welche Maßnahmen zur Korrektur und Fehlervermeidung geeignet sind.\n\n5\n\nFehlerfälle\n\n15\n\nTeilaufgaben\n\n15\n\nErreichbare Punkte\n\n📋 So ist dein Training aufgebaut\n\n01 – Fehler erkennen und analysieren\n\nBeurteile den Qualitätsmangel und seine wahrscheinliche Ursache.\n\n02 – Korrektur beurteilen\n\nEntscheide über eine geeignete Maßnahme zur Korrektur.\n\n03 – Qualität sichern\n\nWähle eine geeignete Kontroll- oder Vorbeugemaßnahme.\n\n💡 Hinweise zur Bearbeitung\n\n✓ Lies jede Fehlersituation aufmerksam durch.\n\n✓ Berücksichtige die angegebenen Werkstoffe und Fertigungsverfahren.\n\n✓ Unterscheide zwischen Fehlerbild, Fehlerursache und Korrekturmaßnahme.\n\n✓ Beachte die werkstoffbezogenen und fertigungstechnischen Anforderungen.\n\n✓ Wähle jeweils die fachlich zutreffendste Antwort aus.\n\nNach Abschluss deines Trainings erhältst du die richtigen Lösungen mit ausführlichen fachlichen Erklärungen und einprägsamen Merksätzen.\n\nErkennen. Analysieren. Verbessern.\n\nDein Wissen. Dein Handwerk. Deine Kompetenz."
};
