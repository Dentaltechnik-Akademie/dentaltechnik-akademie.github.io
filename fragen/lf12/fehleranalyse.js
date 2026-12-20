window.TRAININGS = window.TRAININGS || {};
window.TRAININGS["lf12-fehleranalyse"] = {
  "title": "LF 12 – Fehleranalyse",
  "analysisCases": [
    {
      "title": "Fehlerfall 1 – Falsch zugeordnete Scanbody-Referenz",
      "situation": "Eine im CAD entworfene Einzelkrone zeigt trotz optisch vollständigem Scan einen verdrehten Anschluss auf dem verifizierten Modell. In den Auftragsdaten stehen unterschiedliche Scanbody-Artikelnummern.",
      "details": [
        [
          "Symptom",
          "Rotationsabweichung"
        ],
        [
          "Scan",
          "Optisch vollständig"
        ],
        [
          "Bibliothek",
          "Artikelzuordnung widersprüchlich"
        ],
        [
          "Status",
          "Vor Endfertigung"
        ]
      ],
      "task": "01   Fehler analysieren\n\n02   Maßnahme beurteilen\n\n03   Qualität sichern\n\nErkennen. Analysieren. Verbessern.",
      "motto": "Erkennen. Analysieren. Verbessern."
    },
    {
      "title": "Fehlerfall 2 – Schablone sitzt nicht stabil",
      "situation": "Eine fertig gedruckte dentogestützte Bohrschablone kippt auf dem verifizierten Modell. Die digitale Planung ist freigegeben, Fertigungs- und Nachbearbeitungsdaten liegen vor.",
      "details": [
        [
          "Symptom",
          "Kippeln"
        ],
        [
          "Stützung",
          "Dentogestützt"
        ],
        [
          "Kontrolle",
          "Modellprüfung"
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
      "title": "Fehlerfall 3 – Rand und Kontur einer zementierten Krone",
      "situation": "Bei einer Anprobe meldet die Praxis eine schwer zugängliche Randregion und ein stärker als vorgesehen konturiertes Profil. Das Labor erhält aktualisierte technische Rückmeldungen.",
      "details": [
        [
          "Befestigung",
          "Zementiert"
        ],
        [
          "Abweichung",
          "Überkontur und Randzugang"
        ],
        [
          "Rückmeldung",
          "Praxis"
        ],
        [
          "Status",
          "Korrekturauftrag"
        ]
      ],
      "task": "01   Fehler analysieren\n\n02   Maßnahme beurteilen\n\n03   Qualität sichern\n\nErkennen. Analysieren. Verbessern.",
      "motto": "Erkennen. Analysieren. Verbessern."
    },
    {
      "title": "Fehlerfall 4 – Spannungen bei einer verschraubten Brücke",
      "situation": "Bei der Zwischenkontrolle liegt ein Anschluss des Gerüsts ohne Schraubenzug nicht plan an. Eine Schraube lässt sich einsetzen, zieht dabei aber die Konstruktion in eine andere Lage.",
      "details": [
        [
          "Symptom",
          "Nur erzwungene Endlage"
        ],
        [
          "Aufbau",
          "Mehrgliedrig"
        ],
        [
          "Modell",
          "Verifiziert"
        ],
        [
          "Status",
          "Vor Verblendung"
        ]
      ],
      "task": "01   Fehler analysieren\n\n02   Maßnahme beurteilen\n\n03   Qualität sichern\n\nErkennen. Analysieren. Verbessern.",
      "motto": "Erkennen. Analysieren. Verbessern."
    },
    {
      "title": "Fehlerfall 5 – Halteverlust an einer Deckprothese",
      "situation": "Eine implantatverankerte Deckprothese zeigt nach Gebrauch einen verminderten Halt. Ein Retentionseinsatz ist sichtbar verformt. Die Praxis hat den technischen Wartungsauftrag erteilt.",
      "details": [
        [
          "Symptom",
          "Halteverlust"
        ],
        [
          "Element",
          "Anker mit Matrize"
        ],
        [
          "Befund",
          "Verformter Einsatz"
        ],
        [
          "Auftrag",
          "Wartung"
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
        "Die Größe des Dateinamens",
        "Falsche Scanbody-Bibliothekszuordnung",
        "Die zu helle Zahnfarbe der CAD-Darstellung",
        "Ein beliebig angenommener Materialfehler der späteren Keramik"
      ],
      "correct": 1,
      "explanation": "Die Referenzzuordnung bestimmt Position und Orientierung des Anschlusses.",
      "merksatz": "Identität vor Geometriekorrektur klären.",
      "case": 0,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nEine im CAD entworfene Einzelkrone zeigt trotz optisch vollständigem Scan einen verdrehten Anschluss auf dem verifizierten Modell. In den Auftragsdaten stehen unterschiedliche Scanbody-Artikelnummern.\n\n📋 Fehlerprotokoll\n\n• Symptom: Rotationsabweichung\n\n• Scan: Optisch vollständig\n\n• Bibliothek: Artikelzuordnung widersprüchlich\n\n• Status: Vor Endfertigung"
    },
    {
      "question": "Wie wird eine geeignete Korrektur eingeleitet?",
      "options": [
        "Die Anschlussrotation nach Augenmaß ändern",
        "Die gesamte Zahnkontur unabhängig von den Anschlussdaten skalieren",
        "Scanbody und Plattform abklären, Bibliothek richtig zuordnen",
        "Das verifizierte Modell nach der fehlerhaften Krone verändern"
      ],
      "correct": 2,
      "explanation": "Die Korrektur muss auf belastbaren Referenzdaten beruhen.",
      "merksatz": "Richtige Referenz statt Schätzung.",
      "case": 0,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nEine im CAD entworfene Einzelkrone zeigt trotz optisch vollständigem Scan einen verdrehten Anschluss auf dem verifizierten Modell. In den Auftragsdaten stehen unterschiedliche Scanbody-Artikelnummern.\n\n📋 Fehlerprotokoll\n\n• Symptom: Rotationsabweichung\n\n• Scan: Optisch vollständig\n\n• Bibliothek: Artikelzuordnung widersprüchlich\n\n• Status: Vor Endfertigung"
    },
    {
      "question": "Welche vorbeugende Kontrolle schützt vor Wiederholung?",
      "options": [
        "Artikelnummer, Plattform, Bibliotheksversion und Registrierung vor Konstruktion dokumentiert abgleichen",
        "Die Datenprüfung auf die fertige Krone verschieben",
        "Jede Bibliothek ohne Bezeichnung einsetzen",
        "Nur die Bildschirmfarbdarstellung kontrollieren"
      ],
      "correct": 0,
      "explanation": "Eine eindeutige Systemzuordnung gehört zum digitalen Eingangskontrollprozess.",
      "merksatz": "Eingangsdaten kontrollieren.",
      "case": 0,
      "part": 3,
      "prompt": "🔍 Qualität sichern\n\nEine im CAD entworfene Einzelkrone zeigt trotz optisch vollständigem Scan einen verdrehten Anschluss auf dem verifizierten Modell. In den Auftragsdaten stehen unterschiedliche Scanbody-Artikelnummern.\n\n📋 Fehlerprotokoll\n\n• Symptom: Rotationsabweichung\n\n• Scan: Optisch vollständig\n\n• Bibliothek: Artikelzuordnung widersprüchlich\n\n• Status: Vor Endfertigung"
    },
    {
      "question": "Welche Fehlergruppe ist zunächst naheliegend?",
      "options": [
        "Eine sichere klinische Fehlposition des Implantats ohne Befund",
        "Abweichungen an Stützflächen, Fertigungsverzug, Nachbearbeitung oder zugrunde liegenden Modell- und Scandaten",
        "Eine falsche Beschriftung der Transportbox als alleinige Ursache",
        "Ausschließlich eine falsche Zahnfarbe"
      ],
      "correct": 1,
      "explanation": "Die reproduzierbare Endlage kann durch mehrere Glieder der Daten- und Prozesskette beeinträchtigt sein.",
      "merksatz": "Sitzabweichung systematisch eingrenzen.",
      "case": 1,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nEine fertig gedruckte dentogestützte Bohrschablone kippt auf dem verifizierten Modell. Die digitale Planung ist freigegeben, Fertigungs- und Nachbearbeitungsdaten liegen vor.\n\n📋 Fehlerprotokoll\n\n• Symptom: Kippeln\n\n• Stützung: Dentogestützt\n\n• Kontrolle: Modellprüfung\n\n• Status: Noch nicht ausgeliefert"
    },
    {
      "question": "Was ist bei einer nicht reproduzierbar sitzenden Schablone fachgerecht?",
      "options": [
        "Die Freigabe durch zusätzliche Farbdokumentation ersetzen",
        "Stützflächen blind abschleifen, bis die Schablone locker sitzt",
        "Freigabe zurückstellen, Ursache prüfen, korrigierte Schablone verifizieren",
        "Trotz Kippelns zum Einsatz freigeben"
      ],
      "correct": 2,
      "explanation": "Die planbezogene Funktion erfordert eine verifizierte Schablone.",
      "merksatz": "Instabile Schablone nicht freigeben.",
      "case": 1,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nEine fertig gedruckte dentogestützte Bohrschablone kippt auf dem verifizierten Modell. Die digitale Planung ist freigegeben, Fertigungs- und Nachbearbeitungsdaten liegen vor.\n\n📋 Fehlerprotokoll\n\n• Symptom: Kippeln\n\n• Stützung: Dentogestützt\n\n• Kontrolle: Modellprüfung\n\n• Status: Noch nicht ausgeliefert"
    },
    {
      "question": "Welche Maßnahme unterstützt die Qualität des nächsten Auftrags?",
      "options": [
        "Nachbearbeitung unabhängig von Materialangaben vereinheitlichen",
        "Material, Prozess, Version und Sitzprüfung dokumentieren",
        "Modellkontrollen nur bei sichtbarem Bruch durchführen",
        "Nur die Druckdauer vergleichen"
      ],
      "correct": 1,
      "explanation": "Dokumentierte Prozesskontrolle erleichtert die Ursachenanalyse.",
      "merksatz": "Prozess und Endkontrolle verbinden.",
      "case": 1,
      "part": 3,
      "prompt": "🔍 Qualität sichern\n\nEine fertig gedruckte dentogestützte Bohrschablone kippt auf dem verifizierten Modell. Die digitale Planung ist freigegeben, Fertigungs- und Nachbearbeitungsdaten liegen vor.\n\n📋 Fehlerprotokoll\n\n• Symptom: Kippeln\n\n• Stützung: Dentogestützt\n\n• Kontrolle: Modellprüfung\n\n• Status: Noch nicht ausgeliefert"
    },
    {
      "question": "Welches konstruktive Risiko ist zu beurteilen?",
      "options": [
        "Pflege- und Zementkontrolle, falsches Gewebeprofil",
        "Eine sichere Diagnose von Periimplantitis allein aus der Kontur",
        "Eine zwangsläufig fehlerhafte Farbe des Implantatkörpers",
        "Eine ausschließlich zu geringe Schraubenvorspannung"
      ],
      "correct": 0,
      "explanation": "Rand- und Konturgestaltung beeinflussen den Pflegezugang; klinische Befunde prüft die Praxis.",
      "merksatz": "Kontur und Rand als Hygienefaktoren beurteilen.",
      "case": 2,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nBei einer Anprobe meldet die Praxis eine schwer zugängliche Randregion und ein stärker als vorgesehen konturiertes Profil. Das Labor erhält aktualisierte technische Rückmeldungen.\n\n📋 Fehlerprotokoll\n\n• Befestigung: Zementiert\n\n• Abweichung: Überkontur und Randzugang\n\n• Rückmeldung: Praxis\n\n• Status: Korrekturauftrag"
    },
    {
      "question": "Wie wird die Korrektur abgestimmt?",
      "options": [
        "Alle tragenden Bereiche ohne Rückfrage beliebig dünner gestalten",
        "Den Pflegezugang allein durch eine andere Farbe verbessern",
        "Aktuelle Gewebedaten prüfen, Rand und Kontur gemeinsam abstimmen",
        "Die Randlage grundsätzlich weiter vertiefen"
      ],
      "correct": 2,
      "explanation": "Korrekturen müssen das prothetische Ziel, die Gewebesituation und Werkstoffanforderungen verbinden.",
      "merksatz": "Konturänderung abgestimmt planen.",
      "case": 2,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nBei einer Anprobe meldet die Praxis eine schwer zugängliche Randregion und ein stärker als vorgesehen konturiertes Profil. Das Labor erhält aktualisierte technische Rückmeldungen.\n\n📋 Fehlerprotokoll\n\n• Befestigung: Zementiert\n\n• Abweichung: Überkontur und Randzugang\n\n• Rückmeldung: Praxis\n\n• Status: Korrekturauftrag"
    },
    {
      "question": "Was sollte im QM-Protokoll festgehalten werden?",
      "options": [
        "Abweichung, freigegebene Korrektur, Prüfergebnis",
        "Nur der neue Liefertermin",
        "Ausschließlich die ursprüngliche Zahnfarbe",
        "Nur eine allgemeine Aussage ohne Bezug zum Auftrag"
      ],
      "correct": 0,
      "explanation": "Eine nachvollziehbare Abweichungsdokumentation schützt die Prozessqualität.",
      "merksatz": "Abweichung und Maßnahme dokumentieren.",
      "case": 2,
      "part": 3,
      "prompt": "🔍 Qualität sichern\n\nBei einer Anprobe meldet die Praxis eine schwer zugängliche Randregion und ein stärker als vorgesehen konturiertes Profil. Das Labor erhält aktualisierte technische Rückmeldungen.\n\n📋 Fehlerprotokoll\n\n• Befestigung: Zementiert\n\n• Abweichung: Überkontur und Randzugang\n\n• Rückmeldung: Praxis\n\n• Status: Korrekturauftrag"
    },
    {
      "question": "Was zeigt die Beobachtung als technische Auffälligkeit?",
      "options": [
        "Eine harmlose Farbabweichung",
        "Eine sichere Aussage über den klinischen Zustand des Knochens",
        "Fehlpassung mit Schraubspannungen",
        "Eine zwingend gewünschte Schraubenvorspannung des gesamten verbogenen Gerüsts"
      ],
      "correct": 2,
      "explanation": "Erzwungene Position ist ein Warnsignal für die Gerüstpassung.",
      "merksatz": "Sitz ohne Zwang prüfen.",
      "case": 3,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nBei der Zwischenkontrolle liegt ein Anschluss des Gerüsts ohne Schraubenzug nicht plan an. Eine Schraube lässt sich einsetzen, zieht dabei aber die Konstruktion in eine andere Lage.\n\n📋 Fehlerprotokoll\n\n• Symptom: Nur erzwungene Endlage\n\n• Aufbau: Mehrgliedrig\n\n• Modell: Verifiziert\n\n• Status: Vor Verblendung"
    },
    {
      "question": "Welches Vorgehen grenzt die Fehlerquelle ein?",
      "options": [
        "Den Schraubenzug erhöhen bis keine Fuge sichtbar ist",
        "Die Verblendung fertigstellen bevor die Abweichung analysiert wird",
        "Sämtliche Anschlüsse ohne Prüfung ausschleifen",
        "Übertragungsdaten, Modellanaloge, Anschlussflächen und Fertigungsmaß mit Referenzen vergleichen"
      ],
      "correct": 3,
      "explanation": "Eine systematische Prüfung unterscheidet Übertragungs- und Fertigungsfehler.",
      "merksatz": "Referenzdaten mit Werkstück vergleichen.",
      "case": 3,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nBei der Zwischenkontrolle liegt ein Anschluss des Gerüsts ohne Schraubenzug nicht plan an. Eine Schraube lässt sich einsetzen, zieht dabei aber die Konstruktion in eine andere Lage.\n\n📋 Fehlerprotokoll\n\n• Symptom: Nur erzwungene Endlage\n\n• Aufbau: Mehrgliedrig\n\n• Modell: Verifiziert\n\n• Status: Vor Verblendung"
    },
    {
      "question": "Wie wird eine korrigierte Konstruktion technisch bewertet?",
      "options": [
        "Die korrigierte Passung nur am CAD-Screenshot beurteilen",
        "Alle weiteren Prüfungen durch den Korrekturvermerk ersetzen",
        "Nur den vormals offenen Anschluss betrachten",
        "Sämtliche Anschlüsse, Gesamtsitz und Funktion"
      ],
      "correct": 3,
      "explanation": "Auch eine lokale Korrektur kann die Gesamtkonstruktion beeinflussen.",
      "merksatz": "Nach Korrektur Gesamtpassung kontrollieren.",
      "case": 3,
      "part": 3,
      "prompt": "🔍 Qualität sichern\n\nBei der Zwischenkontrolle liegt ein Anschluss des Gerüsts ohne Schraubenzug nicht plan an. Eine Schraube lässt sich einsetzen, zieht dabei aber die Konstruktion in eine andere Lage.\n\n📋 Fehlerprotokoll\n\n• Symptom: Nur erzwungene Endlage\n\n• Aufbau: Mehrgliedrig\n\n• Modell: Verifiziert\n\n• Status: Vor Verblendung"
    },
    {
      "question": "Welche technische Prüfung ist sinnvoll?",
      "options": [
        "Die Fehlfunktion grundsätzlich der Knochenintegration zuschreiben",
        "Den Halt ohne Befund durch stärkeren Kunststoff erhöhen",
        "Ausschließlich die Politur der Ersatzzähne prüfen",
        "Einsatz, Patrize, Gehäuse, System, Sitz"
      ],
      "correct": 3,
      "explanation": "Ein verschlissener Einsatz kann mit weiteren funktionellen Abweichungen zusammenhängen.",
      "merksatz": "Nicht nur den sichtbaren Defekt betrachten.",
      "case": 4,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nEine implantatverankerte Deckprothese zeigt nach Gebrauch einen verminderten Halt. Ein Retentionseinsatz ist sichtbar verformt. Die Praxis hat den technischen Wartungsauftrag erteilt.\n\n📋 Fehlerprotokoll\n\n• Symptom: Halteverlust\n\n• Element: Anker mit Matrize\n\n• Befund: Verformter Einsatz\n\n• Auftrag: Wartung"
    },
    {
      "question": "Welche Ersatzmaßnahme ist technisch geeignet?",
      "options": [
        "Den Einsatz eines beliebigen Systems mit ähnlicher Farbe verwenden",
        "Systemgerechter Einsatz mit vorgesehener Haltefunktion",
        "Grundsätzlich den stärksten verfügbaren Einsatz wählen",
        "Alle Matrizen permanent verkleben"
      ],
      "correct": 1,
      "explanation": "Ersatzkomponenten müssen zum System und zur Funktion passen.",
      "merksatz": "Kompatibles Ersatzteil statt beliebiger Haltsteigerung.",
      "case": 4,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nEine implantatverankerte Deckprothese zeigt nach Gebrauch einen verminderten Halt. Ein Retentionseinsatz ist sichtbar verformt. Die Praxis hat den technischen Wartungsauftrag erteilt.\n\n📋 Fehlerprotokoll\n\n• Symptom: Halteverlust\n\n• Element: Anker mit Matrize\n\n• Befund: Verformter Einsatz\n\n• Auftrag: Wartung"
    },
    {
      "question": "Welche Prüfung schließt die Wartung ab?",
      "options": [
        "Ein-/Ausgliederung, Sitz, Retention und Dokumentation",
        "Den neuen Einsatz ohne Prüfung freigeben",
        "Die alte Systembezeichnung löschen",
        "Nur das Vorhandensein eines neuen Einsatzes feststellen"
      ],
      "correct": 0,
      "explanation": "Die Wartung soll die vereinbarte Gesamtfunktion wiederherstellen und nachvollziehbar bleiben.",
      "merksatz": "Wartung mit Funktionsprüfung beenden.",
      "case": 4,
      "part": 3,
      "prompt": "🔍 Qualität sichern\n\nEine implantatverankerte Deckprothese zeigt nach Gebrauch einen verminderten Halt. Ein Retentionseinsatz ist sichtbar verformt. Die Praxis hat den technischen Wartungsauftrag erteilt.\n\n📋 Fehlerprotokoll\n\n• Symptom: Halteverlust\n\n• Element: Anker mit Matrize\n\n• Befund: Verformter Einsatz\n\n• Auftrag: Wartung"
    }
  ],
  "intro": "LF 12 – Implantatgetragenen Zahnersatz herstellen\n\nVom Fehler zur fachgerechten Lösung.\n\nAnalysiere realistische Fehlersituationen aus dem Dentallabor. Erkenne Qualitätsmängel, beurteile mögliche Fehlerursachen und entscheide, welche Maßnahmen zur Korrektur und Fehlervermeidung geeignet sind.\n\n5\n\nFehlerfälle\n\n15\n\nTeilaufgaben\n\n15\n\nErreichbare Punkte\n\n📋 So ist dein Training aufgebaut\n\n01 – Fehler erkennen und analysieren\n\nBeurteile den Qualitätsmangel und seine wahrscheinliche Ursache.\n\n02 – Korrektur beurteilen\n\nEntscheide über eine geeignete Maßnahme zur Korrektur.\n\n03 – Qualität sichern\n\nWähle eine geeignete Kontroll- oder Vorbeugemaßnahme.\n\n💡 Hinweise zur Bearbeitung\n\n✓ Lies jede Fehlersituation aufmerksam durch.\n\n✓ Berücksichtige die angegebenen Werkstoffe und Fertigungsverfahren.\n\n✓ Unterscheide zwischen Fehlerbild, Fehlerursache und Korrekturmaßnahme.\n\n✓ Beachte die werkstoffbezogenen und fertigungstechnischen Anforderungen.\n\n✓ Wähle jeweils die fachlich zutreffendste Antwort aus.\n\nNach Abschluss deines Trainings erhältst du die richtigen Lösungen mit ausführlichen fachlichen Erklärungen und einprägsamen Merksätzen.\n\nErkennen. Analysieren. Verbessern.\n\nDein Wissen. Dein Handwerk. Deine Kompetenz."
};
