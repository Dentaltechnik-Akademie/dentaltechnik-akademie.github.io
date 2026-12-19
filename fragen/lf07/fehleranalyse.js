window.TRAININGS = window.TRAININGS || {};
window.TRAININGS["lf7-fehleranalyse"] = {
  "title": "LF 7 – Fehleranalyse",
  "analysisCases": [
    {
      "title": "Fehlerfall 1 – Prothese löst sich beim Sprechen",
      "situation": "Eine neue Oberkiefer-Totalprothese wird bei Bewegungen der Oberlippe instabil. Am Modell zeigt sich im Bereich des Lippenbändchens ein auffälliger Randüberstand. Die Praxis bittet um Ursachenklärung.",
      "details": [
        [
          "Befund",
          "Lockerung bei Lippenbewegung"
        ],
        [
          "Beobachtung",
          "Rand im Bändchenbereich auffällig"
        ],
        [
          "Auftrag",
          "Funktionelle Randprüfung"
        ],
        [
          "Arbeitsunterlage",
          "Funktionsmodell vorhanden"
        ]
      ],
      "task": "01   Fehler analysieren\n\n02   Maßnahme beurteilen\n\n03   Qualität sichern\n\nErkennen. Analysieren. Verbessern.",
      "motto": "Erkennen. Analysieren. Verbessern."
    },
    {
      "title": "Fehlerfall 2 – Unruhige Seitenzahnkontakte",
      "situation": "Bei der Remontage fertiggestellter Totalprothesen zeigen sich wenige dominante Frühkontakte. Die freigegebene Wachsaufstellung war gleichmäßig abgestimmt. Die klinische Relation steht als gesicherte Referenz zur Verfügung.",
      "details": [
        [
          "Befund",
          "Einseitig dominierende Kontakte"
        ],
        [
          "Referenz",
          "Dokumentierte Wachsaufstellung"
        ],
        [
          "Relation",
          "Gesichert"
        ],
        [
          "Konzept",
          "Vereinbarte balancierte Aufstellung"
        ]
      ],
      "task": "01   Fehler analysieren\n\n02   Maßnahme beurteilen\n\n03   Qualität sichern\n\nErkennen. Analysieren. Verbessern.",
      "motto": "Erkennen. Analysieren. Verbessern."
    },
    {
      "title": "Fehlerfall 3 – Porosität in der Basis",
      "situation": "An einer fertiggestellten konventionellen PMMA-Basis sind mehrere Poren sichtbar, teilweise in mechanisch beanspruchten Bereichen. Die Dokumentation zeigt eine Abweichung vom vorgesehenen Verarbeitungsablauf.",
      "details": [
        [
          "Werkstoff",
          "PMMA"
        ],
        [
          "Befund",
          "Sichtbare Porosität"
        ],
        [
          "Lage",
          "Auch beanspruchter Abschnitt"
        ],
        [
          "Prozess",
          "Abweichung dokumentiert"
        ]
      ],
      "task": "01   Fehler analysieren\n\n02   Maßnahme beurteilen\n\n03   Qualität sichern\n\nErkennen. Analysieren. Verbessern.",
      "motto": "Erkennen. Analysieren. Verbessern."
    },
    {
      "title": "Fehlerfall 4 – Digitaler Versatz der Front",
      "situation": "Beim Vergleich des digitalen Entwurfs mit der freigegebenen Anprobe fällt eine verschobene Frontmittellinie auf. Die Kieferscans wirken korrekt, die Gesichtsreferenz wurde jedoch neu registriert.",
      "details": [
        [
          "Daten",
          "Kieferscans und Gesichtsscan"
        ],
        [
          "Befund",
          "Ästhetischer Mittellinienversatz"
        ],
        [
          "Änderung",
          "Neue Registrierung"
        ],
        [
          "Status",
          "Noch nicht gefertigt"
        ]
      ],
      "task": "01   Fehler analysieren\n\n02   Maßnahme beurteilen\n\n03   Qualität sichern\n\nErkennen. Analysieren. Verbessern.",
      "motto": "Erkennen. Analysieren. Verbessern."
    },
    {
      "title": "Fehlerfall 5 – Wiederholter Basisbruch",
      "situation": "Eine ältere Unterkiefer-Totalprothese hat nach einer früheren Reparatur erneut einen Bruch im Frontbereich. Die Praxis stellt außerdem veränderte Lagerverhältnisse fest. Die Ursache soll vor einer weiteren Instandsetzung geklärt werden.",
      "details": [
        [
          "Schaden",
          "Wiederholter Frontbasisbruch"
        ],
        [
          "Historie",
          "Bereits repariert"
        ],
        [
          "Passung",
          "Klinisch erneut zu beurteilen"
        ],
        [
          "Ziel",
          "Dauerhaft geeignete Versorgung"
        ]
      ],
      "task": "01   Fehler analysieren\n\n02   Maßnahme beurteilen\n\n03   Qualität sichern\n\nErkennen. Analysieren. Verbessern.",
      "motto": "Erkennen. Analysieren. Verbessern."
    }
  ],
  "questions": [
    {
      "question": "Welche Fehlerursache passt besonders zu diesem Befund?",
      "options": [
        "Eine zu kurze Polymerisationszeit als einzige Erklärung.",
        "Mögliche funktionelle Kollision des labialen Randes mit dem beweglichen Lippenbändchen.",
        "Eine zwingend falsche Zahnfarbe.",
        "Ein zu großes Metallgussgerüst."
      ],
      "correct": 1,
      "explanation": "Der bewegungsabhängige Haltverlust und der Randbefund sprechen für eine mögliche funktionelle Interferenz.",
      "merksatz": "Bewegungsabhängigen Fehler gezielt lokalisieren.",
      "case": 0,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nEine neue Oberkiefer-Totalprothese wird bei Bewegungen der Oberlippe instabil. Am Modell zeigt sich im Bereich des Lippenbändchens ein auffälliger Randüberstand. Die Praxis bittet um Ursachenklärung.\n\n📋 Fehlerprotokoll\n\n• Befund: Lockerung bei Lippenbewegung\n\n• Beobachtung: Rand im Bändchenbereich auffällig\n\n• Auftrag: Funktionelle Randprüfung\n\n• Arbeitsunterlage: Funktionsmodell vorhanden"
    },
    {
      "question": "Was ist die geeignete Maßnahme nach Bestätigung durch die Praxis?",
      "options": [
        "Die Innenseite pauschal flächig abschleifen.",
        "Sämtliche Frontzähne ausbauen.",
        "Nur den bestätigten Störbereich funktionell angepasst bearbeiten und den Abschluss erneut kontrollieren.",
        "Den gesamten Rand unabhängig vom Befund stark verkürzen."
      ],
      "correct": 2,
      "explanation": "Die gezielte Korrektur soll Funktionsfreiheit erhalten, ohne den Randschluss unnötig zu verlieren.",
      "merksatz": "So viel wie nötig, so wenig wie möglich ändern.",
      "case": 0,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nEine neue Oberkiefer-Totalprothese wird bei Bewegungen der Oberlippe instabil. Am Modell zeigt sich im Bereich des Lippenbändchens ein auffälliger Randüberstand. Die Praxis bittet um Ursachenklärung.\n\n📋 Fehlerprotokoll\n\n• Befund: Lockerung bei Lippenbewegung\n\n• Beobachtung: Rand im Bändchenbereich auffällig\n\n• Auftrag: Funktionelle Randprüfung\n\n• Arbeitsunterlage: Funktionsmodell vorhanden"
    },
    {
      "question": "Welche Kontrolle ist anschließend besonders wichtig?",
      "options": [
        "Randkontur, Oberfläche und klinische Stabilität bei der auslösenden Lippenbewegung.",
        "Nur der Abfallbehälter des Arbeitsplatzes.",
        "Nur die Zahnfarbe im Laborlicht.",
        "Ausschließlich das Gewicht der Bissschablone."
      ],
      "correct": 0,
      "explanation": "Die Kontrollsituation muss die ursprünglich beanstandete Bewegung einbeziehen.",
      "merksatz": "Korrektur am konkreten Fehler überprüfen.",
      "case": 0,
      "part": 3,
      "prompt": "🔍 Qualität sichern\n\nEine neue Oberkiefer-Totalprothese wird bei Bewegungen der Oberlippe instabil. Am Modell zeigt sich im Bereich des Lippenbändchens ein auffälliger Randüberstand. Die Praxis bittet um Ursachenklärung.\n\n📋 Fehlerprotokoll\n\n• Befund: Lockerung bei Lippenbewegung\n\n• Beobachtung: Rand im Bändchenbereich auffällig\n\n• Auftrag: Funktionelle Randprüfung\n\n• Arbeitsunterlage: Funktionsmodell vorhanden"
    },
    {
      "question": "Welche Vermutung ergibt sich aus dem Vergleich mit der Ausgangsaufstellung?",
      "options": [
        "Die Kontaktverteilung entspricht definitionsgemäß immer der Anprobe.",
        "Fertigungsbedingte Veränderungen der Zahnposition oder Basis können die Kontaktlage verändert haben.",
        "Die Frontzahnform ist sicher die alleinige Ursache.",
        "Der Gips muss zwangsläufig eine andere Farbe besitzen."
      ],
      "correct": 1,
      "explanation": "Materialverarbeitung und Fertigung können die freigegebene Geometrie beeinflussen.",
      "merksatz": "Referenzvergleich hilft, Fertigungsfehler zu erkennen.",
      "case": 1,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nBei der Remontage fertiggestellter Totalprothesen zeigen sich wenige dominante Frühkontakte. Die freigegebene Wachsaufstellung war gleichmäßig abgestimmt. Die klinische Relation steht als gesicherte Referenz zur Verfügung.\n\n📋 Fehlerprotokoll\n\n• Befund: Einseitig dominierende Kontakte\n\n• Referenz: Dokumentierte Wachsaufstellung\n\n• Relation: Gesichert\n\n• Konzept: Vereinbarte balancierte Aufstellung"
    },
    {
      "question": "Welche Korrekturstrategie ist bei bestätigten kleinen Kontaktabweichungen sinnvoll?",
      "options": [
        "Gezielte selektive Kontaktkorrektur im abgestimmten Konzept unter Erhalt erforderlicher Kontaktflächen und Relation.",
        "Unkontrolliertes Einebnen aller Höcker.",
        "Vollständiges Entfernen aller dynamischen Kontakte.",
        "Pauschale Verringerung der Kieferhöhe ohne Klärung."
      ],
      "correct": 0,
      "explanation": "Gezieltes Einschleifen korrigiert begrenzte Abweichungen; größere Fehler erfordern eine weitergehende Lösung.",
      "merksatz": "Selektiv korrigieren, Konzept bewahren.",
      "case": 1,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nBei der Remontage fertiggestellter Totalprothesen zeigen sich wenige dominante Frühkontakte. Die freigegebene Wachsaufstellung war gleichmäßig abgestimmt. Die klinische Relation steht als gesicherte Referenz zur Verfügung.\n\n📋 Fehlerprotokoll\n\n• Befund: Einseitig dominierende Kontakte\n\n• Referenz: Dokumentierte Wachsaufstellung\n\n• Relation: Gesichert\n\n• Konzept: Vereinbarte balancierte Aufstellung"
    },
    {
      "question": "Was ist nach der Korrektur zu prüfen?",
      "options": [
        "Die Masse der unbenutzten Kunststoffreste.",
        "Die Farbe der Artikulationsfolie als alleinigen Befund.",
        "Schlusskontakte, vorgesehene Bewegungskontakte, erhaltene Form und freie Funktion nach den Auftragsvorgaben.",
        "Nur der Glanz des Modellbodens."
      ],
      "correct": 2,
      "explanation": "Die Kontrolle muss statische und dynamische Funktionsbedingungen erfassen.",
      "merksatz": "Schluss- und Bewegungskontakte kontrollieren.",
      "case": 1,
      "part": 3,
      "prompt": "🔍 Qualität sichern\n\nBei der Remontage fertiggestellter Totalprothesen zeigen sich wenige dominante Frühkontakte. Die freigegebene Wachsaufstellung war gleichmäßig abgestimmt. Die klinische Relation steht als gesicherte Referenz zur Verfügung.\n\n📋 Fehlerprotokoll\n\n• Befund: Einseitig dominierende Kontakte\n\n• Referenz: Dokumentierte Wachsaufstellung\n\n• Relation: Gesichert\n\n• Konzept: Vereinbarte balancierte Aufstellung"
    },
    {
      "question": "Was ist bei der Fehleranalyse zu berücksichtigen?",
      "options": [
        "Ausschließlich die Polierpaste wechseln.",
        "Mischung, Materialzustand, Temperaturführung und Verarbeitung entsprechend dem konkreten Kunststoffsystem überprüfen.",
        "Jede Porosität unabhängig von Tiefe und Lage als unbedenklich einstufen.",
        "Poren pauschal als Beweis einer zu niedrigen Zahnfarbe interpretieren."
      ],
      "correct": 1,
      "explanation": "Poren können prozessbedingt sein und mechanische oder hygienische Eigenschaften beeinträchtigen.",
      "merksatz": "Porosität hat mögliche Prozess- und Qualitätsfolgen.",
      "case": 2,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nAn einer fertiggestellten konventionellen PMMA-Basis sind mehrere Poren sichtbar, teilweise in mechanisch beanspruchten Bereichen. Die Dokumentation zeigt eine Abweichung vom vorgesehenen Verarbeitungsablauf.\n\n📋 Fehlerprotokoll\n\n• Werkstoff: PMMA\n\n• Befund: Sichtbare Porosität\n\n• Lage: Auch beanspruchter Abschnitt\n\n• Prozess: Abweichung dokumentiert"
    },
    {
      "question": "Welche Entscheidung ist vor der Abgabe erforderlich?",
      "options": [
        "Die Prozessabweichung aus der Auftragsakte entfernen.",
        "Alle Hohlräume ohne Materialprüfung mit Wachs verschließen.",
        "Die Oberfläche polieren und damit jeden inneren Defekt als behoben bewerten.",
        "Ausmaß und Bedeutung des Defekts bewerten und bei nicht sicher behebbaren Mängeln neu fertigen statt freizugeben."
      ],
      "correct": 3,
      "explanation": "Oberflächenpolitur beseitigt keine inneren Defekte; eine Freigabe verlangt Gebrauchstauglichkeit.",
      "merksatz": "Kritische Defekte nicht verdecken.",
      "case": 2,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nAn einer fertiggestellten konventionellen PMMA-Basis sind mehrere Poren sichtbar, teilweise in mechanisch beanspruchten Bereichen. Die Dokumentation zeigt eine Abweichung vom vorgesehenen Verarbeitungsablauf.\n\n📋 Fehlerprotokoll\n\n• Werkstoff: PMMA\n\n• Befund: Sichtbare Porosität\n\n• Lage: Auch beanspruchter Abschnitt\n\n• Prozess: Abweichung dokumentiert"
    },
    {
      "question": "Welche präventive Maßnahme ist sinnvoll?",
      "options": [
        "Materialchargen und Verarbeitungsparameter dokumentieren, Abweichung auswerten und den geeigneten Prozess künftig kontrollieren.",
        "Nur die Verpackungsfarbe vereinheitlichen.",
        "Beliebige Mischzeiten für jede Kunststoffart übernehmen.",
        "Verarbeitungsdaten künftig generell nicht erfassen."
      ],
      "correct": 0,
      "explanation": "Die dokumentierte Fehlerursache hilft, Wiederholungen gezielt zu vermeiden.",
      "merksatz": "Prozessabweichung analysieren und verhindern.",
      "case": 2,
      "part": 3,
      "prompt": "🔍 Qualität sichern\n\nAn einer fertiggestellten konventionellen PMMA-Basis sind mehrere Poren sichtbar, teilweise in mechanisch beanspruchten Bereichen. Die Dokumentation zeigt eine Abweichung vom vorgesehenen Verarbeitungsablauf.\n\n📋 Fehlerprotokoll\n\n• Werkstoff: PMMA\n\n• Befund: Sichtbare Porosität\n\n• Lage: Auch beanspruchter Abschnitt\n\n• Prozess: Abweichung dokumentiert"
    },
    {
      "question": "Welche Ursache sollte zunächst geprüft werden?",
      "options": [
        "Eine unzureichende Zahn-Basis-Verklebung im noch nicht gefertigten Werkstück.",
        "Eine fehlerhafte Ausrichtung oder Zuordnung der Gesichtsreferenz zum Kieferdatensatz.",
        "Eine zwangsläufig zu kurze Nachhärtung der noch nicht gefertigten Basis.",
        "Porosität nach der Politur."
      ],
      "correct": 1,
      "explanation": "Ein digitaler Versatz nach einer Registrierung kann an der Datenzuordnung liegen.",
      "merksatz": "Änderung der Daten zuerst nachvollziehen.",
      "case": 3,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nBeim Vergleich des digitalen Entwurfs mit der freigegebenen Anprobe fällt eine verschobene Frontmittellinie auf. Die Kieferscans wirken korrekt, die Gesichtsreferenz wurde jedoch neu registriert.\n\n📋 Fehlerprotokoll\n\n• Daten: Kieferscans und Gesichtsscan\n\n• Befund: Ästhetischer Mittellinienversatz\n\n• Änderung: Neue Registrierung\n\n• Status: Noch nicht gefertigt"
    },
    {
      "question": "Welcher nächste Schritt schützt die freigegebene Ästhetik?",
      "options": [
        "Den abweichenden Datensatz ungeprüft fräsen.",
        "Die Front bezugslos spiegeln.",
        "Die freigegebenen Anprobefotos löschen.",
        "Referenzpunkte und Versionen abgleichen, Zuordnung korrigieren und den aktualisierten Entwurf bestätigen lassen."
      ],
      "correct": 3,
      "explanation": "Korrigierte Daten müssen mit der abgestimmten ästhetischen Referenz übereinstimmen.",
      "merksatz": "Neue Version erneut freigeben lassen.",
      "case": 3,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nBeim Vergleich des digitalen Entwurfs mit der freigegebenen Anprobe fällt eine verschobene Frontmittellinie auf. Die Kieferscans wirken korrekt, die Gesichtsreferenz wurde jedoch neu registriert.\n\n📋 Fehlerprotokoll\n\n• Daten: Kieferscans und Gesichtsscan\n\n• Befund: Ästhetischer Mittellinienversatz\n\n• Änderung: Neue Registrierung\n\n• Status: Noch nicht gefertigt"
    },
    {
      "question": "Welcher Eintrag ist zur Qualitätssicherung sinnvoll?",
      "options": [
        "Nur der Dateiname ohne Versionsbezug.",
        "Keine Dokumentation, da der Fehler digital war.",
        "Nur die Anzahl der verwendeten Bildschirmfenster.",
        "Dokumentation von Registrierprüfung, korrigierter Version und bestätigtem Freigabestand."
      ],
      "correct": 3,
      "explanation": "Die Datenhistorie stellt die Nachvollziehbarkeit der Produktionsgrundlage sicher.",
      "merksatz": "Eine geprüfte digitale Version sichern.",
      "case": 3,
      "part": 3,
      "prompt": "🔍 Qualität sichern\n\nBeim Vergleich des digitalen Entwurfs mit der freigegebenen Anprobe fällt eine verschobene Frontmittellinie auf. Die Kieferscans wirken korrekt, die Gesichtsreferenz wurde jedoch neu registriert.\n\n📋 Fehlerprotokoll\n\n• Daten: Kieferscans und Gesichtsscan\n\n• Befund: Ästhetischer Mittellinienversatz\n\n• Änderung: Neue Registrierung\n\n• Status: Noch nicht gefertigt"
    },
    {
      "question": "Welche kombinierte Erklärung ist möglich?",
      "options": [
        "Verminderte Basisauflage und wiederkehrende Biegung in einem mechanisch ungünstigen Abschnitt.",
        "Ausschließlich ein unmoderner Zahnfarbton.",
        "Die grundsätzliche Unzerbrechlichkeit reparierter Basen.",
        "Eine zu hohe Lichtleistung beim Gesichtsscan als alleinige Ursache."
      ],
      "correct": 0,
      "explanation": "Veränderte Lagerverhältnisse und ungünstige Geometrie können die Biegebeanspruchung erhöhen.",
      "merksatz": "Wiederholungsbruch verlangt Ursachenanalyse.",
      "case": 4,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nEine ältere Unterkiefer-Totalprothese hat nach einer früheren Reparatur erneut einen Bruch im Frontbereich. Die Praxis stellt außerdem veränderte Lagerverhältnisse fest. Die Ursache soll vor einer weiteren Instandsetzung geklärt werden.\n\n📋 Fehlerprotokoll\n\n• Schaden: Wiederholter Frontbasisbruch\n\n• Historie: Bereits repariert\n\n• Passung: Klinisch erneut zu beurteilen\n\n• Ziel: Dauerhaft geeignete Versorgung"
    },
    {
      "question": "Wie entscheidest du zwischen erneuter Reparatur, Unterfütterung und Neuanfertigung?",
      "options": [
        "Immer erneut dieselbe Reparatur durchführen.",
        "Nur die billigste Maßnahme wählen.",
        "Auf Grundlage der klinischen Passung, Belastungssituation, übrigen Prothesenfunktion und Materialeignung mit der Praxis abstimmen.",
        "Unabhängig vom Befund grundsätzlich unterfüttern."
      ],
      "correct": 2,
      "explanation": "Die Instandsetzungsart muss dem Gesamtzustand der Versorgung entsprechen.",
      "merksatz": "Nicht jeder Bruch ist sinnvoll erneut reparierbar.",
      "case": 4,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nEine ältere Unterkiefer-Totalprothese hat nach einer früheren Reparatur erneut einen Bruch im Frontbereich. Die Praxis stellt außerdem veränderte Lagerverhältnisse fest. Die Ursache soll vor einer weiteren Instandsetzung geklärt werden.\n\n📋 Fehlerprotokoll\n\n• Schaden: Wiederholter Frontbasisbruch\n\n• Historie: Bereits repariert\n\n• Passung: Klinisch erneut zu beurteilen\n\n• Ziel: Dauerhaft geeignete Versorgung"
    },
    {
      "question": "Welcher Abschluss hilft, weitere Wiederholungsfehler zu vermeiden?",
      "options": [
        "Nur die fertige Arbeit wiegen.",
        "Die Ursache ungeklärt als Bedienfehler bezeichnen.",
        "Befunde, abgestimmte Maßnahme, Endkontrolle und klinisch zu prüfende Punkte dokumentieren.",
        "Die vorherige Reparaturhistorie verwerfen."
      ],
      "correct": 2,
      "explanation": "Die nachvollziehbare Ursachen- und Ergebnissicherung unterstützt Qualität und Kommunikation.",
      "merksatz": "Reparatur mit Befund und Kontrolle abschließen.",
      "case": 4,
      "part": 3,
      "prompt": "🔍 Qualität sichern\n\nEine ältere Unterkiefer-Totalprothese hat nach einer früheren Reparatur erneut einen Bruch im Frontbereich. Die Praxis stellt außerdem veränderte Lagerverhältnisse fest. Die Ursache soll vor einer weiteren Instandsetzung geklärt werden.\n\n📋 Fehlerprotokoll\n\n• Schaden: Wiederholter Frontbasisbruch\n\n• Historie: Bereits repariert\n\n• Passung: Klinisch erneut zu beurteilen\n\n• Ziel: Dauerhaft geeignete Versorgung"
    }
  ],
  "intro": "LF 7 – Totalprothesen herstellen\n\nVom Fehler zur fachgerechten Lösung.\n\nAnalysiere realistische Fehlersituationen aus dem Dentallabor. Erkenne Qualitätsmängel, beurteile mögliche Fehlerursachen und entscheide, welche Maßnahmen zur Korrektur und Fehlervermeidung geeignet sind.\n\n5\n\nFehlerfälle\n\n15\n\nTeilaufgaben\n\n15\n\nErreichbare Punkte\n\n📋 So ist dein Training aufgebaut\n\n01 – Fehler erkennen und analysieren\n\nBeurteile den Qualitätsmangel und seine wahrscheinliche Ursache.\n\n02 – Korrektur beurteilen\n\nEntscheide über eine geeignete Maßnahme zur Korrektur.\n\n03 – Qualität sichern\n\nWähle eine geeignete Kontroll- oder Vorbeugemaßnahme.\n\n💡 Hinweise zur Bearbeitung\n\n✓ Lies jede Fehlersituation aufmerksam durch.\n\n✓ Berücksichtige die angegebenen Werkstoffe und Fertigungsverfahren.\n\n✓ Unterscheide zwischen Fehlerbild, Fehlerursache und Korrekturmaßnahme.\n\n✓ Beachte die werkstoffbezogenen und fertigungstechnischen Anforderungen.\n\n✓ Wähle jeweils die fachlich zutreffendste Antwort aus.\n\nNach Abschluss deines Trainings erhältst du die richtigen Lösungen mit ausführlichen fachlichen Erklärungen und einprägsamen Merksätzen.\n\nErkennen. Analysieren. Verbessern.\n\nDein Wissen. Dein Handwerk. Deine Kompetenz."
};
