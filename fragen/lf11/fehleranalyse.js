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
        "Fehler der Sattelkontur bei unveränderter Kronenpassung",
        "Ungleichmäßige Retention des unveränderten Primärteils",
        "Zu geringe Gipsfestigkeit trotz unveränderter Modellpassung",
        "Lageänderung der Sekundärteile beim Fixieren oder Fügen"
      ],
      "correct": 3,
      "explanation": "Die zeitliche Veränderung nach dem Fügen begründet die Prüfung der Gesamtgeometrie.",
      "merksatz": "Vor- und Nachzustand vergleichen.",
      "case": 0,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nEine neu gefertigte Teleskopprothese lässt sich auf dem verifizierten Modell nur schwer eingliedern. Die einzelnen Primär- und Sekundärkronen waren vor dem Gerüstfügen unauffällig.\n\n📋 Fehlerprotokoll\n\n• Befund: Hoher Eingliederungswiderstand nach Fügen\n\n• Einzelpassung: Vorher unauffällig\n\n• Verdacht: Lagefehler oder Verzug\n\n• Status: Nicht freigegeben"
    },
    {
      "question": "Wie ist bei bestätigtem Lagefehler vorzugehen?",
      "options": [
        "Gesamtkonstruktion mit erhöhtem Druck auf das Modell setzen",
        "Fügeverbindung systemgerecht korrigieren oder neu fertigen",
        "Arbeitsmodell auf die veränderte Prothese passend fräsen",
        "Primärteile bis zum lockeren Sitz ausdünnen und neu polieren"
      ],
      "correct": 1,
      "explanation": "Ein fehlerhafter Verbund darf nicht durch unkontrollierten Passungsverlust ausgeglichen werden.",
      "merksatz": "Lagefehler an der Ursache korrigieren.",
      "case": 0,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nEine neu gefertigte Teleskopprothese lässt sich auf dem verifizierten Modell nur schwer eingliedern. Die einzelnen Primär- und Sekundärkronen waren vor dem Gerüstfügen unauffällig.\n\n📋 Fehlerprotokoll\n\n• Befund: Hoher Eingliederungswiderstand nach Fügen\n\n• Einzelpassung: Vorher unauffällig\n\n• Verdacht: Lagefehler oder Verzug\n\n• Status: Nicht freigegeben"
    },
    {
      "question": "Welche Vorbeugung ist bei Folgeaufträgen geeignet?",
      "options": [
        "Lage sichern, Fügeprozess überwachen und Gesamtsitz prüfen",
        "Fixierung vor Fügen lösen und damit Spannungen ausgleichen",
        "Einzelpassung vor Fügen prüfen und Gesamtsitz voraussetzen",
        "Primärflächen nach Fügen auf einen größeren Spalt fräsen"
      ],
      "correct": 0,
      "explanation": "Eine durchgängige Passungsprüfung erkennt Veränderungen durch das Fügen.",
      "merksatz": "Fügegeometrie absichern.",
      "case": 0,
      "part": 3,
      "prompt": "🔍 Qualität sichern\n\nEine neu gefertigte Teleskopprothese lässt sich auf dem verifizierten Modell nur schwer eingliedern. Die einzelnen Primär- und Sekundärkronen waren vor dem Gerüstfügen unauffällig.\n\n📋 Fehlerprotokoll\n\n• Befund: Hoher Eingliederungswiderstand nach Fügen\n\n• Einzelpassung: Vorher unauffällig\n\n• Verdacht: Lagefehler oder Verzug\n\n• Status: Nicht freigegeben"
    },
    {
      "question": "Welche Prüfungen stehen am Anfang?",
      "options": [
        "Einsatzfarbe vergleichen und die Funktion der Pfeiler voraussetzen",
        "Einsatz, Patrize, Sitz, Verschleiß und Belastung prüfen",
        "Basis und Okklusion prüfen, Retentionseinsatz ungeprüft lassen",
        "Haltegrad erhöhen und den bisherigen Patrizenzustand übernehmen"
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
        "Freigegebenen Einsatz wählen, Gegenfläche und Funktion prüfen",
        "Gleichfarbigen Einsatz eines anderen Systems einsetzen",
        "Patrize aufrauen, um die ursprüngliche Haltekraft wiederherzustellen",
        "Haltefläche mit einer zusätzlichen Wachsschicht aufbauen"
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
        "Einzelhalt prüfen und die Entnahme der Gesamtprothese auslassen",
        "Verpackungsdaten prüfen und bisherigen Gesamtsitz voraussetzen",
        "Sitz, Soll-Halt, Entnahmeweg und Rückmeldung prüfen",
        "Größtmögliche Abzugskraft bei unverändertem Entnahmeweg prüfen"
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
        "Einzelkronensitz, Modellpassung, Werkstoff und Politur",
        "Kunststoffdicke, Zahnfarbe, Modellhöhe und Fügeposition",
        "Friktion, Konusneigung, Sattelfarbe und Oberflächenglanz",
        "Basisauflage, Lagerung, Drehpunkte, Kontakte und Überlastung"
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
        "Haltekraft der Verankerungen bei unveränderter Basis maximieren",
        "Freiendsattel entfernen und bisherige Abstützung beibehalten",
        "Befundgerecht Unterfütterung, Gerüstkorrektur oder Neuplanung abstimmen",
        "Pfeilerinnenflächen zur Kippbeseitigung ohne Lagerbefund erweitern"
      ],
      "correct": 2,
      "explanation": "Eine Korrektur muss die tatsächliche Lastverteilung wieder auf ein geeignetes Konzept abstimmen.",
      "merksatz": "Abstützungsfehler an der Lagerung beheben.",
      "case": 2,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nEine Kombinationsprothese hält im Ruhezustand, bewegt sich jedoch bei einer Belastung im Freiendbereich. Die Praxis berichtet über eine veränderte Sattellagerung.\n\n📋 Fehlerprotokoll\n\n• Befund: Kippbewegung\n\n• Region: Freiendsattel\n\n• Haltefunktion: Im Ruhezustand erhalten\n\n• Verdacht: Abstützung oder Lagerveränderung"
    },
    {
      "question": "Welche Vorbeugung ist bei ähnlichen Fällen wichtig?",
      "options": [
        "Sattel grundsätzlich kürzer gestalten und Retention erhöhen",
        "Ersatzzahnform ändern und Lagerungsprinzip unverändert übernehmen",
        "Lagerungsprinzip, Sattelform und Kontrollbedarf abstimmen",
        "Bewegliche Lagerungen durch möglichst starre Verbindungen ersetzen"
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
        "Oberflächenglanz, Verblendfarbe, Modellhärte und Polierdauer",
        "Modellfarbe, Zahnform, Sattelbreite und Kunststoffcharge",
        "Materialfarbe, Fräsdrehzahl, Sockelhöhe und Verpackung",
        "Werkstoffpaarung, Fügequalität, Geometrie, Belastung und Restspannung"
      ],
      "correct": 3,
      "explanation": "Ein Riss kann Folge von Prozessfehlern oder mechanischer Beanspruchung sein.",
      "merksatz": "Fügebruch multifaktoriell analysieren.",
      "case": 3,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nNach einer Reklamation zeigt eine metallische Kombinationsprothese einen Riss an der Verbindung zwischen Sekundärteil und Gerüst. Die Fügeprozessdaten sind nur teilweise dokumentiert.\n\n📋 Fehlerprotokoll\n\n• Befund: Riss an tragender Fügezone\n\n• Material: Metallische Komponenten\n\n• Prozess: Teilweise undokumentiert\n\n• Status: Reparaturfähigkeit ungeklärt"
    },
    {
      "question": "Wie ist über eine Reparatur zu entscheiden?",
      "options": [
        "Schaden, Werkstoffe, zulässige Fügetechnik oder Neufertigung abklären",
        "Gesamtkonstruktion nach einer reinen Sichtkontrolle wieder freigeben",
        "Riss mit Kunststoff überdecken und bisherige Tragfähigkeit voraussetzen",
        "Fügezone mit beliebigem Zusatzwerkstoff erneut verarbeiten"
      ],
      "correct": 0,
      "explanation": "Die tragende Verbindung muss nach der Instandsetzung verlässlich funktionieren.",
      "merksatz": "Reparaturfähigkeit vor Fügen klären.",
      "case": 3,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nNach einer Reklamation zeigt eine metallische Kombinationsprothese einen Riss an der Verbindung zwischen Sekundärteil und Gerüst. Die Fügeprozessdaten sind nur teilweise dokumentiert.\n\n📋 Fehlerprotokoll\n\n• Befund: Riss an tragender Fügezone\n\n• Material: Metallische Komponenten\n\n• Prozess: Teilweise undokumentiert\n\n• Status: Reparaturfähigkeit ungeklärt"
    },
    {
      "question": "Welche Kontrolle gehört zum Abschluss einer zulässigen Fügekorrektur?",
      "options": [
        "Vorherige Passungswerte archivieren und auf Funktionsprüfung verzichten",
        "Fügezone, Gesamtsitz, Geometrie und Funktion dokumentiert prüfen",
        "Fügestelle optisch prüfen und die restliche Geometrie voraussetzen",
        "Fügeverbindung polieren und frühere Einzelpassung übernehmen"
      ],
      "correct": 1,
      "explanation": "Korrekturen können neue Passungsveränderungen oder Defekte verursachen.",
      "merksatz": "Fügeintegrität und Gesamtsitz prüfen.",
      "case": 3,
      "part": 3,
      "prompt": "🔍 Qualität sichern\n\nNach einer Reklamation zeigt eine metallische Kombinationsprothese einen Riss an der Verbindung zwischen Sekundärteil und Gerüst. Die Fügeprozessdaten sind nur teilweise dokumentiert.\n\n📋 Fehlerprotokoll\n\n• Befund: Riss an tragender Fügezone\n\n• Material: Metallische Komponenten\n\n• Prozess: Teilweise undokumentiert\n\n• Status: Reparaturfähigkeit ungeklärt"
    },
    {
      "question": "Welche Prüfung ist als erste Hypothese sinnvoll?",
      "options": [
        "Haltekraft durch zusätzlichen Klebstoff am Steg steigern",
        "Legierung des Stegs unabhängig vom tatsächlichen Befund austauschen",
        "Kunststoffreste, Komponentenpassung und Einschubrichtung prüfen",
        "Ersatzzahnlänge messen und bisherigen Sitz der Reiter voraussetzen"
      ],
      "correct": 2,
      "explanation": "Sichtbare Rückstände können den vorgesehenen Sitz behindern, weitere Ursachen sind zu prüfen.",
      "merksatz": "Blockaden lokalisieren.",
      "case": 4,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nBei einer neu gefertigten Stegprothese ist die Einsetzung am vorgesehenen Profil unvollständig. Im Bereich der Aufnahme finden sich Kunststoffreste, das Stegprofil ist noch nicht abschließend geprüft.\n\n📋 Fehlerprotokoll\n\n• Befund: Unvollständiger Sitz\n\n• Reiter: Freigegebenes System\n\n• Sichtbefund: Kunststoffreste\n\n• Status: Vor Auslieferung"
    },
    {
      "question": "Wie wird eine geeignete Nacharbeit festgelegt?",
      "options": [
        "Rückstände gezielt entfernen, Passungsflächen erhalten und prüfen",
        "Reiterinnenfläche zur Erhöhung des Spielraums ausschleifen",
        "Alle Profilflächen für leichteres Einsetzen gleichmäßig aufrauen",
        "Prothese mit höherer Einsetzkraft auf das Arbeitsmodell drücken"
      ],
      "correct": 0,
      "explanation": "Gezielte Korrektur soll den vorgesehenen Funktionszustand erhalten.",
      "merksatz": "Störstelle beseitigen, Passungsfläche erhalten.",
      "case": 4,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nBei einer neu gefertigten Stegprothese ist die Einsetzung am vorgesehenen Profil unvollständig. Im Bereich der Aufnahme finden sich Kunststoffreste, das Stegprofil ist noch nicht abschließend geprüft.\n\n📋 Fehlerprotokoll\n\n• Befund: Unvollständiger Sitz\n\n• Reiter: Freigegebenes System\n\n• Sichtbefund: Kunststoffreste\n\n• Status: Vor Auslieferung"
    },
    {
      "question": "Welche Fertigungsmaßnahme hilft künftig?",
      "options": [
        "Kunststoff zur besseren Fixierung in die Retentionsöffnungen führen",
        "Funktionsteile nach Systemvorgabe schützen und auf Rückstände prüfen",
        "Nach dem Kunststoffprozess die Stegpassung ungeprüft übernehmen",
        "Funktionsteile vor Kunststofffertigung prüfen und danach nur polieren"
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
