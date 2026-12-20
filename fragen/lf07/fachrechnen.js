window.TRAININGS = window.TRAININGS || {};
window.TRAININGS["lf7-rechnen"] = {
  "title": "LF 7 – Fachrechnen",
  "topics": [
    {
      "title": "Flächenbelastung und Druck",
      "situation": "In idealisierten Prüfmodellen wird eine Kraft gleichmäßig verteilt. Reale Prothesenlager haben unterschiedliche Belastungsverteilungen.",
      "motto": "Druck = Kraft durch Fläche.",
      "count": 2,
      "task": "01 – Mittlerer Auflagedruck\n02 – Auflagefläche umrechnen"
    },
    {
      "title": "Hebelwirkung und Stabilität",
      "situation": "Ein vereinfachtes Hebelmodell veranschaulicht Kippmomente bei der Seitenzahnstellung. Die Zahlen sind keine klinischen Belastungsgrenzen.",
      "motto": "M = F × l.",
      "count": 2,
      "task": "03 – Moment an einer Kippachse\n04 – Verminderung des Kippmoments"
    },
    {
      "title": "Kunststoffbedarf und Mischungsverhältnis",
      "situation": "Fiktive Übungsangaben zur Mengenaufteilung; für reale Verarbeitung gelten ausschließlich die Produktvorgaben.",
      "motto": "Komponenten rechnerisch aufteilen.",
      "count": 2,
      "task": "05 – Mischungsanteile nach Masse\n06 – Materialreserve"
    },
    {
      "title": "Maßänderung und Zahnaufstellung",
      "situation": "Die Aufgaben behandeln vereinfachte geometrische Größen und keine verbindliche klinische Konstruktionsvorgabe.",
      "motto": "Maße in Millimetern kontrollieren.",
      "count": 2,
      "task": "07 – Lineare Maßabnahme\n08 – Platzangebot im Zahnsegment"
    },
    {
      "title": "Material- und Zeitkalkulation",
      "situation": "Alle Preise und Zeiten sind fiktive Netto-Übungsdaten, ohne weitere Zuschläge.",
      "motto": "Einheitspreis und Arbeitszeit richtig umrechnen.",
      "count": 2,
      "task": "09 – Basismaterialkosten\n10 – Aufstellungs- und Materialkosten"
    }
  ],
  "questions": [
    {
      "question": "Welcher rechnerische mittlere Druck entsteht?",
      "options": [
        "0,84 N/mm²",
        "3,33 N/mm²",
        "23520 N/mm²",
        "0,30 N/mm²"
      ],
      "correct": 3,
      "explanation": "Die mittlere Flächenbelastung folgt aus Kraft geteilt durch Fläche.",
      "merksatz": "p = F / A.",
      "title": "Mittlerer Auflagedruck",
      "situation": "Eine Prüfkraft von 84 N wird im vereinfachten Modell gleichmäßig auf eine Fläche von 280 mm² verteilt.",
      "details": [
        [
          "Kraft",
          "84 N"
        ],
        [
          "Fläche",
          "280 mm²"
        ]
      ],
      "rounding": "2 Nachkommastellen",
      "rechenweg": "1. p = F / A\n2. 84 / 280 = 0,30 N/mm²",
      "topic": 0,
      "first": true
    },
    {
      "question": "Wie groß ist der mittlere Druck in N/mm²?",
      "options": [
        "8,00 N/mm²",
        "0,08 N/mm²",
        "0,008 N/mm²",
        "0,80 N/mm²"
      ],
      "correct": 1,
      "explanation": "Bei Flächeneinheiten gilt 1 cm² = 100 mm².",
      "merksatz": "Längenumrechnung bei Flächen quadrieren.",
      "title": "Auflagefläche umrechnen",
      "situation": "Eine idealisierte Fläche des Prothesenlagers wird mit 12 cm² angegeben. Eine Prüfkraft von 96 N wirkt gleichmäßig darauf.",
      "details": [
        [
          "Fläche",
          "12 cm²"
        ],
        [
          "Kraft",
          "96 N"
        ]
      ],
      "rounding": "2 Nachkommastellen",
      "rechenweg": "1. 12 cm² = 1200 mm²\n2. 96 / 1200 = 0,08 N/mm²",
      "topic": 0,
      "first": false
    },
    {
      "question": "Welches Moment wirkt rechnerisch?",
      "options": [
        "5,625 Nmm",
        "360 Nmm",
        "53 Nmm",
        "360 Nm"
      ],
      "correct": 1,
      "explanation": "Das Moment entspricht dem Produkt aus Kraft und senkrechtem Hebelarm.",
      "merksatz": "Die Längeneinheit bestimmt die Momenteinheit.",
      "title": "Moment an einer Kippachse",
      "situation": "Eine Kraft wirkt mit senkrechtem Abstand zur angenommenen Kippachse.",
      "details": [
        [
          "Kraft",
          "45 N"
        ],
        [
          "Hebelarm",
          "8 mm"
        ]
      ],
      "rounding": "Ganze Nmm",
      "rechenweg": "1. M = F × l\n2. 45 × 8 = 360 Nmm",
      "topic": 1,
      "first": true
    },
    {
      "question": "Um wie viel Prozent sinkt das rechnerische Moment?",
      "options": [
        "25 %",
        "60 %",
        "40 %",
        "4 %"
      ],
      "correct": 2,
      "explanation": "Die prozentuale Abnahme bezieht sich auf den ursprünglichen Wert.",
      "merksatz": "Differenz durch Ausgangswert.",
      "title": "Verminderung des Kippmoments",
      "situation": "Bei unveränderter Prüfkraft wird der senkrechte Hebelarm im Modell von 10 mm auf 6 mm reduziert.",
      "details": [
        [
          "Alter Hebelarm",
          "10 mm"
        ],
        [
          "Neuer Hebelarm",
          "6 mm"
        ],
        [
          "Kraft",
          "50 N"
        ]
      ],
      "rounding": "Ganze Prozent",
      "rechenweg": "1. M alt = 50 × 10 = 500 Nmm\n2. M neu = 50 × 6 = 300 Nmm\n3. (500 − 300) / 500 × 100 = 40 %",
      "topic": 1,
      "first": false
    },
    {
      "question": "Welche Massen gehören rechnerisch zu Polymer und Monomer?",
      "options": [
        "7 g und 21 g",
        "21 g und 7 g",
        "14 g und 14 g",
        "24 g und 4 g"
      ],
      "correct": 1,
      "explanation": "Ein Massenverhältnis wird über die Summe der Verhältnisanteile berechnet. Es ist keine Herstellervorgabe.",
      "merksatz": "Gesamtmasse durch Summe der Anteile.",
      "title": "Mischungsanteile nach Masse",
      "situation": "Für eine reine Rechenübung ist ein Verhältnis Polymer zu Monomer von 3 : 1 nach Masse vorgegeben. Die Gesamtmasse beträgt 28 g.",
      "details": [
        [
          "Verhältnis Polymer:Monomer",
          "3:1"
        ],
        [
          "Gesamtmasse",
          "28 g"
        ]
      ],
      "rounding": "Ganze Gramm",
      "rechenweg": "1. 3 + 1 = 4 Teile\n2. 28 / 4 = 7 g je Teil\n3. 3 × 7 = 21 g Polymer, 1 × 7 = 7 g Monomer",
      "topic": 2,
      "first": true
    },
    {
      "question": "Wie viel Material wird kalkuliert?",
      "options": [
        "43,70 g",
        "40,85 g",
        "32,30 g",
        "38,15 g"
      ],
      "correct": 0,
      "explanation": "Der Zuschlag bezieht sich auf den gesamten Grundbedarf.",
      "merksatz": "Grundbedarf × Zuschlagsfaktor.",
      "title": "Materialreserve",
      "situation": "Für zwei Basen werden im Übungsauftrag je 19 g Material kalkuliert. Auf den gesamten Grundbedarf werden 15 % Reserve gerechnet.",
      "details": [
        [
          "Anzahl",
          "2"
        ],
        [
          "Grundbedarf pro Basis",
          "19 g"
        ],
        [
          "Reserve",
          "15 %"
        ]
      ],
      "rounding": "2 Nachkommastellen",
      "rechenweg": "1. 2 × 19 = 38 g\n2. 38 × 1,15 = 43,70 g",
      "topic": 2,
      "first": false
    },
    {
      "question": "Welche Länge ergibt sich rechnerisch danach?",
      "options": [
        "69,96 mm",
        "69,40 mm",
        "69,58 mm",
        "70,42 mm"
      ],
      "correct": 2,
      "explanation": "Im idealisierten linearen Modell wird die Ausgangslänge mit dem Restfaktor multipliziert.",
      "merksatz": "Abnahme: Faktor kleiner eins.",
      "title": "Lineare Maßabnahme",
      "situation": "Ein frei schrumpfender fiktiver Kunststoffprüfkörper ist vor der Verarbeitung 70,00 mm lang. Die lineare Abnahme beträgt in der Übung 0,6 %.",
      "details": [
        [
          "Anfangslänge",
          "70,00 mm"
        ],
        [
          "Abnahme",
          "0,6 %"
        ]
      ],
      "rounding": "2 Nachkommastellen",
      "rechenweg": "1. 0,6 % = 0,006\n2. 70 × (1 − 0,006) = 69,58 mm",
      "topic": 3,
      "first": true
    },
    {
      "question": "Welche rechnerische Längendifferenz ergibt sich?",
      "options": [
        "1,7 mm",
        "2,7 mm",
        "0,7 mm",
        "57,3 mm"
      ],
      "correct": 0,
      "explanation": "Die Differenz zeigt nur den rechnerisch verbleibenden Platz. Daraus folgt noch keine klinische Aufstellungsvorgabe.",
      "merksatz": "Platzangebot minus Bedarf.",
      "title": "Platzangebot im Zahnsegment",
      "situation": "Für ein festgelegtes Segment stehen auf dem Übungsmodell 29,5 mm zur Verfügung. Drei vorgeschlagene Zähne benötigen zusammen 27,8 mm gemessene Zahnbreite.",
      "details": [
        [
          "Verfügbare Länge",
          "29,5 mm"
        ],
        [
          "Benötigte Länge",
          "27,8 mm"
        ]
      ],
      "rounding": "1 Nachkommastelle",
      "rechenweg": "1. 29,5 − 27,8 = 1,7 mm",
      "topic": 3,
      "first": false
    },
    {
      "question": "Wie hoch sind die angesetzten Materialkosten?",
      "options": [
        "4,20 €",
        "50,40 €",
        "3,50 €",
        "5,04 €"
      ],
      "correct": 3,
      "explanation": "Der Verbrauch wird mit dem Einheitspreis multipliziert.",
      "merksatz": "Grammverbrauch × Euro pro Gramm.",
      "title": "Basismaterialkosten",
      "situation": "Eine Packung mit 1000 g Basismaterial kostet 120,00 €. Für ein Rechenbeispiel werden 42 g angesetzt.",
      "details": [
        [
          "Packungsmasse",
          "1000 g"
        ],
        [
          "Preis",
          "120,00 €"
        ],
        [
          "Verbrauch",
          "42 g"
        ]
      ],
      "rounding": "2 Nachkommastellen",
      "rechenweg": "1. 120 / 1000 = 0,12 €/g\n2. 42 × 0,12 = 5,04 €",
      "topic": 4,
      "first": true
    },
    {
      "question": "Wie hoch ist die rechnerische Summe?",
      "options": [
        "108,40 €",
        "92,40 €",
        "103,40 €",
        "80,00 €"
      ],
      "correct": 0,
      "explanation": "Die Zeit wird in Stunden umgerechnet; die Materialkosten werden anschließend addiert.",
      "merksatz": "Arbeitskosten plus Materialkosten.",
      "title": "Aufstellungs- und Materialkosten",
      "situation": "Für eine Wachsaufstellung werden in der Übung 75 Minuten Arbeitszeit und 28,40 € Materialkosten angesetzt. Der Stundensatz beträgt 64,00 €.",
      "details": [
        [
          "Zeit",
          "75 min"
        ],
        [
          "Stundensatz",
          "64 €/h"
        ],
        [
          "Material",
          "28,40 €"
        ]
      ],
      "rounding": "2 Nachkommastellen",
      "rechenweg": "1. 75 / 60 = 1,25 h\n2. 1,25 × 64 = 80,00 €\n3. 80,00 + 28,40 = 108,40 €",
      "topic": 4,
      "first": false
    }
  ]
};
