window.TRAININGS = window.TRAININGS || {};
window.TRAININGS["lf6-rechnen"] = {
  "title": "LF 6 – Fachrechnen",
  "topics": [
    {
      "title": "Kräfte und Hebelarme",
      "situation": "Vereinfachte statische Modelle verdeutlichen Kräfte und Momente. Die Werte sind keine klinisch zulässigen Belastungen.",
      "motto": "Hebelmechanik verstehen.",
      "count": 2,
      "task": "01 – Moment am Freiend\n02 – Gegenmoment"
    },
    {
      "title": "Druck und mechanische Spannung",
      "situation": "Für ideale Prüfmodelle berechnest du mittlere Flächenbelastung und Zugspannung; reale Kraftverteilungen können davon abweichen.",
      "motto": "Kraft und Fläche richtig zuordnen.",
      "count": 2,
      "task": "03 – Mittlerer Auflagedruck\n04 – Zugspannung eines Gerüstprüfkörpers"
    },
    {
      "title": "Elastizität und Geometrie",
      "situation": "Die Kennwerte sind fiktive Werte für ideale Prüfkörper im elastischen Bereich. Sie sind keine Konstruktionsvorgaben.",
      "motto": "Dehnung und Querschnitt verstehen.",
      "count": 2,
      "task": "05 – Elastische Dehnung\n06 – Querschnitt eines Prüfverbinders"
    },
    {
      "title": "Legierungsbedarf und Maßänderung",
      "situation": "Berechne Materialmengen und idealisierte lineare Maßänderungen. Alle Werte sind Übungswerte, keine Herstellervorgaben.",
      "motto": "Material und Kompensation berechnen.",
      "count": 2,
      "task": "07 – Metallbedarf\n08 – Lineare Maßkompensation"
    },
    {
      "title": "Wirtschaftlichkeit und Reparaturkosten",
      "situation": "Rechne mit vorgegebenen Netto-Beispielpreisen. Weitere Zuschläge sind nicht enthalten.",
      "motto": "Kosten nach Aufwand kalkulieren.",
      "count": 2,
      "task": "09 – Legierungskosten\n10 – Reparaturkalkulation"
    }
  ],
  "questions": [
    {
      "question": "Welches Drehmoment ergibt sich?",
      "options": [
        "900 Nmm",
        "75 Nmm",
        "450 Nmm",
        "4 Nmm"
      ],
      "correct": 0,
      "explanation": "Das Moment berechnet sich aus Kraft und senkrechtem Hebelarm.",
      "merksatz": "Moment = Kraft mal Hebelarm.",
      "title": "Moment am Freiend",
      "situation": "An einem idealisierten Prüfaufbau greift eine Kraft von 60 N im senkrechten Abstand von 15 mm zur angenommenen Drehachse an.",
      "details": [
        [
          "Kraft",
          "60 N"
        ],
        [
          "Hebelarm",
          "15 mm"
        ]
      ],
      "rounding": "Ganze Nmm",
      "rechenweg": "1. M = F × l\n2. 60 N × 15 mm = 900 Nmm",
      "topic": 0,
      "first": true
    },
    {
      "question": "Welche Kraft wird rechnerisch benötigt?",
      "options": [
        "456 N",
        "20 N",
        "12 N",
        "11520 N"
      ],
      "correct": 1,
      "explanation": "Bei diesem idealisierten Momentengleichgewicht wird das Moment durch den Hebelarm geteilt.",
      "merksatz": "Kraft = Moment durch Hebelarm.",
      "title": "Gegenmoment",
      "situation": "In einem idealisierten Hebelmodell soll ein Moment von 480 Nmm durch eine entgegengesetzt wirkende Kraft mit 24 mm senkrechtem Hebelarm ausgeglichen werden.",
      "details": [
        [
          "Moment",
          "480 Nmm"
        ],
        [
          "Hebelarm",
          "24 mm"
        ]
      ],
      "rounding": "Ganze Newton",
      "rechenweg": "1. F = M / l\n2. 480 Nmm / 24 mm = 20 N",
      "topic": 0,
      "first": false
    },
    {
      "question": "Welchen mittleren Druck erzeugen 90 N auf der angegebenen Fläche?",
      "options": [
        "0,03 N/mm²",
        "0,30 N/mm²",
        "27000 N/mm²",
        "3,33 N/mm²"
      ],
      "correct": 1,
      "explanation": "Der mittlere Druck ist das Verhältnis von Kraft zur belasteten Fläche.",
      "merksatz": "Druck = Kraft durch Fläche.",
      "title": "Mittlerer Auflagedruck",
      "situation": "Auf eine stark vereinfachte Auflagefläche wirken gleichmäßig verteilt 90 N.",
      "details": [
        [
          "Kraft",
          "90 N"
        ],
        [
          "Fläche",
          "300 mm²"
        ]
      ],
      "rounding": "2 Nachkommastellen",
      "rechenweg": "1. p = F / A\n2. 90 / 300 = 0,30 N/mm²",
      "topic": 1,
      "first": true
    },
    {
      "question": "Welche nominelle Zugspannung ergibt sich?",
      "options": [
        "180 MPa",
        "45 MPa",
        "720 MPa",
        "0,45 MPa"
      ],
      "correct": 1,
      "explanation": "Bei zentrischem Zug ergibt sich die nominelle Spannung durch Kraft geteilt durch Querschnitt.",
      "merksatz": "1 N/mm² = 1 MPa.",
      "title": "Zugspannung eines Gerüstprüfkörpers",
      "situation": "Ein idealisierter Metallprüfkörper mit konstantem Querschnitt von 4 mm² wird zentrisch mit 180 N auf Zug belastet.",
      "details": [
        [
          "Kraft",
          "180 N"
        ],
        [
          "Querschnitt",
          "4 mm²"
        ]
      ],
      "rounding": "Ganze MPa",
      "rechenweg": "1. Spannung = F / A\n2. 180 / 4 = 45 N/mm² = 45 MPa",
      "topic": 1,
      "first": false
    },
    {
      "question": "Welche elastische Dehnung ergibt sich?",
      "options": [
        "0,50 %",
        "0,005 %",
        "5,00 %",
        "0,05 %"
      ],
      "correct": 3,
      "explanation": "Die dimensionslose Dehnung wird für die Prozentangabe mit 100 multipliziert.",
      "merksatz": "Dehnung = Spannung durch E-Modul.",
      "title": "Elastische Dehnung",
      "situation": "Ein fiktiver Werkstoff besitzt einen Elastizitätsmodul von 200000 MPa. Eine gleichmäßige Zugspannung von 100 MPa liegt im angenommenen linear-elastischen Bereich.",
      "details": [
        [
          "E-Modul",
          "200000 MPa"
        ],
        [
          "Spannung",
          "100 MPa"
        ]
      ],
      "rounding": "2 Nachkommastellen in Prozent",
      "rechenweg": "1. Dehnung = Spannung / E = 100 / 200000 = 0,0005\n2. 0,0005 × 100 = 0,05 %",
      "topic": 2,
      "first": true
    },
    {
      "question": "Welche Querschnittsfläche hat das rechteckige Prüfprofil?",
      "options": [
        "2,13 mm²",
        "9,60 mm²",
        "4,70 mm²",
        "4,80 mm²"
      ],
      "correct": 3,
      "explanation": "Die Fläche des Rechtecks ist das Produkt aus Breite und Höhe. Das allein beschreibt noch nicht die Biegesteifigkeit.",
      "merksatz": "Rechteckfläche = Breite mal Höhe.",
      "title": "Querschnitt eines Prüfverbinders",
      "situation": "Ein vereinfachtes rechteckiges Gerüstprofil ist 3,2 mm breit und 1,5 mm hoch.",
      "details": [
        [
          "Breite",
          "3,2 mm"
        ],
        [
          "Höhe",
          "1,5 mm"
        ]
      ],
      "rounding": "2 Nachkommastellen",
      "rechenweg": "1. A = Breite × Höhe\n2. 3,2 × 1,5 = 4,80 mm²",
      "topic": 2,
      "first": false
    },
    {
      "question": "Wie viel Legierung wird rechnerisch eingeplant?",
      "options": [
        "18,70 g",
        "19,20 g",
        "17,00 g",
        "18,25 g"
      ],
      "correct": 0,
      "explanation": "Die Reserve bezieht sich auf den gesamten angegebenen Grundbedarf.",
      "merksatz": "Grundbedarf plus Reserve.",
      "title": "Metallbedarf",
      "situation": "Für ein Gerüst werden im Übungsmodell 12,5 g Legierung benötigt. Das Gusskanalsystem benötigt zusätzlich 4,5 g; auf diese Summe wird eine Reserve von 10 % gerechnet.",
      "details": [
        [
          "Gerüst",
          "12,5 g"
        ],
        [
          "Gusskanäle",
          "4,5 g"
        ],
        [
          "Reserve",
          "10 %"
        ]
      ],
      "rounding": "2 Nachkommastellen",
      "rechenweg": "1. 12,5 + 4,5 = 17,0 g\n2. 17,0 × 1,10 = 18,70 g",
      "topic": 3,
      "first": true
    },
    {
      "question": "Welches Ausgangsmaß ist rechnerisch nötig?",
      "options": [
        "40,61 mm",
        "40,60 mm",
        "41,50 mm",
        "39,40 mm"
      ],
      "correct": 0,
      "explanation": "Für das Ausgangsmaß muss das Zielmaß durch den Restfaktor geteilt werden. Der reale Gussprozess ist komplexer.",
      "merksatz": "Zielmaß durch Restfaktor.",
      "title": "Lineare Maßkompensation",
      "situation": "Ein idealisierter Prüfkörper soll nach einer frei ablaufenden linearen Maßabnahme von 1,5 % genau 40,00 mm messen.",
      "details": [
        [
          "Zielmaß",
          "40,00 mm"
        ],
        [
          "Lineare Maßabnahme",
          "1,5 %"
        ]
      ],
      "rounding": "2 Nachkommastellen",
      "rechenweg": "1. Restfaktor = 1 − 0,015 = 0,985\n2. 40,00 / 0,985 = 40,609… mm ≈ 40,61 mm",
      "topic": 3,
      "first": false
    },
    {
      "question": "Wie hoch sind die angesetzten Verbrauchskosten?",
      "options": [
        "3,60 €",
        "18,00 €",
        "6,48 €",
        "10,00 €"
      ],
      "correct": 2,
      "explanation": "Der Gramm-Preis wird mit dem angesetzten Verbrauch multipliziert.",
      "merksatz": "Kosten = Verbrauch mal Einheitspreis.",
      "title": "Legierungskosten",
      "situation": "Eine Packung Legierung mit 500 g kostet 180,00 €. Für die Kalkulation werden 18 g Verbrauch angesetzt.",
      "details": [
        [
          "Packung",
          "500 g"
        ],
        [
          "Preis",
          "180,00 €"
        ],
        [
          "Verbrauch",
          "18 g"
        ]
      ],
      "rounding": "2 Nachkommastellen",
      "rechenweg": "1. 180,00 / 500 = 0,36 €/g\n2. 18 × 0,36 = 6,48 €",
      "topic": 4,
      "first": true
    },
    {
      "question": "Wie hoch sind die Arbeits- und Materialkosten zusammen?",
      "options": [
        "68,30 €",
        "42,00 €",
        "50,30 €",
        "44,30 €"
      ],
      "correct": 2,
      "explanation": "Arbeitszeit in Stunden umrechnen und anschließend die angegebenen Materialkosten addieren.",
      "merksatz": "Zeit mal Stundensatz plus Material.",
      "title": "Reparaturkalkulation",
      "situation": "Eine Instandsetzung benötigt rechnerisch 42 Minuten. Der Stundensatz beträgt 60,00 €, die Materialkosten betragen 8,30 €.",
      "details": [
        [
          "Zeit",
          "42 min"
        ],
        [
          "Stundensatz",
          "60,00 €/h"
        ],
        [
          "Material",
          "8,30 €"
        ]
      ],
      "rounding": "2 Nachkommastellen",
      "rechenweg": "1. 42 / 60 = 0,70 h\n2. 0,70 × 60,00 = 42,00 €\n3. 42,00 + 8,30 = 50,30 €",
      "topic": 4,
      "first": false
    }
  ]
};
