window.TRAININGS = window.TRAININGS || {};
window.TRAININGS["lf9-rechnen"] = {
  "title": "LF 9 – Fachrechnen",
  "topics": [
    {
      "title": "Wärmeausdehnung und WAK",
      "situation": "Vereinfachte Übungsmodelle mit konstantem linearem WAK. Dies sind keine Brennparameter oder Herstellervorgaben.",
      "motto": "Längenänderung = WAK × Länge × Temperaturdifferenz.",
      "count": 2,
      "task": "01 – Thermische Längenänderung\n02 – WAK-Differenz"
    },
    {
      "title": "Gerüst- und Verblendstärke",
      "situation": "Reine geometrische Übungsmaße; konkrete Mindestwerte sind dem freigegebenen Werkstoffsystem zu entnehmen.",
      "motto": "Platzangebot und Mindestwerte abgleichen.",
      "count": 2,
      "task": "03 – Verbleibender Verblendplatz\n04 – Restgerüst nach Nacharbeit"
    },
    {
      "title": "Schrumpfung und Maße",
      "situation": "Vereinfachte lineare Schrumpfungsaufgaben mit frei verformbaren Prüfkörpern. Keine realen Keramikschichtvorgaben.",
      "motto": "Maßänderung als Prozentfaktor.",
      "count": 2,
      "task": "05 – Lineares Endmaß\n06 – Ausgangsmaß bestimmen"
    },
    {
      "title": "Materialbedarf und Mischungsverhältnis",
      "situation": "Fiktive Mengenaufteilungen nach Masse. Sie ersetzen keine Hersteller-Rezeptur.",
      "motto": "Anteile und Bedarf nachvollziehbar berechnen.",
      "count": 2,
      "task": "07 – Schichtmassen aufteilen\n08 – Materialreserve für drei Kronen"
    },
    {
      "title": "Brenn- und Arbeitskosten",
      "situation": "Fiktive Verbrauchs- und Zeitkalkulationen, ohne weitere Zuschläge. Ein realer Ofen nimmt nicht durchgehend seine Nennleistung auf.",
      "motto": "Zeit und Einheiten richtig umrechnen.",
      "count": 2,
      "task": "09 – Energie eines Übungsbrands\n10 – Fertigungskalkulation"
    }
  ],
  "questions": [
    {
      "question": "Welche lineare Längenzunahme ergibt sich?",
      "options": [
        "0,014 mm",
        "0,028 mm",
        "2,800 mm",
        "0,280 mm"
      ],
      "correct": 3,
      "explanation": "Die Rechnung setzt konstanten WAK und freie Ausdehnung voraus.",
      "merksatz": "WAK in 1/K einsetzen.",
      "title": "Thermische Längenänderung",
      "situation": "Ein idealisiert frei expandierender Metallprüfkörper ist 40,00 mm lang. Sein WAK beträgt im Modell 14 × 10^-6 K^-1.",
      "details": [
        [
          "Anfangslänge",
          "40,00 mm"
        ],
        [
          "WAK",
          "14 × 10^-6 K^-1"
        ],
        [
          "Temperaturzunahme",
          "500 K"
        ]
      ],
      "rounding": "3 Nachkommastellen",
      "rechenweg": "1. Längenänderung = WAK × L × Temperaturänderung\n2. 14 × 0,000001 × 40 × 500 = 0,280 mm",
      "topic": 0,
      "first": true
    },
    {
      "question": "Wie groß ist die Differenz der freien Längenabnahmen?",
      "options": [
        "0,012 mm",
        "0,120 mm",
        "0,001 mm",
        "0,324 mm"
      ],
      "correct": 0,
      "explanation": "Die Differenz freier Maßänderungen ist nicht direkt die tatsächliche Spannung einer gebundenen Krone.",
      "merksatz": "WAK-Differenz mal Länge mal Temperaturdifferenz.",
      "title": "WAK-Differenz",
      "situation": "Zwei fiktive Materialien haben lineare WAK-Werte von 14,0 und 13,0 × 10^-6 K^-1. Beide freien Prüfstäbe sind 30 mm lang und werden um 400 K abgekühlt.",
      "details": [
        [
          "WAK A",
          "14,0 × 10^-6 K^-1"
        ],
        [
          "WAK B",
          "13,0 × 10^-6 K^-1"
        ],
        [
          "Länge",
          "30 mm"
        ],
        [
          "Temperaturabnahme",
          "400 K"
        ]
      ],
      "rounding": "3 Nachkommastellen",
      "rechenweg": "1. WAK-Differenz = (14 − 13) × 10^-6 = 0,000001 K^-1\n2. 0,000001 × 30 × 400 = 0,012 mm",
      "topic": 0,
      "first": false
    },
    {
      "question": "Wie viel Platz bleibt rechnerisch für die Verblendung?",
      "options": [
        "1,18 mm",
        "1,02 mm",
        "2,30 mm",
        "1,10 mm"
      ],
      "correct": 3,
      "explanation": "Der Zementspalt und die Gerüstwand werden vom Gesamtmaß abgezogen.",
      "merksatz": "Gesamtmaß minus Spalt minus Gerüst.",
      "title": "Verbleibender Verblendplatz",
      "situation": "In einer vereinfachten Schnittmessung beträgt der Abstand zwischen Stumpf und geplanter Außenkontur 1,70 mm. Der Zementspalt ist 0,08 mm, das Gerüst 0,52 mm dick.",
      "details": [
        [
          "Gesamt",
          "1,70 mm"
        ],
        [
          "Spalt",
          "0,08 mm"
        ],
        [
          "Gerüst",
          "0,52 mm"
        ]
      ],
      "rounding": "2 Nachkommastellen",
      "rechenweg": "1. 1,70 − 0,08 − 0,52 = 1,10 mm",
      "topic": 1,
      "first": true
    },
    {
      "question": "Wie groß ist die rechnerische Reserve über der Übungsuntergrenze?",
      "options": [
        "0,12 mm",
        "0,53 mm",
        "0,03 mm",
        "0,21 mm"
      ],
      "correct": 2,
      "explanation": "Die verbleibende Wand wird erst ermittelt und dann mit dem vorgegebenen Übungswert verglichen.",
      "merksatz": "Restwand minus Mindestmaß.",
      "title": "Restgerüst nach Nacharbeit",
      "situation": "Ein Gerüstquerschnitt misst in einer Übung zunächst 0,62 mm. Durch Bearbeitung werden an dieser Stelle 0,09 mm entfernt. Die fiktive Übungsuntergrenze beträgt 0,50 mm.",
      "details": [
        [
          "Ausgangswert",
          "0,62 mm"
        ],
        [
          "Abtrag",
          "0,09 mm"
        ],
        [
          "Übungsuntergrenze",
          "0,50 mm"
        ]
      ],
      "rounding": "2 Nachkommastellen",
      "rechenweg": "1. Restwand = 0,62 − 0,09 = 0,53 mm\n2. Reserve = 0,53 − 0,50 = 0,03 mm",
      "topic": 1,
      "first": false
    },
    {
      "question": "Welches rechnerische Endmaß ergibt sich?",
      "options": [
        "11,90 mm",
        "10,80 mm",
        "13,20 mm",
        "10,00 mm"
      ],
      "correct": 1,
      "explanation": "Eine lineare Abnahme wird mit dem Restfaktor berechnet.",
      "merksatz": "Bei Abnahme mit kleinerem Faktor multiplizieren.",
      "title": "Lineares Endmaß",
      "situation": "Ein idealisierter ungebrannter Keramikprüfkörper ist 12,00 mm breit. Für die Übung wird 10 % freie lineare Schrumpfung angenommen.",
      "details": [
        [
          "Ausgangsmaß",
          "12,00 mm"
        ],
        [
          "Schrumpfung",
          "10 %"
        ]
      ],
      "rounding": "2 Nachkommastellen",
      "rechenweg": "1. Restfaktor = 1 − 0,10 = 0,90\n2. 12,00 × 0,90 = 10,80 mm",
      "topic": 2,
      "first": true
    },
    {
      "question": "Welches Ausgangsmaß ist rechnerisch nötig?",
      "options": [
        "10,00 mm",
        "9,94 mm",
        "11,50 mm",
        "8,46 mm"
      ],
      "correct": 0,
      "explanation": "Bei gegebenem Endmaß wird durch den Restfaktor dividiert. Eine reale Schichtung verhält sich komplexer.",
      "merksatz": "Zielmaß durch Restfaktor.",
      "title": "Ausgangsmaß bestimmen",
      "situation": "Ein frei schrumpfender fiktiver Prüfkörper soll bei 8 % linearer Abnahme eine Endbreite von 9,20 mm erreichen.",
      "details": [
        [
          "Endmaß",
          "9,20 mm"
        ],
        [
          "Schrumpfung",
          "8 %"
        ]
      ],
      "rounding": "2 Nachkommastellen",
      "rechenweg": "1. Restfaktor = 0,92\n2. 9,20 / 0,92 = 10,00 mm",
      "topic": 2,
      "first": false
    },
    {
      "question": "Wie groß sind die beiden Massen?",
      "options": [
        "0,60 g und 1,80 g",
        "1,80 g und 0,60 g",
        "1,20 g und 1,20 g",
        "2,00 g und 0,40 g"
      ],
      "correct": 1,
      "explanation": "Verhältnismengen werden über die Summe der Anteile berechnet.",
      "merksatz": "Gesamtmasse durch Gesamtteile.",
      "title": "Schichtmassen aufteilen",
      "situation": "Für eine reine Rechenübung werden 2,40 g Material im Verhältnis 3 : 1 auf Dentin- und Effektmasse aufgeteilt.",
      "details": [
        [
          "Gesamtmasse",
          "2,40 g"
        ],
        [
          "Verhältnis Dentin:Effekt",
          "3:1"
        ]
      ],
      "rounding": "2 Nachkommastellen",
      "rechenweg": "1. 3 + 1 = 4 Teile\n2. 2,40 / 4 = 0,60 g je Teil\n3. Dentin = 1,80 g, Effekt = 0,60 g",
      "topic": 3,
      "first": true
    },
    {
      "question": "Welcher rechnerische Materialbedarf einschließlich Reserve entsteht?",
      "options": [
        "3,60 g",
        "6,00 g",
        "5,40 g",
        "4,70 g"
      ],
      "correct": 2,
      "explanation": "Der Zuschlag bezieht sich auf den gesamten Grundbedarf.",
      "merksatz": "Grundbedarf mit Zuschlagsfaktor.",
      "title": "Materialreserve für drei Kronen",
      "situation": "Für drei Übungskronen werden je 1,50 g Verblendmaterial angesetzt. Auf den gesamten Grundbedarf kommen 20 % Reserve.",
      "details": [
        [
          "Anzahl",
          "3"
        ],
        [
          "Material je Krone",
          "1,50 g"
        ],
        [
          "Reserve",
          "20 %"
        ]
      ],
      "rounding": "2 Nachkommastellen",
      "rechenweg": "1. 3 × 1,50 = 4,50 g\n2. 4,50 × 1,20 = 5,40 g",
      "topic": 3,
      "first": false
    },
    {
      "question": "Welche rechnerischen Stromkosten entstehen?",
      "options": [
        "19,44 €",
        "0,32 €",
        "0,90 €",
        "0,43 €"
      ],
      "correct": 1,
      "explanation": "Elektrische Energie ist Leistung mal Zeit; Kosten folgen aus dem Energiepreis.",
      "merksatz": "kW mal Stunden ergibt kWh.",
      "title": "Energie eines Übungsbrands",
      "situation": "Für eine vereinfachte Rechnung wird eine mittlere elektrische Leistungsaufnahme von 1,2 kW für 45 min angenommen. Der Strompreis beträgt 0,36 €/kWh.",
      "details": [
        [
          "Mittlere Leistung",
          "1,2 kW"
        ],
        [
          "Dauer",
          "45 min"
        ],
        [
          "Preis",
          "0,36 €/kWh"
        ]
      ],
      "rounding": "2 Nachkommastellen",
      "rechenweg": "1. 45 / 60 = 0,75 h\n2. Energie = 1,2 × 0,75 = 0,90 kWh\n3. 0,90 × 0,36 = 0,324 € ≈ 0,32 €",
      "topic": 4,
      "first": true
    },
    {
      "question": "Wie hoch ist die Summe aus Arbeits- und Materialkosten?",
      "options": [
        "120,50 €",
        "131,83 €",
        "102,00 €",
        "90,50 €"
      ],
      "correct": 0,
      "explanation": "Die Arbeitszeit wird in Stunden umgerechnet; Materialkosten werden addiert.",
      "merksatz": "Arbeitszeit × Stundensatz plus Material.",
      "title": "Fertigungskalkulation",
      "situation": "Für eine Übungskrone sind 85 min Arbeitszeit, 72 €/h kalkulatorischer Stundensatz und 18,50 € Materialkosten gegeben.",
      "details": [
        [
          "Arbeitszeit",
          "85 min"
        ],
        [
          "Stundensatz",
          "72 €/h"
        ],
        [
          "Material",
          "18,50 €"
        ]
      ],
      "rounding": "2 Nachkommastellen",
      "rechenweg": "1. 85 / 60 × 72 = 102,00 €\n2. 102,00 + 18,50 = 120,50 €",
      "topic": 4,
      "first": false
    }
  ]
};
