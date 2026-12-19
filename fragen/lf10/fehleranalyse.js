window.TRAININGS = window.TRAININGS || {};
window.TRAININGS["lf10-fehleranalyse"] = {
  "title": "LF 10 – Fehleranalyse",
  "analysisCases": [
    {
      "title": "Fehlerfall 1 – Bruch am Verbinder",
      "situation": "Eine Brücke ist im Verbinderbereich gebrochen. Im Entwurfsarchiv ist eine scharfkantige Engstelle sichtbar, die Belastungssituation ist noch nicht geklärt.",
      "details": [
        [
          "Befund",
          "Verbinderbruch"
        ],
        [
          "Entwurf",
          "Kerbenartige Verengung"
        ],
        [
          "Status",
          "Reklamation"
        ],
        [
          "Prüfung",
          "Bruchbild und Belastung"
        ]
      ],
      "task": "01   Fehler analysieren\n\n02   Maßnahme beurteilen\n\n03   Qualität sichern\n\nErkennen. Analysieren. Verbessern.",
      "motto": "Erkennen. Analysieren. Verbessern."
    },
    {
      "title": "Fehlerfall 2 – Gerüst kippelt",
      "situation": "Das Brückengerüst kippelt auf einem verifizierten Modell. Einzelne Verankerungsbereiche zeigen wechselnde Kontakte, ein Pfeiler sitzt nicht vollständig.",
      "details": [
        [
          "Befund",
          "Instabiler Gesamtsitz"
        ],
        [
          "Modell",
          "Geprüft"
        ],
        [
          "Status",
          "Vor Verblendung"
        ],
        [
          "Möglichkeit",
          "Interferenz oder Verzug"
        ]
      ],
      "task": "01   Fehler analysieren\n\n02   Maßnahme beurteilen\n\n03   Qualität sichern\n\nErkennen. Analysieren. Verbessern.",
      "motto": "Erkennen. Analysieren. Verbessern."
    },
    {
      "title": "Fehlerfall 3 – Ungünstige Pontic-Basis",
      "situation": "Bei der Anprobe bemängelt die Praxis die erschwerte Reinigung unter einem Brückenglied. Die Basis weist eine konkave Tasche und raue Stellen auf.",
      "details": [
        [
          "Befund",
          "Schlecht erreichbare Tasche"
        ],
        [
          "Oberfläche",
          "Rau"
        ],
        [
          "Klinik",
          "Hygieneproblem"
        ],
        [
          "Status",
          "Vor Freigabe"
        ]
      ],
      "task": "01   Fehler analysieren\n\n02   Maßnahme beurteilen\n\n03   Qualität sichern\n\nErkennen. Analysieren. Verbessern.",
      "motto": "Erkennen. Analysieren. Verbessern."
    },
    {
      "title": "Fehlerfall 4 – Adhäsive Verankerung löst sich",
      "situation": "Eine Adhäsivbrücke löst sich nach der Eingliederung. Die Praxis berichtet von einer überwiegend gelösten Befestigungsgrenzfläche. Unterlagen zum Übergabezustand fehlen teilweise.",
      "details": [
        [
          "Versorgung",
          "Adhäsivbrücke"
        ],
        [
          "Befund",
          "Gelöste Befestigung"
        ],
        [
          "Daten",
          "Konditionierung teilweise undokumentiert"
        ],
        [
          "Klinische Prüfung",
          "Erforderlich"
        ]
      ],
      "task": "01   Fehler analysieren\n\n02   Maßnahme beurteilen\n\n03   Qualität sichern\n\nErkennen. Analysieren. Verbessern.",
      "motto": "Erkennen. Analysieren. Verbessern."
    },
    {
      "title": "Fehlerfall 5 – Serienfehler nach Sintern",
      "situation": "Mehrere Zirkonoxidbrücken einer Charge passen nach dem Sintern nicht. Referenzmaße der Vorformen waren plausibel; die Skalierungsdaten wurden kürzlich geändert.",
      "details": [
        [
          "Befund",
          "Systematischer Maßfehler"
        ],
        [
          "Material",
          "Vorgesintertes Zirkonoxid"
        ],
        [
          "Änderung",
          "Skalierungsdaten"
        ],
        [
          "Status",
          "Nicht freigegeben"
        ]
      ],
      "task": "01   Fehler analysieren\n\n02   Maßnahme beurteilen\n\n03   Qualität sichern\n\nErkennen. Analysieren. Verbessern.",
      "motto": "Erkennen. Analysieren. Verbessern."
    }
  ],
  "questions": [
    {
      "question": "Welche Ursachen sind zu untersuchen?",
      "options": [
        "Geometrie, Kerbwirkung, Werkstoffintegrität, Belastung und Verarbeitungsdaten.",
        "Nur der Glanz des Pontics.",
        "Ausschließlich ein hypothetischer Fehler der Praxis.",
        "Nur der Befestigungsfarbton."
      ],
      "correct": 0,
      "explanation": "Das Bruchbild erlaubt Hypothesen, die durch weitere Befunde geprüft werden müssen.",
      "merksatz": "Bruch multifaktoriell analysieren.",
      "case": 0,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nEine Brücke ist im Verbinderbereich gebrochen. Im Entwurfsarchiv ist eine scharfkantige Engstelle sichtbar, die Belastungssituation ist noch nicht geklärt.\n\n📋 Fehlerprotokoll\n\n• Befund: Verbinderbruch\n\n• Entwurf: Kerbenartige Verengung\n\n• Status: Reklamation\n\n• Prüfung: Bruchbild und Belastung"
    },
    {
      "question": "Wie ist über die weitere Versorgung zu entscheiden?",
      "options": [
        "Die Kerbe mit Glasur überdecken.",
        "Die Bruchstelle unabhängig vom Werkstoff mit beliebigem Kunststoff verbinden.",
        "Material- und Schadensbefund mit der Praxis klären und eine geeignete Neufertigung oder zulässige Reparatur abstimmen.",
        "Den Rest ohne Prüfung freigeben."
      ],
      "correct": 2,
      "explanation": "Eine sichere tragende Struktur muss wiederhergestellt werden.",
      "merksatz": "Strukturschaden nicht kaschieren.",
      "case": 0,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nEine Brücke ist im Verbinderbereich gebrochen. Im Entwurfsarchiv ist eine scharfkantige Engstelle sichtbar, die Belastungssituation ist noch nicht geklärt.\n\n📋 Fehlerprotokoll\n\n• Befund: Verbinderbruch\n\n• Entwurf: Kerbenartige Verengung\n\n• Status: Reklamation\n\n• Prüfung: Bruchbild und Belastung"
    },
    {
      "question": "Was hilft, den Fehler künftig zu vermeiden?",
      "options": [
        "Verbinder immer niedriger gestalten.",
        "Die Geometrie nur anhand der Gesamtmasse bewerten.",
        "Auf digitale Schnittkontrollen verzichten.",
        "Querschnitt und Übergangsradius systemgerecht prüfen sowie Kontakt- und Prozessdaten dokumentieren."
      ],
      "correct": 3,
      "explanation": "Kontrollierte Konstruktion reduziert vermeidbare Schwachstellen.",
      "merksatz": "Kritische Geometrie vor Fertigung prüfen.",
      "case": 0,
      "part": 3,
      "prompt": "🔍 Qualität sichern\n\nEine Brücke ist im Verbinderbereich gebrochen. Im Entwurfsarchiv ist eine scharfkantige Engstelle sichtbar, die Belastungssituation ist noch nicht geklärt.\n\n📋 Fehlerprotokoll\n\n• Befund: Verbinderbruch\n\n• Entwurf: Kerbenartige Verengung\n\n• Status: Reklamation\n\n• Prüfung: Bruchbild und Belastung"
    },
    {
      "question": "Wie gehst du bei der Ursachenklärung vor?",
      "options": [
        "Aufsetzweg, Innenkontakte, relative Pfeilerlage und Entwurfs- sowie Fertigungsdaten systematisch vergleichen.",
        "Alle Pfeilerinnenseiten ohne Messung vollständig ausschleifen.",
        "Die Farbgebung prüfen und den Sitz ignorieren.",
        "Das Kippeln durch stärkeren Druck beseitigen."
      ],
      "correct": 0,
      "explanation": "Sitzfehler können lokale oder die Gesamtkonstruktion betreffende Ursachen haben.",
      "merksatz": "Interferenz lokalisieren statt raten.",
      "case": 1,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nDas Brückengerüst kippelt auf einem verifizierten Modell. Einzelne Verankerungsbereiche zeigen wechselnde Kontakte, ein Pfeiler sitzt nicht vollständig.\n\n📋 Fehlerprotokoll\n\n• Befund: Instabiler Gesamtsitz\n\n• Modell: Geprüft\n\n• Status: Vor Verblendung\n\n• Möglichkeit: Interferenz oder Verzug"
    },
    {
      "question": "Welche Maßnahme ist bei nachgewiesenem relevanten Gerüstverzug geeignet?",
      "options": [
        "Den Modellstumpf dem verzogenen Gerüst anpassen.",
        "Nur die Ränder polieren.",
        "Die Brücke beim Aufsetzen gewaltsam elastisch spannen.",
        "Technisch zulässige Korrektur bewerten oder bei nicht sicher erreichbarer Passung neu fertigen."
      ],
      "correct": 3,
      "explanation": "Der patientenbezogene Aufsetzweg darf nicht durch Modellmanipulation ersetzt werden.",
      "merksatz": "Verzug nicht durch Spannung erzwingen.",
      "case": 1,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nDas Brückengerüst kippelt auf einem verifizierten Modell. Einzelne Verankerungsbereiche zeigen wechselnde Kontakte, ein Pfeiler sitzt nicht vollständig.\n\n📋 Fehlerprotokoll\n\n• Befund: Instabiler Gesamtsitz\n\n• Modell: Geprüft\n\n• Status: Vor Verblendung\n\n• Möglichkeit: Interferenz oder Verzug"
    },
    {
      "question": "Wie prüfst du den Erfolg?",
      "options": [
        "Nur die korrigierte Fläche betrachten.",
        "Vollständigen Sitz aller Verankerungen, Randschluss und Stabilität erneut am geprüften Modell kontrollieren.",
        "Den Sitz eines Pfeilers als Nachweis für alle verwenden.",
        "Nur die Glanzprüfung wiederholen."
      ],
      "correct": 1,
      "explanation": "Die Korrektur muss im gesamten Gerüst funktionieren.",
      "merksatz": "Gesamtsitz erneut prüfen.",
      "case": 1,
      "part": 3,
      "prompt": "🔍 Qualität sichern\n\nDas Brückengerüst kippelt auf einem verifizierten Modell. Einzelne Verankerungsbereiche zeigen wechselnde Kontakte, ein Pfeiler sitzt nicht vollständig.\n\n📋 Fehlerprotokoll\n\n• Befund: Instabiler Gesamtsitz\n\n• Modell: Geprüft\n\n• Status: Vor Verblendung\n\n• Möglichkeit: Interferenz oder Verzug"
    },
    {
      "question": "Welche Eigenschaften begünstigen das geschilderte Problem?",
      "options": [
        "Schlecht zugängliche konkave Geometrie und raue Oberflächen.",
        "Ein hoher E-Modul allein.",
        "Nur die gewählte Farbskala.",
        "Eine glatte, frei zugängliche Oberfläche."
      ],
      "correct": 0,
      "explanation": "Geometrie und Oberflächenzustand beeinflussen die Reinigungsmöglichkeit.",
      "merksatz": "Pflegezugang hängt von Form und Oberfläche ab.",
      "case": 2,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nBei der Anprobe bemängelt die Praxis die erschwerte Reinigung unter einem Brückenglied. Die Basis weist eine konkave Tasche und raue Stellen auf.\n\n📋 Fehlerprotokoll\n\n• Befund: Schlecht erreichbare Tasche\n\n• Oberfläche: Rau\n\n• Klinik: Hygieneproblem\n\n• Status: Vor Freigabe"
    },
    {
      "question": "Welche Korrekturentscheidung ist geeignet?",
      "options": [
        "Klinisch benötigtes Profil abstimmen und werkstoffgerecht nacharbeiten, sofern Mindestgeometrie und Integrität erhalten bleiben.",
        "Die Tasche mit rauem Provisoriumsmaterial füllen.",
        "Eine aggressive Gewebeauflage als Standard planen.",
        "Alle Basalflächen beliebig tief ausschleifen."
      ],
      "correct": 0,
      "explanation": "Hygienefähigkeit darf nicht durch eine Schwächung der tragenden Struktur erkauft werden.",
      "merksatz": "Formkorrektur kontrolliert durchführen.",
      "case": 2,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nBei der Anprobe bemängelt die Praxis die erschwerte Reinigung unter einem Brückenglied. Die Basis weist eine konkave Tasche und raue Stellen auf.\n\n📋 Fehlerprotokoll\n\n• Befund: Schlecht erreichbare Tasche\n\n• Oberfläche: Rau\n\n• Klinik: Hygieneproblem\n\n• Status: Vor Freigabe"
    },
    {
      "question": "Was wird nach der Nacharbeit bewertet?",
      "options": [
        "Nur der Fräserdurchmesser.",
        "Nur die Farbe der Kontaktstelle.",
        "Pflegezugänglichkeit, Oberflächenfinish, Restquerschnitte, Gewebeprofil und Funktion.",
        "Ausschließlich die Höhe des Arbeitsmodells."
      ],
      "correct": 2,
      "explanation": "Die Nacharbeit muss Hygiene und technische Qualität zusammen verbessern.",
      "merksatz": "Hygiene und Integrität erneut prüfen.",
      "case": 2,
      "part": 3,
      "prompt": "🔍 Qualität sichern\n\nBei der Anprobe bemängelt die Praxis die erschwerte Reinigung unter einem Brückenglied. Die Basis weist eine konkave Tasche und raue Stellen auf.\n\n📋 Fehlerprotokoll\n\n• Befund: Schlecht erreichbare Tasche\n\n• Oberfläche: Rau\n\n• Klinik: Hygieneproblem\n\n• Status: Vor Freigabe"
    },
    {
      "question": "Welche Faktoren gehören zur Analyse?",
      "options": [
        "Ein grundsätzlich falsches Material ohne Untersuchung behaupten.",
        "Nur der WAK des Modellgipses.",
        "Haftflächenzustand, Materialsystem, Kontamination, Passung und funktionelle Beanspruchung.",
        "Nur die Pontic-Farbe."
      ],
      "correct": 2,
      "explanation": "Eine gelöste Befestigung kann verschiedene Ursachen haben, die gemeinsam geklärt werden.",
      "merksatz": "Haftversagen systematisch untersuchen.",
      "case": 3,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nEine Adhäsivbrücke löst sich nach der Eingliederung. Die Praxis berichtet von einer überwiegend gelösten Befestigungsgrenzfläche. Unterlagen zum Übergabezustand fehlen teilweise.\n\n📋 Fehlerprotokoll\n\n• Versorgung: Adhäsivbrücke\n\n• Befund: Gelöste Befestigung\n\n• Daten: Konditionierung teilweise undokumentiert\n\n• Klinische Prüfung: Erforderlich"
    },
    {
      "question": "Wie kann das Labor eine erneute Befestigung unterstützen?",
      "options": [
        "Die Haftfläche ungeprüft mit Glasur beschichten.",
        "Restaurationszustand und abgestimmtes materialgerechtes Aufarbeitungsprotokoll klären; klinische Entscheidung der Praxis überlassen.",
        "Eine erneute Befestigung ohne Zustandsprüfung garantieren.",
        "Einen beliebigen Klebstoff für jede Situation empfehlen."
      ],
      "correct": 1,
      "explanation": "Eine erneute Befestigung setzt geeignete Voraussetzungen und ein passendes System voraus.",
      "merksatz": "Vor Wiederbefestigung Zustand klären.",
      "case": 3,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nEine Adhäsivbrücke löst sich nach der Eingliederung. Die Praxis berichtet von einer überwiegend gelösten Befestigungsgrenzfläche. Unterlagen zum Übergabezustand fehlen teilweise.\n\n📋 Fehlerprotokoll\n\n• Versorgung: Adhäsivbrücke\n\n• Befund: Gelöste Befestigung\n\n• Daten: Konditionierung teilweise undokumentiert\n\n• Klinische Prüfung: Erforderlich"
    },
    {
      "question": "Welche Dokumentation ist künftig hilfreich?",
      "options": [
        "Nur der Wochentag der Abgabe.",
        "Werkstoffdaten, definierter Übergabezustand der Haftfläche und abgestimmtes Befestigungssystem.",
        "Nur die Fräszeit.",
        "Nur die Verpackungsfarbe."
      ],
      "correct": 1,
      "explanation": "Nachvollziehbare Material- und Prozessinformationen helfen bei der Kommunikation.",
      "merksatz": "Haftflächenzustand dokumentieren.",
      "case": 3,
      "part": 3,
      "prompt": "🔍 Qualität sichern\n\nEine Adhäsivbrücke löst sich nach der Eingliederung. Die Praxis berichtet von einer überwiegend gelösten Befestigungsgrenzfläche. Unterlagen zum Übergabezustand fehlen teilweise.\n\n📋 Fehlerprotokoll\n\n• Versorgung: Adhäsivbrücke\n\n• Befund: Gelöste Befestigung\n\n• Daten: Konditionierung teilweise undokumentiert\n\n• Klinische Prüfung: Erforderlich"
    },
    {
      "question": "Welche erste technische Hypothese ist besonders naheliegend?",
      "options": [
        "Ausschließlich zu starke klinische Kaukräfte vor Eingliederung.",
        "Falsche Zuordnung von Material- oder Schrumpfungsfaktor beziehungsweise Abweichung im Sinterprozess.",
        "Nur eine zu große Polierbürste.",
        "Eine identische falsche Zahnfarbe bei allen Patientinnen und Patienten."
      ],
      "correct": 1,
      "explanation": "Der gemeinsame Prozessbezug spricht für die Prüfung systematischer Ursachen.",
      "merksatz": "Serienabweichung am Prozess verfolgen.",
      "case": 4,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nMehrere Zirkonoxidbrücken einer Charge passen nach dem Sintern nicht. Referenzmaße der Vorformen waren plausibel; die Skalierungsdaten wurden kürzlich geändert.\n\n📋 Fehlerprotokoll\n\n• Befund: Systematischer Maßfehler\n\n• Material: Vorgesintertes Zirkonoxid\n\n• Änderung: Skalierungsdaten\n\n• Status: Nicht freigegeben"
    },
    {
      "question": "Was ist vor einer weiteren Produktion erforderlich?",
      "options": [
        "Den Fehler nur bei der nächsten Lieferung beachten.",
        "Alle Innenflächen der Serie pauschal ausfräsen.",
        "Betroffene Arbeiten sperren, Chargendaten und Einstellungen mit den Vorgaben abgleichen, Prozess prüfen.",
        "Korrekturfaktor ohne Datenbasis mehrfach erhöhen."
      ],
      "correct": 2,
      "explanation": "Kontrollierte Fehlerbehebung verhindert weitere Ausschussserien.",
      "merksatz": "Nicht weiterproduzieren, solange Ursache ungeklärt.",
      "case": 4,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nMehrere Zirkonoxidbrücken einer Charge passen nach dem Sintern nicht. Referenzmaße der Vorformen waren plausibel; die Skalierungsdaten wurden kürzlich geändert.\n\n📋 Fehlerprotokoll\n\n• Befund: Systematischer Maßfehler\n\n• Material: Vorgesintertes Zirkonoxid\n\n• Änderung: Skalierungsdaten\n\n• Status: Nicht freigegeben"
    },
    {
      "question": "Wie bestätigst du die Korrektur?",
      "options": [
        "Den Brennofen ohne Referenzprüfung freigeben.",
        "Nur den geänderten Dateinamen kontrollieren.",
        "Alle alten Daten löschen, ohne den Fehler zu dokumentieren.",
        "Geeignete Prüfkörper oder Referenzarbeiten mit Sollmaßen vergleichen und Ergebnisse dokumentieren."
      ],
      "correct": 3,
      "explanation": "Die Wirksamkeit einer Prozessänderung muss nachvollziehbar sein.",
      "merksatz": "Referenzmessung bestätigt Maßkorrektur.",
      "case": 4,
      "part": 3,
      "prompt": "🔍 Qualität sichern\n\nMehrere Zirkonoxidbrücken einer Charge passen nach dem Sintern nicht. Referenzmaße der Vorformen waren plausibel; die Skalierungsdaten wurden kürzlich geändert.\n\n📋 Fehlerprotokoll\n\n• Befund: Systematischer Maßfehler\n\n• Material: Vorgesintertes Zirkonoxid\n\n• Änderung: Skalierungsdaten\n\n• Status: Nicht freigegeben"
    }
  ],
  "intro": "LF 10 – Brücken herstellen\n\nVom Fehler zur fachgerechten Lösung.\n\nAnalysiere realistische Fehlersituationen aus dem Dentallabor. Erkenne Qualitätsmängel, beurteile mögliche Fehlerursachen und entscheide, welche Maßnahmen zur Korrektur und Fehlervermeidung geeignet sind.\n\n5\n\nFehlerfälle\n\n15\n\nTeilaufgaben\n\n15\n\nErreichbare Punkte\n\n📋 So ist dein Training aufgebaut\n\n01 – Fehler erkennen und analysieren\n\nBeurteile den Qualitätsmangel und seine wahrscheinliche Ursache.\n\n02 – Korrektur beurteilen\n\nEntscheide über eine geeignete Maßnahme zur Korrektur.\n\n03 – Qualität sichern\n\nWähle eine geeignete Kontroll- oder Vorbeugemaßnahme.\n\n💡 Hinweise zur Bearbeitung\n\n✓ Lies jede Fehlersituation aufmerksam durch.\n\n✓ Berücksichtige die angegebenen Werkstoffe und Fertigungsverfahren.\n\n✓ Unterscheide zwischen Fehlerbild, Fehlerursache und Korrekturmaßnahme.\n\n✓ Beachte die werkstoffbezogenen und fertigungstechnischen Anforderungen.\n\n✓ Wähle jeweils die fachlich zutreffendste Antwort aus.\n\nNach Abschluss deines Trainings erhältst du die richtigen Lösungen mit ausführlichen fachlichen Erklärungen und einprägsamen Merksätzen.\n\nErkennen. Analysieren. Verbessern.\n\nDein Wissen. Dein Handwerk. Deine Kompetenz."
};
