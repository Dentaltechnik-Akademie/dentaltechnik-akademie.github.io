window.TRAININGS = window.TRAININGS || {};
window.TRAININGS["lf2-rechnen"] = {
  "title": "LF 2 – Fachrechnen",
  "questions": [
    {
      "question": "Wie viel Wasser wird benötigt?",
      "options": [
        "45 ml",
        "50 ml",
        "55 ml",
        "40 ml"
      ],
      "correct": 0,
      "explanation": "Die Wassermenge steigt proportional zur Pulvermenge.",
      "merksatz": "Herstellerangaben beachten.",
      "topic": 0,
      "first": true,
      "title": "Wassermenge berechnen",
      "situation": "Für die mittelwertige Montage eines Modellpaars werden 180 g Montagegips vorbereitet. Das vorgegebene Mischungsverhältnis ist einzuhalten.",
      "details": [
        [
          "Montagegips",
          "180 g"
        ],
        [
          "Wasserbedarf je 100 g Gips",
          "25 ml"
        ]
      ],
      "rounding": "Gib das Ergebnis in ganzen Millilitern an.",
      "rechenweg": "1. Wasserbedarf je Gramm: 25 / 100 = 0,25 ml/g\n2. Wassermenge: 180 × 0,25 = 45 ml"
    },
    {
      "question": "Wie viel Gipspulver wird benötigt?",
      "options": [
        "320 g",
        "280 g",
        "340 g",
        "300 g"
      ],
      "correct": 3,
      "explanation": "Die Formel nach der Pulvermenge umstellen.",
      "merksatz": "Einheiten beachten.",
      "topic": 0,
      "first": false,
      "title": "Gipsmenge berechnen",
      "situation": "Für eine Modellmontage stehen 84 ml Anmischwasser bereit. Die Pulvermenge soll passend zum vorgegebenen Mischungsverhältnis dosiert werden.",
      "details": [
        [
          "Anmischwasser",
          "84 ml"
        ],
        [
          "Wasserbedarf je 100 g Gips",
          "28 ml"
        ]
      ],
      "rounding": "Gib das Ergebnis in ganzen Gramm an.",
      "rechenweg": "1. Umrechnungsfaktor: 84 / 28 = 3\n2. Pulvermenge: 3 × 100 = 300 g"
    },
    {
      "question": "Um wie viel nimmt die Länge der Gipsprobe zu?",
      "options": [
        "0,040 mm",
        "0,400 mm",
        "0,080 mm",
        "0,004 mm"
      ],
      "correct": 0,
      "explanation": "Auch geringe Expansionen sind messbar.",
      "merksatz": "Prozent durch 100 teilen.",
      "topic": 1,
      "first": true,
      "title": "Abbindeexpansion berechnen",
      "situation": "Im Labor wird die Maßänderung einer frei expandierenden Gipsprobe während des Abbindens untersucht.",
      "details": [
        [
          "Ausgangslänge",
          "50 mm"
        ],
        [
          "Lineare Abbindeexpansion",
          "0,08 %"
        ]
      ],
      "rounding": "Runde auf drei Nachkommastellen.",
      "rechenweg": "1. Prozentwert umrechnen: 0,08 / 100 = 0,0008\n2. Längenzunahme: 50 × 0,0008 = 0,040 mm"
    },
    {
      "question": "Wie groß ist die Differenz der beiden Längenzunahmen?",
      "options": [
        "0,080 mm",
        "0,040 mm",
        "0,060 mm",
        "0,020 mm"
      ],
      "correct": 1,
      "explanation": "Die tatsächliche Modellverschiebung hängt von der Montage ab.",
      "merksatz": "Expansionsarmen Montagegips wählen.",
      "topic": 1,
      "first": false,
      "title": "Expansionsunterschied berechnen",
      "situation": "Zwei gleich lange, frei expandierende Gipsproben werden hinsichtlich ihrer Maßänderung verglichen.",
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
        "340 mm",
        "300 mm",
        "280 mm",
        "320 mm"
      ],
      "correct": 1,
      "explanation": "Das idealisierte Dreieck hat drei gleich lange Seiten.",
      "merksatz": "Umfang = 3 × Seitenlänge.",
      "topic": 2,
      "first": true,
      "title": "Umfang des Bonwill-Dreiecks berechnen",
      "situation": "Für die mittelwertige Modellorientierung wird das Bonwill-Dreieck vereinfacht als gleichseitiges Dreieck betrachtet.",
      "details": [
        [
          "Seitenlänge",
          "100 mm"
        ],
        [
          "Anzahl gleich langer Seiten",
          "3"
        ]
      ],
      "rounding": "Gib das Ergebnis in ganzen Millimetern an.",
      "rechenweg": "1. Umfangsformel: U = 3 × a\n2. Umfang: 3 × 100 = 300 mm"
    },
    {
      "question": "Wie groß ist der senkrechte Abstand des Inzisalpunkts zur Kondylenverbindung?",
      "options": [
        "86,6 mm",
        "96,6 mm",
        "91,6 mm",
        "81,6 mm"
      ],
      "correct": 0,
      "explanation": "Die Höhe halbiert die Grundseite.",
      "merksatz": "Pythagoras anwenden.",
      "topic": 2,
      "first": false,
      "title": "Höhe des Bonwill-Dreiecks berechnen",
      "situation": "Bei der geometrischen Betrachtung des idealisierten Bonwill-Dreiecks soll der senkrechte Abstand des unteren Inzisalpunkts zur Verbindungslinie der Kondylenmittelpunkte bestimmt werden.",
      "details": [
        [
          "Dreiecksform",
          "Gleichseitig"
        ],
        [
          "Seitenlänge",
          "100 mm"
        ]
      ],
      "rounding": "Runde auf eine Nachkommastelle.",
      "rechenweg": "1. Halbe Grundseite: 100 / 2 = 50 mm\n2. Pythagoras: h² = 100² − 50² = 7500 mm²\n3. Höhe: √7500 ≈ 86,6 mm"
    },
    {
      "question": "Wie groß ist die vertikale Bewegungskomponente?",
      "options": [
        "4,24 mm",
        "3,00 mm",
        "5,20 mm",
        "3,46 mm"
      ],
      "correct": 3,
      "explanation": "Der Tangens verknüpft horizontale und vertikale Strecke.",
      "merksatz": "Horizontalstrecke × Tangens.",
      "topic": 3,
      "first": true,
      "title": "Vertikale Bewegungskomponente berechnen",
      "situation": "Eine sagittale Kondylenbahn wird für eine vereinfachte geometrische Simulation als gerade Linie betrachtet. Der Winkel bezieht sich auf die horizontale Ebene.",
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
      "rechenweg": "1. Formel: h = horizontale Strecke × tan(Winkel)\n2. Einsetzen: 6 × 0,57735 = 3,4641 mm\n3. Gerundet: 3,46 mm"
    },
    {
      "question": "Wie groß ist die Differenz der vertikalen Bewegungskomponenten?",
      "options": [
        "1,27 mm",
        "1,81 mm",
        "1,57 mm",
        "1,43 mm"
      ],
      "correct": 2,
      "explanation": "Die Differenz entspricht nicht unmittelbar der Separation an einem Zahn.",
      "merksatz": "Gleiche Bezugsebene verwenden.",
      "topic": 3,
      "first": false,
      "title": "Gelenkbahnen vergleichen",
      "situation": "Zwei idealisierte geradlinige Kondylenbahnen mit unterschiedlichen Neigungen werden bei gleicher horizontaler Bewegung und gleicher Bezugsebene verglichen.",
      "details": [
        [
          "Horizontale Strecke je Bahn",
          "6 mm"
        ],
        [
          "Neigung Bahn A",
          "30°"
        ],
        [
          "Neigung Bahn B",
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
      "rechenweg": "1. Bahn A: 6 × 0,57735 = 3,4641 mm\n2. Bahn B: 6 × 0,83910 = 5,0346 mm\n3. Differenz: 5,0346 − 3,4641 = 1,5705 ≈ 1,57 mm"
    },
    {
      "question": "Wie groß ist der mittlere Gelenkbahnwinkel?",
      "options": [
        "33°",
        "30°",
        "32°",
        "31°"
      ],
      "correct": 2,
      "explanation": "Summe durch Anzahl teilen.",
      "merksatz": "Mittelwerte sind keine Individualwerte.",
      "topic": 4,
      "first": true,
      "title": "Mittleren Gelenkbahnwinkel berechnen",
      "situation": "Vier Gelenkbahnwinkel wurden zur gleichen Bezugsebene ermittelt. Für eine Rechenübung soll daraus das arithmetische Mittel bestimmt werden.",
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
      "question": "Wie groß sind die absoluten Winkelabweichungen rechts und links?",
      "options": [
        "Rechts 4°, links 6°",
        "Rechts 8°, links 6°",
        "Rechts 6°, links 8°",
        "Rechts 8°, links 4°"
      ],
      "correct": 1,
      "explanation": "Die Abweichungen können seitenverschieden sein.",
      "merksatz": "Absolute Differenz bilden.",
      "topic": 4,
      "first": false,
      "title": "Abweichungen der Gelenkbahnwinkel berechnen",
      "situation": "Die individuellen Gelenkbahnwinkel eines Patienten werden mit der mittelwertigen Einstellung eines Artikulators verglichen. Alle Winkel beziehen sich auf dieselbe Bezugsebene.",
      "details": [
        [
          "Patientenwert rechts",
          "38°"
        ],
        [
          "Patientenwert links",
          "24°"
        ],
        [
          "Artikulatoreinstellung beidseits",
          "30°"
        ]
      ],
      "rounding": "Gib beide Abweichungen in ganzen Grad an.",
      "rechenweg": "1. Rechts: |38 − 30| = 8°\n2. Links: |24 − 30| = 6°"
    }
  ],
  "topics": [
    {
      "title": "Wasser-Gips-Verhältnis",
      "count": 2,
      "situation": "Bei der Modellmontage beeinflusst das Wasser-Gips-Verhältnis die Verarbeitung und die Eigenschaften des Montagegipses. Eine genaue Dosierung nach Herstellervorgabe unterstützt reproduzierbare Ergebnisse.",
      "task": "01 – Wassermenge berechnen\n02 – Gipsmenge berechnen",
      "motto": "Dosieren. Mischen. Präzise montieren."
    },
    {
      "title": "Abbindeexpansion und Maßabweichungen",
      "count": 2,
      "situation": "Gips verändert beim Abbinden seine Abmessungen. Die rechnerische Expansion einer freien Probe hilft, mögliche Maßabweichungen einzuordnen. Sie entspricht nicht unmittelbar der Verschiebung eines montierten Modells.",
      "task": "03 – Abbindeexpansion berechnen\n04 – Expansionsunterschied berechnen",
      "motto": "Messen. Berechnen. Maßhaltigkeit beurteilen."
    },
    {
      "title": "Bonwill-Dreieck",
      "count": 2,
      "situation": "Das idealisierte Bonwill-Dreieck verbindet die Kondylenmittelpunkte mit dem unteren Inzisalpunkt. Seine geometrischen Beziehungen dienen dem Verständnis mittelwertiger Modellorientierung.",
      "task": "05 – Umfang des Bonwill-Dreiecks berechnen\n06 – Höhe des Bonwill-Dreiecks berechnen",
      "motto": "Geometrie verstehen. Modelle orientieren."
    },
    {
      "title": "Gelenkbahnneigung",
      "count": 2,
      "situation": "Die sagittale Gelenkbahnneigung beeinflusst die simulierte Kondylenbewegung. Mit einem vereinfachten geradlinigen Modell lassen sich horizontale und vertikale Bewegungskomponenten rechnerisch verknüpfen.",
      "task": "07 – Vertikale Bewegungskomponente berechnen\n08 – Gelenkbahnen vergleichen",
      "motto": "Winkel verstehen. Bewegungen simulieren."
    },
    {
      "title": "Mittelwerte und individuelle Abweichungen",
      "count": 2,
      "situation": "Mittelwertige Einstellungen vereinfachen die Simulation von Kieferbewegungen. Der Vergleich mit individuellen Messwerten verdeutlicht die Grenzen dieser Annäherung.",
      "task": "09 – Mittleren Gelenkbahnwinkel berechnen\n10 – Abweichungen der Gelenkbahnwinkel berechnen",
      "motto": "Vergleichen. Berechnen. Grenzen erkennen."
    }
  ]
};
