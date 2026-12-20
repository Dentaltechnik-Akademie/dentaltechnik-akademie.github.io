window.TRAININGS = window.TRAININGS || {};
window.TRAININGS["lf5-rechnen"] = {
  "title": "LF 5 – Fachrechnen",
  "topics": [
    {
      "title": "Platzangebot und Materialstärke",
      "situation": "Berechne geometrische Reserven anhand fiktiver Werkstoffvorgaben. Die Zahlen sind ausschließlich Rechenbeispiele.",
      "motto": "Raum prüfen. Materialstärke sichern.",
      "count": 2,
      "task": "01 – Platzreserve\n02 – Materialstärke nach Korrektur"
    },
    {
      "title": "Maßänderung und Kompensation",
      "situation": "Idealisierte lineare Maßänderungen an Prüfkörpern; keine allgemein gültigen Materialwerte.",
      "motto": "Prozentwerte in Faktoren umwandeln.",
      "count": 2,
      "task": "03 – Lineare Schrumpfung\n04 – Kompensiertes Ausgangsmaß"
    },
    {
      "title": "Hilfswerkstoffbedarf",
      "situation": "Für die analoge Kronengestaltung werden Masse, Volumen und Reserven anhand von Übungsdaten bestimmt.",
      "motto": "Materialbedarf nachvollziehbar planen.",
      "count": 2,
      "task": "05 – Modellierwachsmasse\n06 – Wachs mit Arbeitsreserve"
    },
    {
      "title": "Digitale Maße und Abweichungen",
      "situation": "Mikrometer und Millimeter sicher umrechnen und Messwerte vergleichen. Alle Zahlen sind fiktive Geometriewerte.",
      "motto": "Einheiten zuerst vereinheitlichen.",
      "count": 2,
      "task": "07 – Umrechnung des Abstands\n08 – Abstandsdifferenz"
    },
    {
      "title": "Material- und Arbeitskosten",
      "situation": "Rechne mit vorgegebenen Netto-Beispielpreisen. Weitere Zuschläge sind nicht enthalten.",
      "motto": "Verbrauch und Zeit wirtschaftlich erfassen.",
      "count": 2,
      "task": "09 – Verbrauchskosten\n10 – Arbeits- und Materialkosten"
    }
  ],
  "questions": [
    {
      "question": "Wie groß ist die geometrische Reserve?",
      "options": [
        "1,50 mm",
        "0,60 mm",
        "3,00 mm",
        "0,40 mm"
      ],
      "correct": 1,
      "explanation": "Die Differenz ergibt die rechnerische Reserve. Weitere Anforderungen sind separat zu prüfen.",
      "merksatz": "Reserve = verfügbarer Raum minus Vorgabe.",
      "title": "Platzreserve",
      "situation": "Für Zahn 26 ergibt eine CAD-Messung ein verfügbares Platzangebot von 1,80 mm. Im Übungsmodell sind 1,20 mm Materialstärke vorgesehen.",
      "details": [
        [
          "Platzangebot",
          "1,80 mm"
        ],
        [
          "Vorgabe",
          "1,20 mm"
        ]
      ],
      "rounding": "2 Nachkommastellen",
      "rechenweg": "1. Reserve = Platzangebot − Vorgabe\n2. 1,80 mm − 1,20 mm = 0,60 mm",
      "topic": 0,
      "first": true
    },
    {
      "question": "Welche Materialstärke und Reserve verbleiben?",
      "options": [
        "1,17 mm; Reserve 0,17 mm",
        "1,43 mm; Reserve 0,43 mm",
        "1,07 mm; Reserve 0,07 mm",
        "0,97 mm; Unterschreitung 0,03 mm"
      ],
      "correct": 2,
      "explanation": "Die berechnete Stelle liegt noch 0,07 mm über der beispielhaften Mindeststärke.",
      "merksatz": "Nach Korrektur erneut messen.",
      "title": "Materialstärke nach Korrektur",
      "situation": "Eine Stelle des Entwurfs ist 1,25 mm dick. Zur Formkorrektur werden rechnerisch 0,18 mm entfernt. Die fiktive Mindeststärke beträgt 1,00 mm.",
      "details": [
        [
          "Ausgangsstärke",
          "1,25 mm"
        ],
        [
          "Abtrag",
          "0,18 mm"
        ],
        [
          "Übungsvorgabe",
          "1,00 mm"
        ]
      ],
      "rounding": "2 Nachkommastellen",
      "rechenweg": "1. 1,25 − 0,18 = 1,07 mm\n2. 1,07 − 1,00 = 0,07 mm",
      "topic": 0,
      "first": false
    },
    {
      "question": "Welche Länge ergibt sich rechnerisch?",
      "options": [
        "9,50 mm",
        "9,95 mm",
        "9,995 mm",
        "10,05 mm"
      ],
      "correct": 1,
      "explanation": "Eine Schrumpfung verringert das Ausgangsmaß um 0,05 mm.",
      "merksatz": "Endmaß = Anfangsmaß × Schrumpfungsfaktor.",
      "title": "Lineare Schrumpfung",
      "situation": "Ein frei schrumpfender Prüfkörper misst vor der Maßänderung 10,00 mm.",
      "details": [
        [
          "Ausgangslänge",
          "10,00 mm"
        ],
        [
          "Lineare Schrumpfung",
          "0,5 %"
        ]
      ],
      "rounding": "2 Nachkommastellen",
      "rechenweg": "1. 0,5 % = 0,005\n2. 10,00 × (1 − 0,005) = 9,95 mm",
      "topic": 1,
      "first": true
    },
    {
      "question": "Wie groß muss das Ausgangsmaß sein?",
      "options": [
        "9,90 mm",
        "11,00 mm",
        "10,01 mm",
        "10,10 mm"
      ],
      "correct": 3,
      "explanation": "Zur Rückrechnung wird das gewünschte Endmaß durch den Restfaktor geteilt.",
      "merksatz": "Rückrechnung: Zielmaß durch Restfaktor.",
      "title": "Kompensiertes Ausgangsmaß",
      "situation": "Ein idealisierter Prüfkörper soll nach einer linearen Maßabnahme von 1 % exakt 10,00 mm lang sein.",
      "details": [
        [
          "Zielmaß",
          "10,00 mm"
        ],
        [
          "Lineare Abnahme",
          "1 %"
        ]
      ],
      "rounding": "2 Nachkommastellen",
      "rechenweg": "1. Restfaktor = 1 − 0,01 = 0,99\n2. 10,00 / 0,99 = 10,1010… mm ≈ 10,10 mm",
      "topic": 1,
      "first": false
    },
    {
      "question": "Welche Masse ergibt sich?",
      "options": [
        "0,432 g",
        "1,380 g",
        "0,900 g",
        "0,533 g"
      ],
      "correct": 0,
      "explanation": "Masse ist das Produkt aus Volumen und Dichte.",
      "merksatz": "Masse = Dichte mal Volumen.",
      "title": "Modellierwachsmasse",
      "situation": "Eine Modellation hat ein rechnerisches Volumen von 0,48 cm³. Die Beispieldichte beträgt 0,90 g/cm³.",
      "details": [
        [
          "Volumen",
          "0,48 cm³"
        ],
        [
          "Dichte",
          "0,90 g/cm³"
        ]
      ],
      "rounding": "3 Nachkommastellen",
      "rechenweg": "1. m = Dichte × V\n2. 0,90 × 0,48 = 0,432 g",
      "topic": 2,
      "first": true
    },
    {
      "question": "Wie viel Wachs wird eingeplant?",
      "options": [
        "0,68 g",
        "0,95 g",
        "0,92 g",
        "1,20 g"
      ],
      "correct": 2,
      "explanation": "Der Zuschlag bezieht sich auf den angegebenen Nettobedarf.",
      "merksatz": "Gesamtbedarf = Nettobedarf plus Reserve.",
      "title": "Wachs mit Arbeitsreserve",
      "situation": "Für zwei Modellationen wird ein Nettobedarf von 0,80 g ermittelt. Auf diesen Bedarf werden 15 % Reserve aufgeschlagen.",
      "details": [
        [
          "Nettobedarf",
          "0,80 g"
        ],
        [
          "Reserve",
          "15 %"
        ]
      ],
      "rounding": "2 Nachkommastellen",
      "rechenweg": "1. 0,80 × 0,15 = 0,12 g\n2. 0,80 + 0,12 = 0,92 g",
      "topic": 2,
      "first": false
    },
    {
      "question": "Wie groß ist der Abstand in Millimetern?",
      "options": [
        "0,80 mm",
        "0,008 mm",
        "8,00 mm",
        "0,08 mm"
      ],
      "correct": 3,
      "explanation": "Beim Umrechnen von Mikrometern in Millimeter wird durch 1000 geteilt.",
      "merksatz": "µm in mm: durch 1000.",
      "title": "Umrechnung des Abstands",
      "situation": "Im Übungsdatensatz wird ein Abstand von 80 µm angegeben.",
      "details": [
        [
          "Abstand",
          "80 µm"
        ],
        [
          "Umrechnungsfaktor",
          "1000 µm je mm"
        ]
      ],
      "rounding": "2 Nachkommastellen",
      "rechenweg": "1. 1 mm = 1000 µm\n2. 80 / 1000 = 0,08 mm",
      "topic": 3,
      "first": true
    },
    {
      "question": "Um wie viel liegt der Prüfwert über dem Vergleichswert?",
      "options": [
        "50 µm",
        "58 µm",
        "70 µm",
        "190 µm"
      ],
      "correct": 0,
      "explanation": "Nur Werte mit derselben Einheit lassen sich direkt subtrahieren.",
      "merksatz": "Vor dem Vergleich Einheiten angleichen.",
      "title": "Abstandsdifferenz",
      "situation": "Ein Prüfwert beträgt 0,12 mm. Der vorgegebene Vergleichswert im Übungsdatensatz beträgt 70 µm.",
      "details": [
        [
          "Prüfwert",
          "0,12 mm"
        ],
        [
          "Vergleichswert",
          "70 µm"
        ]
      ],
      "rounding": "Ganze Mikrometer",
      "rechenweg": "1. 0,12 mm × 1000 = 120 µm\n2. 120 − 70 = 50 µm",
      "topic": 3,
      "first": false
    },
    {
      "question": "Wie hoch sind die Verbrauchskosten?",
      "options": [
        "12,00 €",
        "1,08 €",
        "5,40 €",
        "0,90 €"
      ],
      "correct": 1,
      "explanation": "Der Preis je Gramm wird mit der Verbrauchsmenge multipliziert.",
      "merksatz": "Verbrauchskosten = Menge mal Einheitspreis.",
      "title": "Verbrauchskosten",
      "situation": "Eine Packung Modellierwachs enthält 500 g und kostet 45,00 €. Für einen Übungsauftrag werden insgesamt 12 g verbraucht.",
      "details": [
        [
          "Packung",
          "500 g"
        ],
        [
          "Preis",
          "45,00 €"
        ],
        [
          "Verbrauch",
          "12 g"
        ]
      ],
      "rounding": "2 Nachkommastellen",
      "rechenweg": "1. 45,00 € / 500 g = 0,09 €/g\n2. 12 × 0,09 € = 1,08 €",
      "topic": 4,
      "first": true
    },
    {
      "question": "Wie hoch sind Arbeits- und Materialkosten zusammen?",
      "options": [
        "36,40 €",
        "54,40 €",
        "30,00 €",
        "41,90 €"
      ],
      "correct": 0,
      "explanation": "Minuten müssen für die Multiplikation mit einem Stundensatz in Stunden umgerechnet werden.",
      "merksatz": "Zeit in Stunden mal Stundensatz, plus Material.",
      "title": "Arbeits- und Materialkosten",
      "situation": "Die Kronengestaltung dauert 37,5 Minuten. Der angesetzte Stundensatz beträgt 48,00 €, Materialkosten 6,40 €.",
      "details": [
        [
          "Zeit",
          "37,5 min"
        ],
        [
          "Stundensatz",
          "48,00 €/h"
        ],
        [
          "Material",
          "6,40 €"
        ]
      ],
      "rounding": "2 Nachkommastellen",
      "rechenweg": "1. 37,5 / 60 = 0,625 h\n2. 0,625 × 48,00 € = 30,00 €\n3. 30,00 € + 6,40 € = 36,40 €",
      "topic": 4,
      "first": false
    }
  ]
};
