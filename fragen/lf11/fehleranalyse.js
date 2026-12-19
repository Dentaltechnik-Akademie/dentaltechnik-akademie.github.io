window.TRAININGS = window.TRAININGS || {};
window.TRAININGS["lf11-fehleranalyse"] = {
  "title": "LF 11 – Fehleranalyse",
  "analysisCases": [
    {
      "title": "Fehlerfall 1 – Teleskopprothese klemmt",
      "situation": "Eine neu gefertigte Teleskopprothese lässt sich auf dem verifizierten Modell nur schwer eingliedern. Die einzelnen Primär- und Sekundärkronen waren vor dem Gerüstfügen unauffällig.",
      "details": [
        [
          "Befund",
          "Hoher Eingliederungswiderstand nach Fügen"
        ],
        [
          "Einzelpassung",
          "Vorher unauffällig"
        ],
        [
          "Verdacht",
          "Lagefehler oder Verzug"
        ],
        [
          "Status",
          "Nicht freigegeben"
        ]
      ],
      "task": "01   Fehler analysieren\n\n02   Maßnahme beurteilen\n\n03   Qualität sichern\n\nErkennen. Analysieren. Verbessern.",
      "motto": "Erkennen. Analysieren. Verbessern."
    },
    {
      "title": "Fehlerfall 2 – Halteverlust am Geschiebe",
      "situation": "Eine getragene Kombinationsprothese verliert zunehmend Halt. Der Austausch eines Retentionseinsatzes ist für das dokumentierte Geschiebesystem vorgesehen. Angaben zum Zustand der Patrize fehlen.",
      "details": [
        [
          "Befund",
          "Abnehmende Retention"
        ],
        [
          "System",
          "Identifiziert"
        ],
        [
          "Möglicher Defekt",
          "Verschleiß am Einsatz oder Gegenstück"
        ],
        [
          "Klinik",
          "Abklärung erbeten"
        ]
      ],
      "task": "01   Fehler analysieren\n\n02   Maßnahme beurteilen\n\n03   Qualität sichern\n\nErkennen. Analysieren. Verbessern.",
      "motto": "Erkennen. Analysieren. Verbessern."
    },
    {
      "title": "Fehlerfall 3 – Sattel kippt unter Belastung",
      "situation": "Eine Kombinationsprothese hält im Ruhezustand, bewegt sich jedoch bei einer Belastung im Freiendbereich. Die Praxis berichtet über eine veränderte Sattellagerung.",
      "details": [
        [
          "Befund",
          "Kippbewegung"
        ],
        [
          "Region",
          "Freiendsattel"
        ],
        [
          "Haltefunktion",
          "Im Ruhezustand erhalten"
        ],
        [
          "Verdacht",
          "Abstützung oder Lagerveränderung"
        ]
      ],
      "task": "01   Fehler analysieren\n\n02   Maßnahme beurteilen\n\n03   Qualität sichern\n\nErkennen. Analysieren. Verbessern.",
      "motto": "Erkennen. Analysieren. Verbessern."
    },
    {
      "title": "Fehlerfall 4 – Riss an der Fügezone",
      "situation": "Nach einer Reklamation zeigt eine metallische Kombinationsprothese einen Riss an der Verbindung zwischen Sekundärteil und Gerüst. Die Fügeprozessdaten sind nur teilweise dokumentiert.",
      "details": [
        [
          "Befund",
          "Riss an tragender Fügezone"
        ],
        [
          "Material",
          "Metallische Komponenten"
        ],
        [
          "Prozess",
          "Teilweise undokumentiert"
        ],
        [
          "Status",
          "Reparaturfähigkeit ungeklärt"
        ]
      ],
      "task": "01   Fehler analysieren\n\n02   Maßnahme beurteilen\n\n03   Qualität sichern\n\nErkennen. Analysieren. Verbessern.",
      "motto": "Erkennen. Analysieren. Verbessern."
    },
    {
      "title": "Fehlerfall 5 – Stegreiter sitzt nicht vollständig",
      "situation": "Bei einer neu gefertigten Stegprothese ist die Einsetzung am vorgesehenen Profil unvollständig. Im Bereich der Aufnahme finden sich Kunststoffreste, das Stegprofil ist noch nicht abschließend geprüft.",
      "details": [
        [
          "Befund",
          "Unvollständiger Sitz"
        ],
        [
          "Reiter",
          "Freigegebenes System"
        ],
        [
          "Sichtbefund",
          "Kunststoffreste"
        ],
        [
          "Status",
          "Vor Auslieferung"
        ]
      ],
      "task": "01   Fehler analysieren\n\n02   Maßnahme beurteilen\n\n03   Qualität sichern\n\nErkennen. Analysieren. Verbessern.",
      "motto": "Erkennen. Analysieren. Verbessern."
    }
  ],
  "questions": [
    {
      "question": "Welche Ursache muss besonders untersucht werden?",
      "options": [
        "Eine durch Fixierung oder Fügen veränderte relative Position der Sekundärteile.",
        "Sicher allein ein falscher Farbton der Zähne.",
        "Die Anzahl der künstlichen Zähne als alleiniger Grund.",
        "Grundsätzlich zu geringe Härte des Modellgipses ohne Befund."
      ],
      "correct": 0,
      "explanation": "Die zeitliche Veränderung nach dem Fügen begründet die Prüfung der Gesamtgeometrie.",
      "merksatz": "Vor- und Nachzustand vergleichen.",
      "case": 0,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nEine neu gefertigte Teleskopprothese lässt sich auf dem verifizierten Modell nur schwer eingliedern. Die einzelnen Primär- und Sekundärkronen waren vor dem Gerüstfügen unauffällig.\n\n📋 Fehlerprotokoll\n\n• Befund: Hoher Eingliederungswiderstand nach Fügen\n\n• Einzelpassung: Vorher unauffällig\n\n• Verdacht: Lagefehler oder Verzug\n\n• Status: Nicht freigegeben"
    },
    {
      "question": "Wie ist bei bestätigtem Lagefehler vorzugehen?",
      "options": [
        "Systemgerechte Korrektur der Verbindung oder Neufertigung beurteilen, ohne die vorgesehenen Funktionsflächen beliebig zu verändern.",
        "Alle Primärteile bis zum lockeren Sitz ausdünnen.",
        "Das Modell auf die fehlerhafte Prothese zurechtfräsen.",
        "Die Prothese mit hoher Kraft auf das Modell setzen."
      ],
      "correct": 0,
      "explanation": "Ein fehlerhafter Verbund darf nicht durch unkontrollierten Passungsverlust ausgeglichen werden.",
      "merksatz": "Lagefehler an der Ursache korrigieren.",
      "case": 0,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nEine neu gefertigte Teleskopprothese lässt sich auf dem verifizierten Modell nur schwer eingliedern. Die einzelnen Primär- und Sekundärkronen waren vor dem Gerüstfügen unauffällig.\n\n📋 Fehlerprotokoll\n\n• Befund: Hoher Eingliederungswiderstand nach Fügen\n\n• Einzelpassung: Vorher unauffällig\n\n• Verdacht: Lagefehler oder Verzug\n\n• Status: Nicht freigegeben"
    },
    {
      "question": "Welche Vorbeugung ist bei Folgeaufträgen geeignet?",
      "options": [
        "Künftig nur die Einzelpassung kontrollieren.",
        "Die Spannungsprüfung durch eine reine Farbbewertung ersetzen.",
        "Die Fixierung künftig weglassen.",
        "Relative Lage vor Fügen stabil sichern, Prozess kontrollieren und Gesamtsitz danach prüfen."
      ],
      "correct": 3,
      "explanation": "Eine durchgängige Passungsprüfung erkennt Veränderungen durch das Fügen.",
      "merksatz": "Fügegeometrie absichern.",
      "case": 0,
      "part": 3,
      "prompt": "🔍 Qualität sichern\n\nEine neu gefertigte Teleskopprothese lässt sich auf dem verifizierten Modell nur schwer eingliedern. Die einzelnen Primär- und Sekundärkronen waren vor dem Gerüstfügen unauffällig.\n\n📋 Fehlerprotokoll\n\n• Befund: Hoher Eingliederungswiderstand nach Fügen\n\n• Einzelpassung: Vorher unauffällig\n\n• Verdacht: Lagefehler oder Verzug\n\n• Status: Nicht freigegeben"
    },
    {
      "question": "Welche Prüfungen stehen am Anfang?",
      "options": [
        "Ausschließlich einen stärkeren Einsatz bestellen.",
        "Einsatz, Patrize, Sitz, Verschleiß und funktionelle Belastungsbeziehungen beurteilen.",
        "Die Funktion der Pfeilerverankerung ungeprüft voraussetzen.",
        "Nur die Zahnfarbe der Prothese überprüfen."
      ],
      "correct": 1,
      "explanation": "Haltverlust kann am Verschleißteil, Gegenstück oder an der Gesamtsituation liegen.",
      "merksatz": "Verschleißursache eingrenzen.",
      "case": 1,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nEine getragene Kombinationsprothese verliert zunehmend Halt. Der Austausch eines Retentionseinsatzes ist für das dokumentierte Geschiebesystem vorgesehen. Angaben zum Zustand der Patrize fehlen.\n\n📋 Fehlerprotokoll\n\n• Befund: Abnehmende Retention\n\n• System: Identifiziert\n\n• Möglicher Defekt: Verschleiß am Einsatz oder Gegenstück\n\n• Klinik: Abklärung erbeten"
    },
    {
      "question": "Welche Maßnahme bei bestätigtem Verschleiß eines austauschbaren Einsatzes ist geeignet?",
      "options": [
        "Freigegebenen passenden Einsatz wählen, Zustand der Gegenfläche beachten und Funktion abstimmen.",
        "Jeden beliebigen Einsatz gleicher Farbe einpressen.",
        "Die Haltefläche grundsätzlich mit Wachs beschichten.",
        "Die Patrize ohne Rücksicht auf das System aufrauen."
      ],
      "correct": 0,
      "explanation": "Das Ersatzteil muss zum dokumentierten System und Befund passen.",
      "merksatz": "Passendes Ersatzteil statt beliebige Verstärkung.",
      "case": 1,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nEine getragene Kombinationsprothese verliert zunehmend Halt. Der Austausch eines Retentionseinsatzes ist für das dokumentierte Geschiebesystem vorgesehen. Angaben zum Zustand der Patrize fehlen.\n\n📋 Fehlerprotokoll\n\n• Befund: Abnehmende Retention\n\n• System: Identifiziert\n\n• Möglicher Defekt: Verschleiß am Einsatz oder Gegenstück\n\n• Klinik: Abklärung erbeten"
    },
    {
      "question": "Wie wird die Wiederherstellung bewertet?",
      "options": [
        "Auf eine Prüfung der Bewegung beim Herausnehmen verzichten.",
        "Nur die Verpackung des neuen Einsatzes archivieren.",
        "Gesamtsitz, vorgesehene Haltewirkung, Entnahmeweg und Rückmeldung der Praxis kontrollieren.",
        "Den größtmöglichen Halt unabhängig von der Handhabung als Erfolg ansehen."
      ],
      "correct": 2,
      "explanation": "Wartung muss zu angemessenem Halt und geeigneter Bedienbarkeit führen.",
      "merksatz": "Halt nach Austausch funktionell prüfen.",
      "case": 1,
      "part": 3,
      "prompt": "🔍 Qualität sichern\n\nEine getragene Kombinationsprothese verliert zunehmend Halt. Der Austausch eines Retentionseinsatzes ist für das dokumentierte Geschiebesystem vorgesehen. Angaben zum Zustand der Patrize fehlen.\n\n📋 Fehlerprotokoll\n\n• Befund: Abnehmende Retention\n\n• System: Identifiziert\n\n• Möglicher Defekt: Verschleiß am Einsatz oder Gegenstück\n\n• Klinik: Abklärung erbeten"
    },
    {
      "question": "Was wird statisch und funktionell geprüft?",
      "options": [
        "Nur die Friktion zwischen allen Doppelkronen.",
        "Nur die Farbe der Gingivaanteile.",
        "Ausschließlich der Sitz eines herausgenommenen Ersatzzahns.",
        "Auflage der Basis, Lagerungsart, Drehpunkte, Kontaktlage und mögliche Überlastung von Verankerungen."
      ],
      "correct": 3,
      "explanation": "Ein ausreichender Halt gegen Abheben sichert noch keine ausreichende Abstützung unter Last.",
      "merksatz": "Halt und Abstützung getrennt untersuchen.",
      "case": 2,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nEine Kombinationsprothese hält im Ruhezustand, bewegt sich jedoch bei einer Belastung im Freiendbereich. Die Praxis berichtet über eine veränderte Sattellagerung.\n\n📋 Fehlerprotokoll\n\n• Befund: Kippbewegung\n\n• Region: Freiendsattel\n\n• Haltefunktion: Im Ruhezustand erhalten\n\n• Verdacht: Abstützung oder Lagerveränderung"
    },
    {
      "question": "Welche Korrekturentscheidung ist angemessen?",
      "options": [
        "Die Pfeilerinnenflächen zur Kippbeseitigung beliebig nachfräsen.",
        "Die Haltekraft ohne Lagerprüfung maximieren.",
        "Den Sattel vollständig entfernen, ohne Ersatz zu planen.",
        "Aktuellen klinischen Befund und geeignete Unterfütterung, Gerüstkorrektur oder Neuplanung abstimmen."
      ],
      "correct": 3,
      "explanation": "Eine Korrektur muss die tatsächliche Lastverteilung wieder auf ein geeignetes Konzept abstimmen.",
      "merksatz": "Abstützungsfehler an der Lagerung beheben.",
      "case": 2,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nEine Kombinationsprothese hält im Ruhezustand, bewegt sich jedoch bei einer Belastung im Freiendbereich. Die Praxis berichtet über eine veränderte Sattellagerung.\n\n📋 Fehlerprotokoll\n\n• Befund: Kippbewegung\n\n• Region: Freiendsattel\n\n• Haltefunktion: Im Ruhezustand erhalten\n\n• Verdacht: Abstützung oder Lagerveränderung"
    },
    {
      "question": "Welche Vorbeugung ist bei ähnlichen Fällen wichtig?",
      "options": [
        "Nur die Zähne in einer anderen Farbe aufstellen.",
        "Den Freiendsattel immer kürzer machen.",
        "Lagerungsprinzip und Sattelform früh dokumentieren und klinische Kontroll- beziehungsweise Wartungsbedarfe abstimmen.",
        "Jede nachgiebige Lagerung grundsätzlich als Herstellungsfehler werten."
      ],
      "correct": 2,
      "explanation": "Gewebeveränderungen und geplante Beweglichkeit müssen differenziert betrachtet werden.",
      "merksatz": "Sattellager und Statik über die Nutzungszeit beachten.",
      "case": 2,
      "part": 3,
      "prompt": "🔍 Qualität sichern\n\nEine Kombinationsprothese hält im Ruhezustand, bewegt sich jedoch bei einer Belastung im Freiendbereich. Die Praxis berichtet über eine veränderte Sattellagerung.\n\n📋 Fehlerprotokoll\n\n• Befund: Kippbewegung\n\n• Region: Freiendsattel\n\n• Haltefunktion: Im Ruhezustand erhalten\n\n• Verdacht: Abstützung oder Lagerveränderung"
    },
    {
      "question": "Welche Ursachen sind zu untersuchen?",
      "options": [
        "Eine garantiert rein äußere Polierspur annehmen.",
        "Ausschließlich ein unpassender Zahnfarbton.",
        "Werkstoffkombination, Fügequalität, Fügegeometrie, lokale Belastung und eventuelle Restspannungen.",
        "Nur die Modellfarbe."
      ],
      "correct": 2,
      "explanation": "Ein Riss kann Folge von Prozessfehlern oder mechanischer Beanspruchung sein.",
      "merksatz": "Fügebruch multifaktoriell analysieren.",
      "case": 3,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nNach einer Reklamation zeigt eine metallische Kombinationsprothese einen Riss an der Verbindung zwischen Sekundärteil und Gerüst. Die Fügeprozessdaten sind nur teilweise dokumentiert.\n\n📋 Fehlerprotokoll\n\n• Befund: Riss an tragender Fügezone\n\n• Material: Metallische Komponenten\n\n• Prozess: Teilweise undokumentiert\n\n• Status: Reparaturfähigkeit ungeklärt"
    },
    {
      "question": "Wie ist über eine Reparatur zu entscheiden?",
      "options": [
        "Die gesamte Prothese ungeprüft als sicher freigeben.",
        "Schadensausmaß und Werkstoffe beurteilen, geeignetes freigegebenes Fügeverfahren oder Neufertigung abstimmen.",
        "Ohne Ursachenprüfung erneut mit beliebigem Material fügen.",
        "Den Riss lediglich mit Kunststoff verdecken."
      ],
      "correct": 1,
      "explanation": "Die tragende Verbindung muss nach der Instandsetzung verlässlich funktionieren.",
      "merksatz": "Reparaturfähigkeit vor Fügen klären.",
      "case": 3,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nNach einer Reklamation zeigt eine metallische Kombinationsprothese einen Riss an der Verbindung zwischen Sekundärteil und Gerüst. Die Fügeprozessdaten sind nur teilweise dokumentiert.\n\n📋 Fehlerprotokoll\n\n• Befund: Riss an tragender Fügezone\n\n• Material: Metallische Komponenten\n\n• Prozess: Teilweise undokumentiert\n\n• Status: Reparaturfähigkeit ungeklärt"
    },
    {
      "question": "Welche Kontrolle gehört zum Abschluss einer zulässigen Fügekorrektur?",
      "options": [
        "Fügezone, Gesamtsitz, Geometrie und Funktion kontrollieren und Prozess dokumentieren.",
        "Nur die Farbe des Fertigungsprotokolls prüfen.",
        "Die Fügezone nach Politur nicht mehr beurteilen.",
        "Ausschließlich die ursprüngliche Einzelpassung heranziehen."
      ],
      "correct": 0,
      "explanation": "Korrekturen können neue Passungsveränderungen oder Defekte verursachen.",
      "merksatz": "Fügeintegrität und Gesamtsitz prüfen.",
      "case": 3,
      "part": 3,
      "prompt": "🔍 Qualität sichern\n\nNach einer Reklamation zeigt eine metallische Kombinationsprothese einen Riss an der Verbindung zwischen Sekundärteil und Gerüst. Die Fügeprozessdaten sind nur teilweise dokumentiert.\n\n📋 Fehlerprotokoll\n\n• Befund: Riss an tragender Fügezone\n\n• Material: Metallische Komponenten\n\n• Prozess: Teilweise undokumentiert\n\n• Status: Reparaturfähigkeit ungeklärt"
    },
    {
      "question": "Welche Prüfung ist als erste Hypothese sinnvoll?",
      "options": [
        "Nur die Länge der Ersatzzähne messen.",
        "Partielle Blockaden durch Kunststoffreste, Passung der Komponenten und die Einschubrichtung prüfen.",
        "Die Haltekraft durch zusätzliche Klebung erhöhen.",
        "Dem Steg grundsätzlich die falsche Legierung zuschreiben."
      ],
      "correct": 1,
      "explanation": "Sichtbare Rückstände können den vorgesehenen Sitz behindern, weitere Ursachen sind zu prüfen.",
      "merksatz": "Blockaden lokalisieren.",
      "case": 4,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nBei einer neu gefertigten Stegprothese ist die Einsetzung am vorgesehenen Profil unvollständig. Im Bereich der Aufnahme finden sich Kunststoffreste, das Stegprofil ist noch nicht abschließend geprüft.\n\n📋 Fehlerprotokoll\n\n• Befund: Unvollständiger Sitz\n\n• Reiter: Freigegebenes System\n\n• Sichtbefund: Kunststoffreste\n\n• Status: Vor Auslieferung"
    },
    {
      "question": "Wie wird eine geeignete Nacharbeit festgelegt?",
      "options": [
        "Alle Profilflächen des Stegs beliebig aufrauen.",
        "Die gesamte Reiterinnenfläche unabhängig von der Geometrie ausschleifen.",
        "Nur störende Rückstände materialgerecht entfernen, die Passungsflächen und vorgesehene Retention schützen und erneut prüfen.",
        "Eine stärkere Einsetzkraft als einzige Lösung wählen."
      ],
      "correct": 2,
      "explanation": "Gezielte Korrektur soll den vorgesehenen Funktionszustand erhalten.",
      "merksatz": "Störstelle beseitigen, Passungsfläche erhalten.",
      "case": 4,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nBei einer neu gefertigten Stegprothese ist die Einsetzung am vorgesehenen Profil unvollständig. Im Bereich der Aufnahme finden sich Kunststoffreste, das Stegprofil ist noch nicht abschließend geprüft.\n\n📋 Fehlerprotokoll\n\n• Befund: Unvollständiger Sitz\n\n• Reiter: Freigegebenes System\n\n• Sichtbefund: Kunststoffreste\n\n• Status: Vor Auslieferung"
    },
    {
      "question": "Welche Fertigungsmaßnahme hilft künftig?",
      "options": [
        "Kunststoff gezielt in alle Retentionsöffnungen einlaufen lassen.",
        "Funktionsteile beim Kunststoffverarbeiten entsprechend Systemvorgabe schützen und abschließend auf Rückstände kontrollieren.",
        "Die Stegkontrolle auf die Zahnfarbe beschränken.",
        "Die Funktionsprüfung grundsätzlich vor dem Kunststoffprozess beenden."
      ],
      "correct": 1,
      "explanation": "Schutz und Endkontrolle der Passungsflächen reduzieren Verarbeitungsfehler.",
      "merksatz": "Funktionsflächen bei Verarbeitung schützen.",
      "case": 4,
      "part": 3,
      "prompt": "🔍 Qualität sichern\n\nBei einer neu gefertigten Stegprothese ist die Einsetzung am vorgesehenen Profil unvollständig. Im Bereich der Aufnahme finden sich Kunststoffreste, das Stegprofil ist noch nicht abschließend geprüft.\n\n📋 Fehlerprotokoll\n\n• Befund: Unvollständiger Sitz\n\n• Reiter: Freigegebenes System\n\n• Sichtbefund: Kunststoffreste\n\n• Status: Vor Auslieferung"
    }
  ],
  "intro": "LF 11 – Kombinationsprothesen herstellen\n\nVom Fehler zur fachgerechten Lösung.\n\nAnalysiere realistische Fehlersituationen aus dem Dentallabor. Erkenne Qualitätsmängel, beurteile mögliche Fehlerursachen und entscheide, welche Maßnahmen zur Korrektur und Fehlervermeidung geeignet sind.\n\n5\n\nFehlerfälle\n\n15\n\nTeilaufgaben\n\n15\n\nErreichbare Punkte\n\n📋 So ist dein Training aufgebaut\n\n01 – Fehler erkennen und analysieren\n\nBeurteile den Qualitätsmangel und seine wahrscheinliche Ursache.\n\n02 – Korrektur beurteilen\n\nEntscheide über eine geeignete Maßnahme zur Korrektur.\n\n03 – Qualität sichern\n\nWähle eine geeignete Kontroll- oder Vorbeugemaßnahme.\n\n💡 Hinweise zur Bearbeitung\n\n✓ Lies jede Fehlersituation aufmerksam durch.\n\n✓ Berücksichtige die angegebenen Werkstoffe und Fertigungsverfahren.\n\n✓ Unterscheide zwischen Fehlerbild, Fehlerursache und Korrekturmaßnahme.\n\n✓ Beachte die werkstoffbezogenen und fertigungstechnischen Anforderungen.\n\n✓ Wähle jeweils die fachlich zutreffendste Antwort aus.\n\nNach Abschluss deines Trainings erhältst du die richtigen Lösungen mit ausführlichen fachlichen Erklärungen und einprägsamen Merksätzen.\n\nErkennen. Analysieren. Verbessern.\n\nDein Wissen. Dein Handwerk. Deine Kompetenz."
};
