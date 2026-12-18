window.TRAININGS = window.TRAININGS || {};
window.TRAININGS["lf6-fehleranalyse"] = {
  "title": "LF 6 – Fehleranalyse",
  "analysisCases": [
    {
      "title": "Gerüst blockiert beim Einsetzen",
      "situation": "Das fertige Modellgussgerüst erreicht die Auflagenposition nicht. Prüfspuren zeigen eine Berührung zwischen einem starren kleinen Verbinder und einer Zahnkontur im nicht ausgeblockten Bereich. Das Arbeitsmodell ist intakt.",
      "details": [
        [
          "Befund",
          "Unvollständiger Sitz"
        ],
        [
          "Prüfspur",
          "Starrer kleiner Verbinder"
        ],
        [
          "Arbeitsmodell",
          "Intakt"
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
      "title": "Unvollständiges Gussgerüst",
      "situation": "Ein gegossenes Gerüst weist einen nicht vollständig ausgeformten dünnen Abschnitt auf. Der dokumentierte Wachsaufbau war vollständig. Bei der Überprüfung fehlen Angaben zur Gusskanalplanung und zur kontrollierten Prozessführung.",
      "details": [
        [
          "Befund",
          "Unvollständig ausgeformter Abschnitt"
        ],
        [
          "Modellation",
          "Vollständig"
        ],
        [
          "Prozessdaten",
          "Unvollständig"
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
      "title": "Klammerbruch am Übergang",
      "situation": "Ein Klammerarm ist nach wiederholter Benutzung nahe dem Klammerkörper gebrochen. Im fotografierten Bruchumfeld fällt ein abrupter Querschnittswechsel mit Bearbeitungsriefen auf.",
      "details": [
        [
          "Befund",
          "Klammerbruch"
        ],
        [
          "Bruchumfeld",
          "Querschnittssprung und Riefen"
        ],
        [
          "Belastung",
          "Wiederholtes Einsetzen und Abziehen"
        ],
        [
          "Status",
          "Reparierbarkeit offen"
        ]
      ],
      "task": "01   Fehler analysieren\n\n02   Maßnahme beurteilen\n\n03   Qualität sichern\n\nErkennen. Analysieren. Verbessern.",
      "motto": "Erkennen. Analysieren. Verbessern."
    },
    {
      "title": "Gelöster Kunststoffsattel",
      "situation": "Bei einer Teilprothese hat sich Kunststoff lokal vom Gerüst gelöst. Die Retentionsstruktur ist in diesem Bereich teilweise nicht von Kunststoff umschlossen. Eine klinische Kontrolle ist zur weiteren Abstimmung vorgesehen.",
      "details": [
        [
          "Befund",
          "Lokale Ablösung"
        ],
        [
          "Gerüstretention",
          "Teilweise unumschlossen"
        ],
        [
          "Basis",
          "Reparaturbedürftig"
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
      "title": "Digitales Gerüst mit Verformung",
      "situation": "Ein additiv gefertigtes Gerüst passt vor der vorgesehenen abschließenden Prüfung nicht auf das unveränderte Referenzmodell. Die Dokumentation zeigt eine Abweichung von der systembezogenen Reihenfolge der Nachbehandlung und Stützstrukturentfernung.",
      "details": [
        [
          "Verfahren",
          "Additive Metallfertigung"
        ],
        [
          "Befund",
          "Passungsabweichung"
        ],
        [
          "Referenzmodell",
          "Kontrolliert"
        ],
        [
          "Protokoll",
          "Nachbehandlung abweichend"
        ]
      ],
      "task": "01   Fehler analysieren\n\n02   Maßnahme beurteilen\n\n03   Qualität sichern\n\nErkennen. Analysieren. Verbessern.",
      "motto": "Erkennen. Analysieren. Verbessern."
    }
  ],
  "questions": [
    {
      "question": "Welche Ursache ist aufgrund des Befundes am wahrscheinlichsten?",
      "options": [
        "Ein zu geringer Biegemodul des Prothesenzahns.",
        "Ein fehlender Antagonist in der Zahnaufstellung.",
        "Eine falsche Farbe der Kunststoffbasis.",
        "Eine Kollision eines starren Gerüstanteils mit einem unerwünschten Unterschnitt."
      ],
      "correct": 3,
      "explanation": "Der starre Anteil verhindert den Einschubweg, auch wenn Klammerretention vorgesehen ist.",
      "merksatz": "Starr und retentiv funktionell unterscheiden.",
      "case": 0,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nDas fertige Modellgussgerüst erreicht die Auflagenposition nicht. Prüfspuren zeigen eine Berührung zwischen einem starren kleinen Verbinder und einer Zahnkontur im nicht ausgeblockten Bereich. Das Arbeitsmodell ist intakt.\n\n📋 Fehlerprotokoll\n\n• Befund: Unvollständiger Sitz\n\n• Prüfspur: Starrer kleiner Verbinder\n\n• Arbeitsmodell: Intakt\n\n• Freigabe: Gesperrt"
    },
    {
      "question": "Welche Korrekturentscheidung ist angemessen?",
      "options": [
        "Die Klammerzähne am Modell beliebig verkleinern.",
        "Kollision und Entwurf prüfen; nur bei erhaltener Mindestgeometrie gezielt korrigieren, sonst Neufertigung abstimmen.",
        "Das Gerüst mit großer Kraft aufdrücken.",
        "Den störenden Verbinder vollständig entfernen."
      ],
      "correct": 1,
      "explanation": "Ein erzwungener Sitz oder übermäßiger Abtrag kann Schäden verursachen; die Korrektur muss konstruktiv zulässig sein.",
      "merksatz": "Fehler beheben, Gerüstfunktion erhalten.",
      "case": 0,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nDas fertige Modellgussgerüst erreicht die Auflagenposition nicht. Prüfspuren zeigen eine Berührung zwischen einem starren kleinen Verbinder und einer Zahnkontur im nicht ausgeblockten Bereich. Das Arbeitsmodell ist intakt.\n\n📋 Fehlerprotokoll\n\n• Befund: Unvollständiger Sitz\n\n• Prüfspur: Starrer kleiner Verbinder\n\n• Arbeitsmodell: Intakt\n\n• Freigabe: Gesperrt"
    },
    {
      "question": "Wie wird derselbe Fehler künftig vermieden?",
      "options": [
        "Nur den Legierungspreis prüfen.",
        "Einschubrichtung, Ausblockung, Freiräume und starre Anteile vor Fertigungsfreigabe kontrollieren.",
        "Die Einschubrichtung nach dem Guss bestimmen.",
        "Alle Unterschnitte ohne Auswahl ausblocken."
      ],
      "correct": 1,
      "explanation": "Eine abgestimmte Vermessung und Prozesskontrolle verhindert vermeidbare Einschubkollisionen.",
      "merksatz": "Vermessung vor Fertigung.",
      "case": 0,
      "part": 3,
      "prompt": "🔍 Qualität sichern\n\nDas fertige Modellgussgerüst erreicht die Auflagenposition nicht. Prüfspuren zeigen eine Berührung zwischen einem starren kleinen Verbinder und einer Zahnkontur im nicht ausgeblockten Bereich. Das Arbeitsmodell ist intakt.\n\n📋 Fehlerprotokoll\n\n• Befund: Unvollständiger Sitz\n\n• Prüfspur: Starrer kleiner Verbinder\n\n• Arbeitsmodell: Intakt\n\n• Freigabe: Gesperrt"
    },
    {
      "question": "Welche Fehlergruppe ist naheliegend?",
      "options": [
        "Ein zu kräftig ausgeprägter Approximalkontakt eines Ersatzzahns.",
        "Falsche Kennzeichnung der Kennedy-Klasse als alleinige Ursache.",
        "Eine Störung der Formfüllung beim Guss.",
        "Eine fehlerhafte Kunststoffzahnfarbe."
      ],
      "correct": 2,
      "explanation": "Bei vollständiger Modellation kann eine unvollständige Formfüllung mit Kanälen, Temperaturführung oder anderen Gussbedingungen zusammenhängen.",
      "merksatz": "Formfüllung systematisch prüfen.",
      "case": 1,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nEin gegossenes Gerüst weist einen nicht vollständig ausgeformten dünnen Abschnitt auf. Der dokumentierte Wachsaufbau war vollständig. Bei der Überprüfung fehlen Angaben zur Gusskanalplanung und zur kontrollierten Prozessführung.\n\n📋 Fehlerprotokoll\n\n• Befund: Unvollständig ausgeformter Abschnitt\n\n• Modellation: Vollständig\n\n• Prozessdaten: Unvollständig\n\n• Freigabe: Gesperrt"
    },
    {
      "question": "Welche Maßnahme ist bei dem unvollständig ausgeformten Gussgerüst fachgerecht?",
      "options": [
        "Den unvollständigen Bereich durch Politur kaschieren.",
        "Das Gerüst ungeprüft zur Fertigstellung übergeben.",
        "Fehlende tragende Bereiche mit beliebigem Kunststoff auffüllen.",
        "Gussprozess anhand der Systemvorgaben untersuchen und ein vollständiges tragfähiges Gerüst herstellen."
      ],
      "correct": 3,
      "explanation": "Ein fehlender tragender Gerüstbereich kann die Funktion gefährden; nur eine verfahrensgerechte Lösung ist zulässig.",
      "merksatz": "Unvollständigen Guss nicht freigeben.",
      "case": 1,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nEin gegossenes Gerüst weist einen nicht vollständig ausgeformten dünnen Abschnitt auf. Der dokumentierte Wachsaufbau war vollständig. Bei der Überprüfung fehlen Angaben zur Gusskanalplanung und zur kontrollierten Prozessführung.\n\n📋 Fehlerprotokoll\n\n• Befund: Unvollständig ausgeformter Abschnitt\n\n• Modellation: Vollständig\n\n• Prozessdaten: Unvollständig\n\n• Freigabe: Gesperrt"
    },
    {
      "question": "Welche Vorbeugung ist sinnvoll?",
      "options": [
        "Jede Legierung bei derselben Temperatur verarbeiten.",
        "Modellation, Kanalsystem, Einbettung und Gussparameter gemäß Verfahren dokumentiert prüfen.",
        "Die Gussparameter bei jedem Auftrag zufällig ändern.",
        "Vor dem Guss auf alle Kontrollen verzichten."
      ],
      "correct": 1,
      "explanation": "Prozesskontrollen helfen, vermeidbare Formfüllungsfehler zu vermeiden.",
      "merksatz": "Gussprozess nachvollziehbar sichern.",
      "case": 1,
      "part": 3,
      "prompt": "🔍 Qualität sichern\n\nEin gegossenes Gerüst weist einen nicht vollständig ausgeformten dünnen Abschnitt auf. Der dokumentierte Wachsaufbau war vollständig. Bei der Überprüfung fehlen Angaben zur Gusskanalplanung und zur kontrollierten Prozessführung.\n\n📋 Fehlerprotokoll\n\n• Befund: Unvollständig ausgeformter Abschnitt\n\n• Modellation: Vollständig\n\n• Prozessdaten: Unvollständig\n\n• Freigabe: Gesperrt"
    },
    {
      "question": "Welche Ursache ist hier besonders zu untersuchen?",
      "options": [
        "Eine zu große Zahnfarbe.",
        "Eine falsche Kiefernummer ohne Bezug zur Konstruktion.",
        "Ein zu geringes Gesamtgewicht des Arbeitsmodells.",
        "Lokale Spannungsspitzen und mögliche Werkstoffermüdung am Übergang."
      ],
      "correct": 3,
      "explanation": "Kerben und abrupte Querschnittswechsel konzentrieren Spannungen, besonders bei Lastwechseln.",
      "merksatz": "Kerben können Ermüdung fördern.",
      "case": 2,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nEin Klammerarm ist nach wiederholter Benutzung nahe dem Klammerkörper gebrochen. Im fotografierten Bruchumfeld fällt ein abrupter Querschnittswechsel mit Bearbeitungsriefen auf.\n\n📋 Fehlerprotokoll\n\n• Befund: Klammerbruch\n\n• Bruchumfeld: Querschnittssprung und Riefen\n\n• Belastung: Wiederholtes Einsetzen und Abziehen\n\n• Status: Reparierbarkeit offen"
    },
    {
      "question": "Was ist vor einer Reparatur sinnvoll?",
      "options": [
        "Material, Schaden, Konstruktion und Belastungsbedingungen analysieren und eine geeignete Reparatur oder Neufertigung abstimmen.",
        "Den Bruch mit einem provisorischen Kunststofftropfen verdecken.",
        "Den verbliebenen Klammerarm wiederholt stark biegen.",
        "Die Bruchstelle unabhängig von der Legierung beliebig verschweißen."
      ],
      "correct": 0,
      "explanation": "Die Reparatur muss zur Legierung, Konstruktion und Schadensursache passen.",
      "merksatz": "Reparaturverfahren nach Werkstoff und Befund.",
      "case": 2,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nEin Klammerarm ist nach wiederholter Benutzung nahe dem Klammerkörper gebrochen. Im fotografierten Bruchumfeld fällt ein abrupter Querschnittswechsel mit Bearbeitungsriefen auf.\n\n📋 Fehlerprotokoll\n\n• Befund: Klammerbruch\n\n• Bruchumfeld: Querschnittssprung und Riefen\n\n• Belastung: Wiederholtes Einsetzen und Abziehen\n\n• Status: Reparierbarkeit offen"
    },
    {
      "question": "Wie reduzierst du konstruktive Wiederholungsrisiken?",
      "options": [
        "Geeignete Querschnitte und gerundete Übergänge vorsehen sowie Bearbeitungskerben vermeiden.",
        "Den Arm am Übergang zusätzlich einkerben.",
        "Klammerlänge ohne Rücksicht auf die Funktion verkürzen.",
        "Jede Klammer aus demselben Querschnitt gestalten."
      ],
      "correct": 0,
      "explanation": "Eine angepasste Geometrie und geeignete Oberfläche vermindern unnötige Spannungsspitzen.",
      "merksatz": "Übergänge ermüdungsgerecht gestalten.",
      "case": 2,
      "part": 3,
      "prompt": "🔍 Qualität sichern\n\nEin Klammerarm ist nach wiederholter Benutzung nahe dem Klammerkörper gebrochen. Im fotografierten Bruchumfeld fällt ein abrupter Querschnittswechsel mit Bearbeitungsriefen auf.\n\n📋 Fehlerprotokoll\n\n• Befund: Klammerbruch\n\n• Bruchumfeld: Querschnittssprung und Riefen\n\n• Belastung: Wiederholtes Einsetzen und Abziehen\n\n• Status: Reparierbarkeit offen"
    },
    {
      "question": "Welcher technische Zusammenhang ist besonders wahrscheinlich?",
      "options": [
        "Der Metallquerschnitt bestimmt allein den Kunststoffverbund.",
        "Die Farbe des großen Verbinders verursacht die Ablösung.",
        "Die mechanische Verankerung der Basis im betroffenen Bereich ist unzureichend.",
        "Die Kieferrelation ist in jedem Fall die einzige Ursache."
      ],
      "correct": 2,
      "explanation": "Fehlende Umschließung kann den mechanischen Verbund schwächen; weitere Belastungsursachen müssen geprüft werden.",
      "merksatz": "Retention muss wirksam eingebunden sein.",
      "case": 3,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nBei einer Teilprothese hat sich Kunststoff lokal vom Gerüst gelöst. Die Retentionsstruktur ist in diesem Bereich teilweise nicht von Kunststoff umschlossen. Eine klinische Kontrolle ist zur weiteren Abstimmung vorgesehen.\n\n📋 Fehlerprotokoll\n\n• Befund: Lokale Ablösung\n\n• Gerüstretention: Teilweise unumschlossen\n\n• Basis: Reparaturbedürftig\n\n• Freigabe: Zurückgestellt"
    },
    {
      "question": "Wie gehst du bei der Instandsetzung vor?",
      "options": [
        "Den gesamten Metallverbinder zur besseren Haftung entfernen.",
        "Den Sattel ohne Auftrag neu ausdehnen.",
        "Gerüst und Retention kontrollieren, Ursache beheben und geeigneten Kunststoff nach Verfahrensvorgaben verarbeiten.",
        "Ausschließlich einen dünnen Kunststofffilm auftragen."
      ],
      "correct": 2,
      "explanation": "Die Reparatur muss den tragfähigen, reinigungsfähigen Verbund wiederherstellen und zum Auftrag passen.",
      "merksatz": "Verbund an der Ursache sichern.",
      "case": 3,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nBei einer Teilprothese hat sich Kunststoff lokal vom Gerüst gelöst. Die Retentionsstruktur ist in diesem Bereich teilweise nicht von Kunststoff umschlossen. Eine klinische Kontrolle ist zur weiteren Abstimmung vorgesehen.\n\n📋 Fehlerprotokoll\n\n• Befund: Lokale Ablösung\n\n• Gerüstretention: Teilweise unumschlossen\n\n• Basis: Reparaturbedürftig\n\n• Freigabe: Zurückgestellt"
    },
    {
      "question": "Welche Abschlusskontrolle ist notwendig?",
      "options": [
        "Verbund, Übergänge, Passung, Oberfläche und Funktion prüfen und Befunde dokumentieren.",
        "Nur kontrollieren, dass die Ablösung optisch verdeckt ist.",
        "Nur das Datum notieren.",
        "Den Werkstoff ohne Prüfung als allgemein kompatibel bezeichnen."
      ],
      "correct": 0,
      "explanation": "Eine beseitigte Sichtlücke bestätigt noch keine mechanische und funktionelle Eignung.",
      "merksatz": "Reparatur vollständig beurteilen.",
      "case": 3,
      "part": 3,
      "prompt": "🔍 Qualität sichern\n\nBei einer Teilprothese hat sich Kunststoff lokal vom Gerüst gelöst. Die Retentionsstruktur ist in diesem Bereich teilweise nicht von Kunststoff umschlossen. Eine klinische Kontrolle ist zur weiteren Abstimmung vorgesehen.\n\n📋 Fehlerprotokoll\n\n• Befund: Lokale Ablösung\n\n• Gerüstretention: Teilweise unumschlossen\n\n• Basis: Reparaturbedürftig\n\n• Freigabe: Zurückgestellt"
    },
    {
      "question": "Welche Fehlerursache ist gezielt zu untersuchen?",
      "options": [
        "Prozessbedingte Verformung durch nicht eingehaltene Nachbehandlungs- und Trennbedingungen.",
        "Eine als solche falsche Verwendung digitaler Vermessung.",
        "Ausschließlich eine unpassende Kunststoffzahnfarbe.",
        "Eine zu kleine Schrift im Konstruktionsprogramm."
      ],
      "correct": 0,
      "explanation": "Abweichende Nachbehandlung und Trennreihenfolge können Spannungszustand und Geometrie beeinflussen.",
      "merksatz": "Nachbehandlung kann Passung beeinflussen.",
      "case": 4,
      "part": 1,
      "prompt": "🔍 Fehler erkennen und analysieren\n\nEin additiv gefertigtes Gerüst passt vor der vorgesehenen abschließenden Prüfung nicht auf das unveränderte Referenzmodell. Die Dokumentation zeigt eine Abweichung von der systembezogenen Reihenfolge der Nachbehandlung und Stützstrukturentfernung.\n\n📋 Fehlerprotokoll\n\n• Verfahren: Additive Metallfertigung\n\n• Befund: Passungsabweichung\n\n• Referenzmodell: Kontrolliert\n\n• Protokoll: Nachbehandlung abweichend"
    },
    {
      "question": "Was ist vor weiteren Korrekturen sinnvoll?",
      "options": [
        "Alle Auflagen ohne Prüfung entfernen.",
        "Entwurf, Sollgeometrie und Prozessprotokoll vergleichen und eine verfahrensgerechte Lösung abstimmen.",
        "Gerüst gewaltsam auf das Referenzmodell biegen.",
        "Das Referenzmodell passend beschleifen."
      ],
      "correct": 1,
      "explanation": "Die Referenz muss erhalten bleiben; ein verformtes Gerüst darf nicht unkontrolliert angepasst werden.",
      "merksatz": "Die richtige Referenz bleibt unverändert.",
      "case": 4,
      "part": 2,
      "prompt": "🔍 Korrektur beurteilen\n\nEin additiv gefertigtes Gerüst passt vor der vorgesehenen abschließenden Prüfung nicht auf das unveränderte Referenzmodell. Die Dokumentation zeigt eine Abweichung von der systembezogenen Reihenfolge der Nachbehandlung und Stützstrukturentfernung.\n\n📋 Fehlerprotokoll\n\n• Verfahren: Additive Metallfertigung\n\n• Befund: Passungsabweichung\n\n• Referenzmodell: Kontrolliert\n\n• Protokoll: Nachbehandlung abweichend"
    },
    {
      "question": "Welche Prozessverbesserung vermeidet Wiederholung?",
      "options": [
        "Die Prüfung nach Stützstrukturentfernung grundsätzlich auslassen.",
        "Nur die Druckdauer aufzeichnen.",
        "Eine freigegebene verfahrensgerechte Prozessfolge und dokumentierte Zwischen- und Endkontrollen.",
        "Bei jedem Auftrag die Nachbehandlung frei variieren."
      ],
      "correct": 2,
      "explanation": "Digitale Fertigung erfordert kontrollierte Prozessschritte und Qualitätsprüfungen.",
      "merksatz": "Digitale und analoge Prozesse kontrollieren.",
      "case": 4,
      "part": 3,
      "prompt": "🔍 Qualität sichern\n\nEin additiv gefertigtes Gerüst passt vor der vorgesehenen abschließenden Prüfung nicht auf das unveränderte Referenzmodell. Die Dokumentation zeigt eine Abweichung von der systembezogenen Reihenfolge der Nachbehandlung und Stützstrukturentfernung.\n\n📋 Fehlerprotokoll\n\n• Verfahren: Additive Metallfertigung\n\n• Befund: Passungsabweichung\n\n• Referenzmodell: Kontrolliert\n\n• Protokoll: Nachbehandlung abweichend"
    }
  ],
  "intro": "LF 6 – Definitive partielle Prothesen herstellen\n\nVom Fehler zur fachgerechten Lösung.\n\nAnalysiere realistische Fehlersituationen aus dem Dentallabor. Erkenne Qualitätsmängel, beurteile mögliche Fehlerursachen und entscheide, welche Maßnahmen zur Korrektur und Fehlervermeidung geeignet sind.\n\n5\n\nFehlerfälle\n\n15\n\nTeilaufgaben\n\n15\n\nErreichbare Punkte\n\n📋 So ist dein Training aufgebaut\n\n01 – Fehler erkennen und analysieren\n\nBeurteile den Qualitätsmangel und seine wahrscheinliche Ursache.\n\n02 – Korrektur beurteilen\n\nEntscheide über eine geeignete Maßnahme zur Korrektur.\n\n03 – Qualität sichern\n\nWähle eine geeignete Kontroll- oder Vorbeugemaßnahme.\n\n💡 Hinweise zur Bearbeitung\n\n✓ Lies jede Fehlersituation aufmerksam durch.\n\n✓ Berücksichtige die angegebenen Werkstoffe und Fertigungsverfahren.\n\n✓ Unterscheide zwischen Fehlerbild, Fehlerursache und Korrekturmaßnahme.\n\n✓ Beachte die werkstoffbezogenen und fertigungstechnischen Anforderungen.\n\n✓ Wähle jeweils die fachlich zutreffendste Antwort aus.\n\nNach Abschluss deines Trainings erhältst du die richtigen Lösungen mit ausführlichen fachlichen Erklärungen und einprägsamen Merksätzen.\n\nErkennen. Analysieren. Verbessern.\n\nDein Wissen. Dein Handwerk. Deine Kompetenz."
};
