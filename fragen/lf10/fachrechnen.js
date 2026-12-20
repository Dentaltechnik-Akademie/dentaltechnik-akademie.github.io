window.TRAININGS = window.TRAININGS || {};
window.TRAININGS["lf10-rechnen"] = {
  "title": "LF 10 – Fachrechnen",
  "topics": [
    {
      "title": "Hebel und Biegemoment",
      "situation": "Idealisiertes statisches Modell für Freiendkonstruktionen. Die Kräfte sind reine Übungswerte, keine klinischen Grenzwerte.",
      "motto": "Moment = Kraft × senkrechter Hebelarm.",
      "count": 2,
      "task": "01 – Moment am Freiendglied\n02 – Hebelarm vergleichen"
    },
    {
      "title": "Verbinderquerschnitt und Spannung",
      "situation": "Vereinfachte rechteckige Modellquerschnitte. Reale Verbinder benötigen materialspezifische Dimensionierung und Belastungsprüfung.",
      "motto": "Querschnitt und Beanspruchung unterscheiden.",
      "count": 2,
      "task": "03 – Rechteckquerschnitt\n04 – Nennspannung"
    },
    {
      "title": "Biegesteifigkeit und Spannweite",
      "situation": "Idealisiertes linear-elastisches Balkenmodell mit gleicher mittiger Last, gleichen Auflagen und konstantem E-Modul.",
      "motto": "Geometrie hat großen Einfluss auf Biegung.",
      "count": 2,
      "task": "05 – Spannweite im Vergleich\n06 – Verbinderhöhe im Vergleich"
    },
    {
      "title": "Maßänderung und Sinterschrumpfung",
      "situation": "Fiktive lineare Schrumpfungswerte für freie Prüfkörper, keine realen Chargenvorgaben.",
      "motto": "Zielmaß durch Restfaktor.",
      "count": 2,
      "task": "07 – Skalierung der Vorform\n08 – Gemessene Maßabnahme"
    },
    {
      "title": "Material- und Prozesskosten",
      "situation": "Fiktive Laborrechnungen, keine Preisvorgaben. Arbeitskosten ohne weitere Zuschläge.",
      "motto": "Einheiten und Reserven nachvollziehbar.",
      "count": 2,
      "task": "09 – Legierungsbedarf\n10 – Arbeits- und Fertigungskosten"
    }
  ],
  "questions": [
    {
      "question": "Welches Biegemoment ergibt sich?",
      "options": [
        "480 Nmm",
        "48 Nmm",
        "86 Nmm",
        "13 Nmm"
      ],
      "correct": 0,
      "explanation": "Die Drehwirkung wächst mit Kraft und Hebelarm.",
      "merksatz": "Moment = Kraft mal Hebelarm.",
      "title": "Moment am Freiendglied",
      "situation": "Eine senkrechte Übungskraft von 80 N greift im Abstand von 6 mm zur idealisierten Einspannung an.",
      "details": [
        [
          "Kraft",
          "80 N"
        ],
        [
          "Hebelarm",
          "6 mm"
        ]
      ],
      "rounding": "Ganze Nmm",
      "rechenweg": "1. M = F × l\n2. 80 × 6 = 480 Nmm",
      "topic": 0,
      "first": true
    },
    {
      "question": "Um wie viel Prozent sinkt das rechnerische Moment?",
      "options": [
        "30,0 %",
        "62,5 %",
        "60,0 %",
        "37,5 %"
      ],
      "correct": 3,
      "explanation": "Die relative Abnahme bezieht sich auf das ursprüngliche Moment.",
      "merksatz": "Abnahme durch Ausgangswert teilen.",
      "title": "Hebelarm vergleichen",
      "situation": "Bei gleicher idealisierter Kraft von 100 N wird ein Angriffspunkt von 8 mm auf 5 mm Abstand verlagert.",
      "details": [
        [
          "Kraft",
          "100 N"
        ],
        [
          "Abstand vorher",
          "8 mm"
        ],
        [
          "Abstand nachher",
          "5 mm"
        ]
      ],
      "rounding": "1 Nachkommastelle",
      "rechenweg": "1. M vorher = 100 × 8 = 800 Nmm\n2. M nachher = 100 × 5 = 500 Nmm\n3. (800 − 500) / 800 × 100 = 37,5 %",
      "topic": 0,
      "first": false
    },
    {
      "question": "Wie groß ist die Querschnittsfläche?",
      "options": [
        "11,20 mm²",
        "6,70 mm²",
        "10,70 mm²",
        "22,40 mm²"
      ],
      "correct": 0,
      "explanation": "Die Fläche des Rechtecks ist das Produkt der Seitenlängen.",
      "merksatz": "Breite mal Höhe.",
      "title": "Rechteckquerschnitt",
      "situation": "Ein idealisierter rechteckiger Verbinder besitzt 3,2 mm Breite und 3,5 mm Höhe.",
      "details": [
        [
          "Breite",
          "3,2 mm"
        ],
        [
          "Höhe",
          "3,5 mm"
        ]
      ],
      "rounding": "2 Nachkommastellen",
      "rechenweg": "1. A = b × h\n2. 3,2 × 3,5 = 11,20 mm²",
      "topic": 1,
      "first": true
    },
    {
      "question": "Wie groß ist die rechnerische mittlere axiale Spannung?",
      "options": [
        "15 N/mm²",
        "12 N/mm²",
        "2160 N/mm²",
        "150 N/mm²"
      ],
      "correct": 0,
      "explanation": "Diese mittlere axiale Spannung ist keine reale Biegespannung einer Brücke.",
      "merksatz": "Kraft durch Fläche.",
      "title": "Nennspannung",
      "situation": "Ein idealisierter Prüfstab mit Querschnitt 12 mm² wird axial mit 180 N belastet.",
      "details": [
        [
          "Kraft",
          "180 N"
        ],
        [
          "Fläche",
          "12 mm²"
        ]
      ],
      "rounding": "Ganze N/mm²",
      "rechenweg": "1. Spannung = Kraft / Fläche\n2. 180 / 12 = 15 N/mm²",
      "topic": 1,
      "first": false
    },
    {
      "question": "Mit welchem Faktor steigt die Durchbiegung?",
      "options": [
        "0,667",
        "2,250",
        "1,500",
        "3,375"
      ],
      "correct": 3,
      "explanation": "Die dritte Potenz ergibt in diesem Modell einen starken Längeneinfluss.",
      "merksatz": "Spannweitenverhältnis hoch drei.",
      "title": "Spannweite im Vergleich",
      "situation": "Bei einem idealen Balken wächst die Durchbiegung mit L³. Die Spannweite steigt von 10 auf 15 mm, alles andere bleibt gleich.",
      "details": [
        [
          "L vorher",
          "10 mm"
        ],
        [
          "L nachher",
          "15 mm"
        ],
        [
          "Beziehung",
          "Durchbiegung proportional L³"
        ]
      ],
      "rounding": "3 Nachkommastellen",
      "rechenweg": "1. L-Verhältnis = 15 / 10 = 1,5\n2. 1,5³ = 3,375",
      "topic": 2,
      "first": true
    },
    {
      "question": "Mit welchem Faktor wächst das Flächenträgheitsmoment?",
      "options": [
        "1,33",
        "4,00",
        "2,37",
        "1,78"
      ],
      "correct": 2,
      "explanation": "Die Breite bleibt konstant; die Höhe geht kubisch in I ein.",
      "merksatz": "Biegewirksame Höhe zählt stark.",
      "title": "Verbinderhöhe im Vergleich",
      "situation": "Ein rechteckiger Modellquerschnitt ist 3 mm breit. Für vertikale Biegung gilt I = b × h³ / 12. Die Höhe steigt von 3 auf 4 mm.",
      "details": [
        [
          "Breite",
          "3 mm"
        ],
        [
          "Höhe vorher",
          "3 mm"
        ],
        [
          "Höhe nachher",
          "4 mm"
        ]
      ],
      "rounding": "2 Nachkommastellen",
      "rechenweg": "1. I-Verhältnis = 4³ / 3³\n2. 64 / 27 = 2,370...",
      "topic": 2,
      "first": false
    },
    {
      "question": "Welche Länge benötigt die Vorform rechnerisch?",
      "options": [
        "28,80 mm",
        "25,00 mm",
        "30,00 mm",
        "19,20 mm"
      ],
      "correct": 2,
      "explanation": "Die Rückrechnung erfolgt durch den Restfaktor.",
      "merksatz": "Vorform = Endmaß / Restfaktor.",
      "title": "Skalierung der Vorform",
      "situation": "Ein fiktiver keramischer Messkörper soll nach 20 % linearer Schrumpfung 24,00 mm lang sein.",
      "details": [
        [
          "Zielmaß",
          "24,00 mm"
        ],
        [
          "Schrumpfung",
          "20 %"
        ]
      ],
      "rounding": "2 Nachkommastellen",
      "rechenweg": "1. Restfaktor = 1 − 0,20 = 0,80\n2. 24 / 0,80 = 30,00 mm",
      "topic": 3,
      "first": true
    },
    {
      "question": "Welche lineare Schrumpfung bezogen auf das Ausgangsmaß liegt vor?",
      "options": [
        "22,0 %",
        "18,0 %",
        "4,5 %",
        "82,0 %"
      ],
      "correct": 1,
      "explanation": "Das Ausgangsmaß bildet die Bezugsgröße.",
      "merksatz": "Maßänderung relativ zum Ausgangsmaß.",
      "title": "Gemessene Maßabnahme",
      "situation": "Ein linearer Referenzstab misst vor einem idealisierten Sinterprozess 25,00 mm, danach 20,50 mm.",
      "details": [
        [
          "Vorher",
          "25,00 mm"
        ],
        [
          "Nachher",
          "20,50 mm"
        ]
      ],
      "rounding": "1 Nachkommastelle",
      "rechenweg": "1. Abnahme = 25 − 20,5 = 4,5 mm\n2. 4,5 / 25 × 100 = 18,0 %",
      "topic": 3,
      "first": false
    },
    {
      "question": "Wie groß ist der Gesamtbedarf?",
      "options": [
        "5,88 g",
        "10,92 g",
        "11,40 g",
        "8,70 g"
      ],
      "correct": 1,
      "explanation": "Die Reserve bezieht sich auf den Grundbedarf.",
      "merksatz": "Grundbedarf mal Zuschlagsfaktor.",
      "title": "Legierungsbedarf",
      "situation": "Für ein Übungsgerüst werden rechnerisch 8,4 g Legierung benötigt. Zusätzlich sind 30 % Verfahrensreserve auf diesen Bedarf vorgesehen.",
      "details": [
        [
          "Grundbedarf",
          "8,4 g"
        ],
        [
          "Reserve",
          "30 %"
        ]
      ],
      "rounding": "2 Nachkommastellen",
      "rechenweg": "1. Faktor = 1,30\n2. 8,4 × 1,30 = 10,92 g",
      "topic": 4,
      "first": true
    },
    {
      "question": "Wie hoch ist der Gesamtaufwand?",
      "options": [
        "80,00 €",
        "108,00 €",
        "92,00 €",
        "112,00 €"
      ],
      "correct": 1,
      "explanation": "Zeit wird in Stunden umgerechnet und die Zusatzkosten werden addiert.",
      "merksatz": "Arbeitszeit mal Satz plus Zusatzkosten.",
      "title": "Arbeits- und Fertigungskosten",
      "situation": "Die Arbeitszeit beträgt in einer Übung 75 Minuten bei 64 €/h. Dazu kommen 28 € Material- und Maschinenkosten.",
      "details": [
        [
          "Dauer",
          "75 min"
        ],
        [
          "Stundensatz",
          "64 €/h"
        ],
        [
          "Zusatzkosten",
          "28 €"
        ]
      ],
      "rounding": "2 Nachkommastellen",
      "rechenweg": "1. 75 / 60 = 1,25 h\n2. 1,25 × 64 = 80 €\n3. 80 + 28 = 108,00 €",
      "topic": 4,
      "first": false
    }
  ]
};
