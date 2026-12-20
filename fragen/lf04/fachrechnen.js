window.TRAININGS = window.TRAININGS || {};
window.TRAININGS["lf4-rechnen"] = {
  "title": "LF 4 – Fachrechnen",
  "topics": [
    {
      "title": "Kunststoffbedarf und Mischungsverhältnisse",
      "count": 2,
      "situation": "Für Prothesenbasen wird der Kunststoffbedarf anhand eines vorgegebenen Mischungsverhältnisses bestimmt. Die Zahlen sind reine Rechenbeispiele und keine allgemeinen Verarbeitungsvorgaben.",
      "task": "01 – Flüssigkeitsbedarf\n02 – Pulvermenge aus Flüssigkeit",
      "motto": "Dosieren. Umrechnen. Systemgerecht verarbeiten."
    },
    {
      "title": "Statik – Belastung und Hebelwirkung",
      "count": 2,
      "situation": "Vereinfachte statische Modelle verdeutlichen den Zusammenhang von Kraft, Fläche und Drehmoment. Die Werte beschreiben keine klinisch zulässigen Belastungsgrenzen.",
      "task": "03 – Mittlerer Auflagedruck\n04 – Drehmoment eines Freiendabschnitts",
      "motto": "Kraft verstehen. Fläche beachten. Hebel berechnen."
    },
    {
      "title": "Drahtbedarf und Querschnitt",
      "count": 2,
      "situation": "Für Drahtklammern werden Längen inklusive Bearbeitungsreserve und geometrische Querschnitte berechnet. Die Zahlen sind Übungswerte, keine Vorgaben für die klinische Konstruktion.",
      "task": "05 – Drahtlänge mit Bearbeitungsreserve\n06 – Kreisförmiger Drahtquerschnitt",
      "motto": "Längen planen. Querschnitte verstehen. Material sinnvoll einsetzen."
    },
    {
      "title": "Polymerisationsschrumpfung und Maßänderung",
      "count": 2,
      "situation": "An frei schrumpfenden idealisierten Prüfkörpern werden lineare und volumetrische Änderungen getrennt berechnet. Reale Prothesenbasen können sich anders verhalten.",
      "task": "07 – Lineares Endmaß\n08 – Volumen nach Polymerisation",
      "motto": "Dimensionen unterscheiden. Maßänderungen richtig berechnen."
    },
    {
      "title": "Materialkosten und Wirtschaftlichkeit",
      "count": 2,
      "situation": "Der Verbrauch von Pulver und Flüssigkeit sowie die Arbeitszeit werden mit vorgegebenen Netto-Beispielpreisen kalkuliert. Zuschläge und weitere Kosten werden nur berücksichtigt, wenn sie angegeben sind.",
      "task": "09 – Kunststoffkosten für eine Basis\n10 – Arbeits- und Materialkosten",
      "motto": "Verbrauch erfassen. Kosten berechnen. Wirtschaftlich planen."
    }
  ],
  "questions": [
    {
      "title": "Flüssigkeitsbedarf",
      "situation": "Für eine Interimsprothese und einen Prüfkörper sind 28 g Pulver eingeplant.",
      "details": [
        [
          "Pulverbedarf",
          "28 g"
        ],
        [
          "Beispielverhältnis Pulver",
          "10 g"
        ],
        [
          "Beispielverhältnis Flüssigkeit",
          "4 ml"
        ]
      ],
      "question": "Wie viel Flüssigkeit muss rechnerisch dosiert werden?",
      "rounding": "Runde auf eine Nachkommastelle.",
      "options": [
        "11,2 ml",
        "12,4 ml",
        "7,0 ml",
        "10,8 ml"
      ],
      "correct": 0,
      "rechenweg": "1. Bedarf pro Gramm = 4 ml ÷ 10 g = 0,4 ml/g\n2. 28 g × 0,4 ml/g = 11,2 ml",
      "explanation": "Die Flüssigkeitsmenge steigt im gleichen Verhältnis wie die Pulvermenge.",
      "merksatz": "Pulvermenge × Flüssigkeit je Gramm.",
      "topic": 0,
      "first": true
    },
    {
      "title": "Pulvermenge aus Flüssigkeit",
      "situation": "Bei einer beispielhaften Dosierung stehen 14 ml Flüssigkeit zur Verfügung.",
      "details": [
        [
          "Flüssigkeit",
          "14 ml"
        ],
        [
          "Beispielverhältnis Pulver",
          "10 g"
        ],
        [
          "Beispielverhältnis Flüssigkeit",
          "4 ml"
        ]
      ],
      "question": "Welche Pulvermenge passt zu dieser Flüssigkeitsmenge?",
      "rounding": "Runde auf ganze Gramm.",
      "options": [
        "40 g",
        "35 g",
        "28 g",
        "32 g"
      ],
      "correct": 1,
      "rechenweg": "1. Pulver je ml = 10 g ÷ 4 ml = 2,5 g/ml\n2. 14 ml × 2,5 g/ml = 35 g",
      "explanation": "Die Rechnung stellt dasselbe Mischungsverhältnis nach der Pulvermenge um.",
      "merksatz": "Flüssigkeitsmenge × Pulver je Milliliter.",
      "topic": 0,
      "first": false
    },
    {
      "title": "Mittlerer Auflagedruck",
      "situation": "In einem idealisierten Prüfmodell wirkt eine gleichmäßig verteilte Normalkraft auf die Basisfläche.",
      "details": [
        [
          "Kraft F",
          "90 N"
        ],
        [
          "Wirksame Auflagefläche A",
          "300 mm²"
        ]
      ],
      "question": "Wie groß ist der mittlere Druck?",
      "rounding": "Runde auf zwei Nachkommastellen in N/mm².",
      "options": [
        "3,00 N/mm²",
        "0,33 N/mm²",
        "0,27 N/mm²",
        "0,30 N/mm²"
      ],
      "correct": 3,
      "rechenweg": "1. p = F ÷ A\n2. 90 N ÷ 300 mm² = 0,30 N/mm²",
      "explanation": "Die Formel berechnet den mittleren Flächendruck. Lokale Druckspitzen können davon abweichen.",
      "merksatz": "Druck = Kraft ÷ Fläche.",
      "topic": 1,
      "first": true
    },
    {
      "title": "Drehmoment eines Freiendabschnitts",
      "situation": "In einem vereinfachten Hebelmodell wirkt eine Kraft mit senkrechtem Abstand zur angenommenen Drehachse.",
      "details": [
        [
          "Kraft F",
          "25 N"
        ],
        [
          "Senkrechter Hebelarm l",
          "18 mm"
        ]
      ],
      "question": "Wie groß ist das Drehmoment in Nmm?",
      "rounding": "Runde auf ganze Nmm.",
      "options": [
        "450 Nmm",
        "43 Nmm",
        "720 Nmm",
        "270 Nmm"
      ],
      "correct": 0,
      "rechenweg": "1. M = F × l\n2. 25 N × 18 mm = 450 Nmm",
      "explanation": "Das Drehmoment wächst bei gleichbleibender Kraft proportional zur senkrechten Hebelarmlänge.",
      "merksatz": "Moment = Kraft × senkrechter Hebelarm.",
      "topic": 1,
      "first": false
    },
    {
      "title": "Drahtlänge mit Bearbeitungsreserve",
      "situation": "Für zwei gleiche Drahtklammern ist je Klammer eine Bearbeitungsreserve einzuplanen.",
      "details": [
        [
          "Klammeranzahl",
          "2"
        ],
        [
          "Nutzlänge je Klammer",
          "55 mm"
        ],
        [
          "Reserve je Klammer",
          "8 mm"
        ]
      ],
      "question": "Wie viel Draht wird insgesamt benötigt?",
      "rounding": "Runde auf ganze Millimeter.",
      "options": [
        "142 mm",
        "126 mm",
        "118 mm",
        "110 mm"
      ],
      "correct": 1,
      "rechenweg": "1. Länge je Klammer = 55 + 8 = 63 mm\n2. 2 × 63 mm = 126 mm",
      "explanation": "Auch die Bearbeitungsreserve muss für jedes individuell abgelängte Teil berücksichtigt werden.",
      "merksatz": "Gesamtbedarf = Anzahl × (Nutzlänge + Reserve).",
      "topic": 2,
      "first": true
    },
    {
      "title": "Kreisförmiger Drahtquerschnitt",
      "situation": "Der geometrische Querschnitt eines runden Prüfdrahtes wird berechnet.",
      "details": [
        [
          "Drahtdurchmesser d",
          "1,00 mm"
        ],
        [
          "Kreiszahl π",
          "3,14159"
        ]
      ],
      "question": "Wie groß ist die Querschnittsfläche?",
      "rounding": "Runde auf zwei Nachkommastellen in mm².",
      "options": [
        "3,14 mm²",
        "0,79 mm²",
        "0,50 mm²",
        "1,57 mm²"
      ],
      "correct": 1,
      "rechenweg": "1. Radius r = d ÷ 2 = 0,50 mm\n2. A = π × r² = 3,14159 × (0,50 mm)² = 0,7853975 mm²\n3. A ≈ 0,79 mm²",
      "explanation": "Bei rundem Querschnitt wird die Kreisfläche aus dem Radius berechnet.",
      "merksatz": "Kreisfläche = π × Radius².",
      "topic": 2,
      "first": false
    },
    {
      "title": "Lineares Endmaß",
      "situation": "An einem frei schrumpfenden Prüfkörper ist eine relative Längenabnahme gegeben.",
      "details": [
        [
          "Ausgangslänge",
          "60,00 mm"
        ],
        [
          "Lineare Schrumpfung",
          "0,70 %"
        ]
      ],
      "question": "Welche rechnerische Endlänge ergibt sich?",
      "rounding": "Runde auf zwei Nachkommastellen.",
      "options": [
        "60,42 mm",
        "59,30 mm",
        "59,79 mm",
        "59,58 mm"
      ],
      "correct": 3,
      "rechenweg": "1. Längenabnahme = 60,00 mm × 0,70 ÷ 100 = 0,42 mm\n2. Endlänge = 60,00 − 0,42 = 59,58 mm",
      "explanation": "Die Prozentangabe bezieht sich auf das ursprüngliche Längenmaß.",
      "merksatz": "Endmaß = Ausgangsmaß × (1 − Schrumpfungsanteil).",
      "topic": 3,
      "first": true
    },
    {
      "title": "Volumen nach Polymerisation",
      "situation": "Für einen frei schrumpfenden Kunststoffprüfkörper ist die Volumenschrumpfung angegeben.",
      "details": [
        [
          "Ausgangsvolumen",
          "12,00 cm³"
        ],
        [
          "Volumenschrumpfung",
          "4,00 %"
        ]
      ],
      "question": "Wie groß ist das rechnerische Endvolumen?",
      "rounding": "Runde auf zwei Nachkommastellen in cm³.",
      "options": [
        "12,48 cm³",
        "11,60 cm³",
        "11,52 cm³",
        "11,04 cm³"
      ],
      "correct": 2,
      "rechenweg": "1. Volumenabnahme = 12,00 cm³ × 4 ÷ 100 = 0,48 cm³\n2. Endvolumen = 12,00 − 0,48 = 11,52 cm³",
      "explanation": "Eine gegebene Volumenschrumpfung wird direkt auf das Volumen angewendet und nicht als lineare Schrumpfung interpretiert.",
      "merksatz": "Volumenprozente nicht mit Längenprozenten verwechseln.",
      "topic": 3,
      "first": false
    },
    {
      "title": "Kunststoffkosten für eine Basis",
      "situation": "Für einen Auftrag werden Pulver und Flüssigkeit anteilig berechnet.",
      "details": [
        [
          "Pulververbrauch",
          "18 g"
        ],
        [
          "Pulvergebinde",
          "1.000 g"
        ],
        [
          "Pulverpreis netto",
          "69,00 €"
        ],
        [
          "Flüssigkeitsverbrauch",
          "8 ml"
        ],
        [
          "Flüssigkeitsgebinde",
          "250 ml"
        ],
        [
          "Flüssigkeitspreis netto",
          "42,00 €"
        ]
      ],
      "question": "Wie hoch sind die gesamten Nettomaterialkosten für Pulver und Flüssigkeit?",
      "rounding": "Zwischenergebnisse ungerundet lassen; Endergebnis auf zwei Nachkommastellen runden.",
      "options": [
        "2,59 €",
        "2,58 €",
        "3,03 €",
        "2,42 €"
      ],
      "correct": 0,
      "rechenweg": "1. Pulver: 18 × 69,00 ÷ 1.000 = 1,242 €\n2. Flüssigkeit: 8 × 42,00 ÷ 250 = 1,344 €\n3. Summe = 2,586 € ≈ 2,59 €",
      "explanation": "Die Kosten beider Materialien werden nach ihrem jeweiligen Verbrauch anteilig ermittelt und erst am Ende gerundet.",
      "merksatz": "Verbrauch × Einheitspreis; Kosten addieren.",
      "topic": 4,
      "first": true
    },
    {
      "title": "Arbeits- und Materialkosten",
      "situation": "Für eine Reparatur werden die erfasste Arbeitszeit und die direkt zurechenbaren Materialkosten zusammengefasst.",
      "details": [
        [
          "Arbeitszeit",
          "42 min"
        ],
        [
          "Kalkulatorischer Stundensatz",
          "48,00 €/h"
        ],
        [
          "Materialkosten netto",
          "9,40 €"
        ]
      ],
      "question": "Wie hoch sind die angesetzten Netto-Arbeits- und Materialkosten zusammen?",
      "rounding": "Runde auf zwei Nachkommastellen.",
      "options": [
        "57,40 €",
        "29,56 €",
        "43,00 €",
        "42,20 €"
      ],
      "correct": 2,
      "rechenweg": "1. 42 min ÷ 60 = 0,70 h\n2. Arbeitskosten = 0,70 × 48,00 = 33,60 €\n3. 33,60 + 9,40 = 43,00 €",
      "explanation": "Minuten müssen in Dezimalstunden umgerechnet werden. Weitere Kosten sind in dieser Übungsaufgabe nicht enthalten.",
      "merksatz": "Minuten ÷ 60 × Stundensatz + Materialkosten.",
      "topic": 4,
      "first": false
    }
  ]
};
