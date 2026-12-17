window.TRAININGS = window.TRAININGS || {};
window.TRAININGS["lf2-rechnen"] = {
  "title": "LF 2 – Fachrechnen",
  "questions": [
    {
      "question": "Wie viel Wasser wird benötigt?",
      "options": [
        "40 ml",
        "45 ml",
        "50 ml",
        "55 ml"
      ],
      "correct": 1,
      "explanation": "Die Wassermenge steigt proportional zur Pulvermenge.",
      "merksatz": "Herstellerangaben beachten.",
      "topic": 0,
      "first": true,
      "title": "Wassermenge berechnen",
      "situation": "Für die Modellmontage werden 180 g Montagegips nach Herstellervorgabe angemischt.",
      "details": [
        [
          "Montagegips",
          "180 g"
        ],
        [
          "Wasserbedarf je 100 g",
          "25 ml"
        ]
      ],
      "rounding": "Gib das Ergebnis in ganzen Millilitern an.",
      "rechenweg": "1. Mischungsverhältnis: 25 / 100 = 0,25 ml/g\n2. Wassermenge: 180 × 0,25 = 45 ml"
    },
    {
      "question": "Wie viel Gips kann damit angemischt werden?",
      "options": [
        "280 g",
        "320 g",
        "340 g",
        "300 g"
      ],
      "correct": 3,
      "explanation": "Die Formel nach der Pulvermenge umstellen.",
      "merksatz": "Einheiten beachten.",
      "topic": 0,
      "first": false,
      "title": "Gipsmenge berechnen",
      "situation": "Für eine Modellmontage stehen 84 ml Anmischwasser zur Verfügung.",
      "details": [
        [
          "Wassermenge",
          "84 ml"
        ],
        [
          "Wasserbedarf je 100 g Gips",
          "28 ml"
        ]
      ],
      "rounding": "Gib das Ergebnis in ganzen Gramm an.",
      "rechenweg": "1. Pulvermenge je ml: 100 / 28 g\n2. Gipsmenge: 84 × 100 / 28 = 300 g"
    },
    {
      "question": "Um wie viel nimmt die Länge zu?",
      "options": [
        "0,040 mm",
        "0,080 mm",
        "0,004 mm",
        "0,400 mm"
      ],
      "correct": 0,
      "explanation": "Auch geringe Expansionen sind messbar.",
      "merksatz": "Prozent durch 100 teilen.",
      "topic": 1,
      "first": true,
      "title": "Abbindeexpansion berechnen",
      "situation": "Eine frei expandierende Gipsprobe wird zur Beurteilung der Maßänderung untersucht.",
      "details": [
        [
          "Ausgangslänge",
          "50 mm"
        ],
        [
          "Abbindeexpansion",
          "0,08 %"
        ]
      ],
      "rounding": "Runde auf drei Nachkommastellen.",
      "rechenweg": "1. Expansionsanteil: 0,08 / 100 = 0,0008\n2. Längenzunahme: 50 × 0,0008 = 0,040 mm"
    },
    {
      "question": "Wie groß ist die Differenz der Längenzunahmen?",
      "options": [
        "0,020 mm",
        "0,060 mm",
        "0,040 mm",
        "0,080 mm"
      ],
      "correct": 2,
      "explanation": "Die tatsächliche Modellverschiebung hängt von der Montage ab.",
      "merksatz": "Expansionsarmen Montagegips wählen.",
      "topic": 1,
      "first": false,
      "title": "Expansion vergleichen",
      "situation": "Zwei gleich lange, frei expandierende Gipsproben werden miteinander verglichen.",
      "details": [
        [
          "Ausgangslänge je Probe",
          "40 mm"
        ],
        [
          "Expansion Probe A",
          "0,05 %"
        ],
        [
          "Expansion Probe B",
          "0,15 %"
        ]
      ],
      "rounding": "Runde auf drei Nachkommastellen.",
      "rechenweg": "1. Probe A: 40 × 0,05 / 100 = 0,020 mm\n2. Probe B: 40 × 0,15 / 100 = 0,060 mm\n3. Differenz: 0,060 − 0,020 = 0,040 mm"
    },
    {
      "question": "Wie groß ist der Umfang des Dreiecks?",
      "options": [
        "280 mm",
        "300 mm",
        "320 mm",
        "340 mm"
      ],
      "correct": 1,
      "explanation": "Das idealisierte Dreieck hat drei gleich lange Seiten.",
      "merksatz": "Umfang = 3 × Seitenlänge.",
      "topic": 2,
      "first": true,
      "title": "Umfang berechnen",
      "situation": "Für die mittelwertige Modellorientierung wird das Bonwill-Dreieck als gleichseitiges Dreieck idealisiert.",
      "details": [
        [
          "Seitenlänge",
          "100 mm"
        ],
        [
          "Anzahl der Seiten",
          "3"
        ]
      ],
      "rounding": "Gib das Ergebnis in ganzen Millimetern an.",
      "rechenweg": "1. Umfang = 3 × Seitenlänge\n2. Umfang = 3 × 100 = 300 mm"
    },
    {
      "question": "Wie groß ist der senkrechte Abstand?",
      "options": [
        "81,6 mm",
        "91,6 mm",
        "96,6 mm",
        "86,6 mm"
      ],
      "correct": 3,
      "explanation": "Die Höhe halbiert die Grundseite.",
      "merksatz": "Pythagoras anwenden.",
      "topic": 2,
      "first": false,
      "title": "Dreieckshöhe berechnen",
      "situation": "Im idealisierten Bonwill-Dreieck soll der senkrechte Abstand des Inzisalpunkts zur Verbindung der Kondylenmittelpunkte bestimmt werden.",
      "details": [
        [
          "Seitenlänge",
          "100 mm"
        ],
        [
          "Dreiecksform",
          "Gleichseitig"
        ]
      ],
      "rounding": "Runde auf eine Nachkommastelle.",
      "rechenweg": "1. Halbe Grundseite: 100 / 2 = 50 mm\n2. Höhe: √(100² − 50²) = √7500\n3. Ergebnis: 86,6 mm"
    },
    {
      "question": "Wie groß ist die vertikale Bewegungskomponente?",
      "options": [
        "3,46 mm",
        "3,00 mm",
        "4,24 mm",
        "5,20 mm"
      ],
      "correct": 0,
      "explanation": "Der Tangens verknüpft horizontale und vertikale Strecke.",
      "merksatz": "Horizontalstrecke × Tangens.",
      "topic": 3,
      "first": true,
      "title": "Vertikale Komponente berechnen",
      "situation": "Eine Gelenkbahn wird vereinfacht als gerade, geneigte Strecke dargestellt.",
      "details": [
        [
          "Gelenkbahnneigung",
          "30°"
        ],
        [
          "Horizontale Strecke",
          "6 mm"
        ],
        [
          "tan(30°)",
          "0,57735"
        ]
      ],
      "rounding": "Runde auf zwei Nachkommastellen.",
      "rechenweg": "1. Vertikale Strecke = Horizontalstrecke × Tangens\n2. 6 × 0,57735 = 3,4641 mm\n3. Gerundet: 3,46 mm"
    },
    {
      "question": "Wie groß ist die Differenz der vertikalen Komponenten?",
      "options": [
        "1,27 mm",
        "1,43 mm",
        "1,57 mm",
        "1,81 mm"
      ],
      "correct": 2,
      "explanation": "Die Differenz entspricht nicht unmittelbar der Separation an einem Zahn.",
      "merksatz": "Gleiche Bezugsebene verwenden.",
      "topic": 3,
      "first": false,
      "title": "Gelenkbahnen vergleichen",
      "situation": "Zwei idealisierte gerade Gelenkbahnen werden bei gleicher horizontaler Bewegung und gleicher Bezugsebene verglichen.",
      "details": [
        [
          "Horizontale Strecke",
          "6 mm"
        ],
        [
          "Neigung A",
          "30°"
        ],
        [
          "Neigung B",
          "40°"
        ],
        [
          "tan(30°)",
          "0,57735"
        ],
        [
          "tan(40°)",
          "0,83910"
        ]
      ],
      "rounding": "Runde erst das Endergebnis auf zwei Nachkommastellen.",
      "rechenweg": "1. Bahn A: 6 × 0,57735 = 3,4641 mm\n2. Bahn B: 6 × 0,83910 = 5,0346 mm\n3. Differenz: 1,5705 mm ≈ 1,57 mm"
    },
    {
      "question": "Wie groß ist der arithmetische Mittelwert?",
      "options": [
        "30°",
        "31°",
        "33°",
        "32°"
      ],
      "correct": 3,
      "explanation": "Summe durch Anzahl teilen.",
      "merksatz": "Mittelwerte sind keine Individualwerte.",
      "topic": 4,
      "first": true,
      "title": "Mittelwert berechnen",
      "situation": "Vier Gelenkbahnwinkel wurden zur gleichen Bezugsebene ermittelt.",
      "details": [
        [
          "Messwert 1",
          "24°"
        ],
        [
          "Messwert 2",
          "28°"
        ],
        [
          "Messwert 3",
          "36°"
        ],
        [
          "Messwert 4",
          "40°"
        ]
      ],
      "rounding": "Gib das Ergebnis in ganzen Grad an.",
      "rechenweg": "1. Summe: 24 + 28 + 36 + 40 = 128°\n2. Mittelwert: 128 / 4 = 32°"
    },
    {
      "question": "Wie groß sind die absoluten Abweichungen rechts und links?",
      "options": [
        "Rechts 6°, links 8°",
        "Rechts 8°, links 6°",
        "Rechts 8°, links 4°",
        "Rechts 4°, links 6°"
      ],
      "correct": 1,
      "explanation": "Die Abweichungen können seitenverschieden sein.",
      "merksatz": "Absolute Differenz bilden.",
      "topic": 4,
      "first": false,
      "title": "Individuelle Abweichungen berechnen",
      "situation": "Die individuellen Gelenkbahnwinkel eines Patienten werden mit der mittelwertigen Artikulator-Einstellung zur gleichen Bezugsebene verglichen.",
      "details": [
        [
          "Patient rechts",
          "38°"
        ],
        [
          "Patient links",
          "24°"
        ],
        [
          "Artikulator beidseits",
          "30°"
        ]
      ],
      "rounding": "Gib beide Ergebnisse in ganzen Grad an.",
      "rechenweg": "1. Rechts: |38 − 30| = 8°\n2. Links: |24 − 30| = 6°"
    }
  ],
  "topics": [
    {
      "title": "Wasser-Gips-Verhältnis",
      "count": 2,
      "situation": "Bei der mittelwertigen Modellmontage beeinflusst die korrekte Dosierung von Montagegips und Wasser die Verarbeitungseigenschaften. Die Herstellerangaben sind einzuhalten.",
      "task": "01 – Wassermenge berechnen\n02 – Gipsmenge berechnen",
      "motto": "Dosieren. Mischen. Präzise montieren."
    },
    {
      "title": "Abbindeexpansion und Maßabweichungen",
      "count": 2,
      "situation": "Die Abbindeexpansion von Gips kann die Maßhaltigkeit beeinflussen. An frei expandierenden Proben lassen sich rechnerische Längenänderungen vergleichen.",
      "task": "03 – Abbindeexpansion berechnen\n04 – Expansion vergleichen",
      "motto": "Messen. Berechnen. Maßhaltigkeit sichern."
    },
    {
      "title": "Bonwill-Dreieck",
      "count": 2,
      "situation": "Das idealisierte Bonwill-Dreieck verbindet die Kondylenmittelpunkte mit dem unteren Inzisalpunkt. Seine Geometrie unterstützt das Verständnis mittelwertiger Modellorientierung.",
      "task": "05 – Umfang berechnen\n06 – Dreieckshöhe berechnen",
      "motto": "Geometrie verstehen. Modelle orientieren."
    },
    {
      "title": "Gelenkbahnneigung",
      "count": 2,
      "situation": "Vereinfachte geradlinige Gelenkbahnen ermöglichen die Berechnung horizontaler und vertikaler Bewegungskomponenten. Die Ergebnisse sind keine direkten Messwerte der Zahnseparation.",
      "task": "07 – Vertikale Komponente berechnen\n08 – Gelenkbahnen vergleichen",
      "motto": "Winkel verstehen. Bewegungen berechnen."
    },
    {
      "title": "Mittelwerte und individuelle Abweichungen",
      "count": 2,
      "situation": "Mittelwertige Einstellungen vereinfachen die Simulation. Individuelle Gelenkbahnwerte können davon abweichen und müssen zur gleichen Bezugsebene verglichen werden.",
      "task": "09 – Mittelwert berechnen\n10 – Individuelle Abweichungen berechnen",
      "motto": "Mittelwerte berechnen. Grenzen erkennen."
    }
  ]
};
