window.TRAININGS = window.TRAININGS || {};
window.TRAININGS["lf12-rechnen"] = {
  "title": "LF 12 – Fachrechnen",
  "topics": [
    {
      "title": "Digitale Daten und Messgenauigkeit",
      "situation": "Fiktive Vergleichsmessungen an einem Referenzmodell; keine klinischen Passungstoleranzen.",
      "motto": "Einheiten und Messabweichungen sorgfältig umrechnen.",
      "count": 2,
      "task": "01 – Maßabweichung einer Referenzstrecke\n02 – Mittelwert einer Wiederholungsmessung"
    },
    {
      "title": "Statik und Kraftwirkung",
      "situation": "Idealisiertes mechanisches Rechenmodell, keine klinischen Belastungswerte.",
      "motto": "Kraft, Moment und Flächenbelastung unterscheiden.",
      "count": 2,
      "task": "03 – Hebelmoment einer Modellbrücke\n04 – Idealisierte Druckspannung"
    },
    {
      "title": "Bauraum und Geometrie",
      "situation": "Fiktive Versuchsquerschnitte zur Übung; keine Mindestmaße oder Implantatdimensionierungsregeln.",
      "motto": "Belegte Maße vom Gesamtmaß abziehen.",
      "count": 2,
      "task": "05 – Querschnitt eines Prüfkörpers\n06 – Platzreserve im Modellquerschnitt"
    },
    {
      "title": "Fertigung und Materialbedarf",
      "situation": "Fiktive Laborversuche mit mathematisch vorgegebenen Werten, keine Geräteeinstellungen.",
      "motto": "Grundbedarf und Prozentrechnung sicher anwenden.",
      "count": 2,
      "task": "07 – Harzbedarf einer Übungsserie\n08 – Volumen einer Demonstrationsprobe"
    },
    {
      "title": "Zeit und Kosten im Labor",
      "situation": "Fiktive Kalkulationswerte für Übungsaufträge, ohne weitere Zuschläge oder Steuern.",
      "motto": "Minuten in Stunden und Kosten korrekt summieren.",
      "count": 2,
      "task": "09 – Arbeitszeit einer CAD-Konstruktion\n10 – Komponenten und Arbeitsaufwand"
    }
  ],
  "questions": [
    {
      "question": "Wie groß ist die absolute Messabweichung in Mikrometern?",
      "options": [
        "18 µm",
        "1800 µm",
        "180 µm",
        "24 µm"
      ],
      "correct": 2,
      "explanation": "Die Rechnung gibt die Abweichung eines fiktiven Referenzabstands an.",
      "merksatz": "1 mm = 1000 µm.",
      "title": "Maßabweichung einer Referenzstrecke",
      "situation": "Ein Referenzmodell misst 24,00 mm. Der digital gemessene Abstand beträgt 24,18 mm.",
      "details": [
        [
          "Referenz",
          "24,00 mm"
        ],
        [
          "Scan",
          "24,18 mm"
        ]
      ],
      "rounding": "Ganze Mikrometer",
      "rechenweg": "1. Differenz = 24,18 − 24,00 = 0,18 mm\n2. 0,18 × 1000 = 180 µm",
      "topic": 0,
      "first": true
    },
    {
      "question": "Wie groß ist die mittlere Prüflänge?",
      "options": [
        "15,15 mm",
        "15,45 mm",
        "45,45 mm",
        "15,06 mm"
      ],
      "correct": 0,
      "explanation": "Der Mittelwert unterscheidet sich von einer Aussage über die Referenzgenauigkeit.",
      "merksatz": "Summe geteilt durch Messanzahl.",
      "title": "Mittelwert einer Wiederholungsmessung",
      "situation": "Drei fiktive digitale Messungen einer Prüflänge ergeben 15,12 mm, 15,18 mm und 15,15 mm.",
      "details": [
        [
          "Messungen",
          "15,12 / 15,18 / 15,15 mm"
        ]
      ],
      "rounding": "2 Nachkommastellen",
      "rechenweg": "1. Summe = 15,12 + 15,18 + 15,15 = 45,45 mm\n2. Mittelwert = 45,45 / 3 = 15,15 mm",
      "topic": 0,
      "first": false
    },
    {
      "question": "Welches rechnerische Drehmoment entsteht?",
      "options": [
        "72 Nmm",
        "720 Nmm",
        "11 Nmm",
        "98 Nmm"
      ],
      "correct": 1,
      "explanation": "Der Wert beschreibt nur das vorgegebene idealisierte Versuchsmodell.",
      "merksatz": "Kraft mal senkrechter Hebelarm.",
      "title": "Hebelmoment einer Modellbrücke",
      "situation": "Eine senkrechte Prüfkraft von 90 N greift in einem fiktiven Versuchsaufbau 8 mm vom Drehpunkt entfernt an.",
      "details": [
        [
          "Kraft",
          "90 N"
        ],
        [
          "Hebelarm",
          "8 mm"
        ]
      ],
      "rounding": "Ganze Nmm",
      "rechenweg": "1. M = F × l\n2. 90 × 8 = 720 Nmm",
      "topic": 1,
      "first": true
    },
    {
      "question": "Welche mittlere rechnerische Druckspannung ergibt sich?",
      "options": [
        "40,00 N/mm²",
        "160,00 N/mm²",
        "0,25 N/mm²",
        "4,00 N/mm²"
      ],
      "correct": 3,
      "explanation": "Reale Spannungsverteilungen sind nicht notwendigerweise gleichmäßig.",
      "merksatz": "Senkrechte Kraft durch Fläche.",
      "title": "Idealisierte Druckspannung",
      "situation": "Eine Fläche von 32 mm² wird in einer technischen Probe gleichmäßig mit 128 N senkrecht belastet.",
      "details": [
        [
          "Fläche",
          "32 mm²"
        ],
        [
          "Kraft",
          "128 N"
        ]
      ],
      "rounding": "2 Nachkommastellen",
      "rechenweg": "1. Spannung = Kraft / Fläche\n2. 128 / 32 = 4,00 N/mm²",
      "topic": 1,
      "first": false
    },
    {
      "question": "Welche radiale Wandstärke ergibt sich rechnerisch?",
      "options": [
        "1,60 mm",
        "4,60 mm",
        "3,20 mm",
        "0,80 mm"
      ],
      "correct": 0,
      "explanation": "Ein Durchmesser umfasst zwei gegenüberliegende Wandstärken.",
      "merksatz": "Durchmesserdifferenz halbieren.",
      "title": "Querschnitt eines Prüfkörpers",
      "situation": "Ein rotationssymmetrischer Prüfkörper hat außen 6,20 mm Durchmesser und innen eine zentrische Öffnung von 3,00 mm Durchmesser.",
      "details": [
        [
          "Außendurchmesser",
          "6,20 mm"
        ],
        [
          "Innendurchmesser",
          "3,00 mm"
        ]
      ],
      "rounding": "2 Nachkommastellen",
      "rechenweg": "1. Durchmesserdifferenz = 6,20 − 3,00 = 3,20 mm\n2. Radiale Dicke = 3,20 / 2 = 1,60 mm",
      "topic": 2,
      "first": true
    },
    {
      "question": "Wie viel rechnerischer Restplatz verbleibt?",
      "options": [
        "1,50 mm",
        "0,75 mm",
        "0,15 mm",
        "1,65 mm"
      ],
      "correct": 1,
      "explanation": "Der Restwert sagt nichts über eine klinische Eignung aus.",
      "merksatz": "Gesamt minus alle belegten Schichten.",
      "title": "Platzreserve im Modellquerschnitt",
      "situation": "In einem fiktiven digitalen Abschnitt sind 2,40 mm Gesamtplatz vorhanden. Zwei Funktionsschichten belegen 0,75 mm und 0,90 mm.",
      "details": [
        [
          "Gesamt",
          "2,40 mm"
        ],
        [
          "Schicht A",
          "0,75 mm"
        ],
        [
          "Schicht B",
          "0,90 mm"
        ]
      ],
      "rounding": "2 Nachkommastellen",
      "rechenweg": "1. Belegung = 0,75 + 0,90 = 1,65 mm\n2. Restplatz = 2,40 − 1,65 = 0,75 mm",
      "topic": 2,
      "first": false
    },
    {
      "question": "Welcher rechnerische Gesamtbedarf ergibt sich?",
      "options": [
        "32,0 ml",
        "52,0 ml",
        "38,4 ml",
        "33,6 ml"
      ],
      "correct": 2,
      "explanation": "Reserve bezieht sich auf den gesamten Grundbedarf.",
      "merksatz": "Grundbedarf mal Zuschlagsfaktor.",
      "title": "Harzbedarf einer Übungsserie",
      "situation": "Vier identische Demonstrationskörper benötigen jeweils 8 ml Harz. Es wird eine Reserve von 20 % auf den Gesamtgrundbedarf gerechnet.",
      "details": [
        [
          "Anzahl",
          "4"
        ],
        [
          "Harz je Körper",
          "8 ml"
        ],
        [
          "Reserve",
          "20 %"
        ]
      ],
      "rounding": "1 Nachkommastelle",
      "rechenweg": "1. Grundbedarf = 4 × 8 = 32 ml\n2. Gesamtbedarf = 32 × 1,20 = 38,4 ml",
      "topic": 3,
      "first": true
    },
    {
      "question": "Wie groß ist ihr geometrisches Volumen in Kubikzentimetern?",
      "options": [
        "1,20 cm³",
        "120,00 cm³",
        "12,00 cm³",
        "0,12 cm³"
      ],
      "correct": 0,
      "explanation": "Bei Volumina gilt eine kubische Einheitenumrechnung.",
      "merksatz": "1000 mm³ = 1 cm³.",
      "title": "Volumen einer Demonstrationsprobe",
      "situation": "Eine rechteckige Modellprobe misst 20 mm, 12 mm und 5 mm.",
      "details": [
        [
          "Länge",
          "20 mm"
        ],
        [
          "Breite",
          "12 mm"
        ],
        [
          "Höhe",
          "5 mm"
        ]
      ],
      "rounding": "2 Nachkommastellen",
      "rechenweg": "1. Volumen = 20 × 12 × 5 = 1200 mm³\n2. 1200 / 1000 = 1,20 cm³",
      "topic": 3,
      "first": false
    },
    {
      "question": "Wie lange dauert der Gesamtprozess rechnerisch?",
      "options": [
        "50 min",
        "65 min",
        "55 min",
        "75 min"
      ],
      "correct": 1,
      "explanation": "Aufeinanderfolgende Zeiten werden addiert.",
      "merksatz": "Arbeitsgänge vollständig summieren.",
      "title": "Arbeitszeit einer CAD-Konstruktion",
      "situation": "Dateneingang beansprucht 12 Minuten, Konstruktion 38 Minuten und Prüfung 15 Minuten.",
      "details": [
        [
          "Dateneingang",
          "12 min"
        ],
        [
          "Konstruktion",
          "38 min"
        ],
        [
          "Prüfung",
          "15 min"
        ]
      ],
      "rounding": "Ganze Minuten",
      "rechenweg": "1. Gesamt = 12 + 38 + 15\n2. Gesamt = 65 min",
      "topic": 4,
      "first": true
    },
    {
      "question": "Welche fiktive Gesamtsumme ergibt sich?",
      "options": [
        "63,00 €",
        "85,50 €",
        "141,00 €",
        "120,00 €"
      ],
      "correct": 3,
      "explanation": "Teilekosten und kalkulatorische Arbeitszeit werden addiert.",
      "merksatz": "Stundenanteil korrekt umrechnen.",
      "title": "Komponenten und Arbeitsaufwand",
      "situation": "Zwei fiktive Bauteile kosten je 28,50 €. Der kalkulatorische Stundensatz beträgt 84 €/h bei 45 Minuten Arbeitszeit.",
      "details": [
        [
          "Anzahl",
          "2"
        ],
        [
          "Preis je Teil",
          "28,50 €"
        ],
        [
          "Stundensatz",
          "84 €/h"
        ],
        [
          "Zeit",
          "45 min"
        ]
      ],
      "rounding": "2 Nachkommastellen",
      "rechenweg": "1. Teile = 2 × 28,50 = 57,00 €\n2. Arbeitszeit = 45 / 60 × 84 = 63,00 €\n3. Gesamt = 57,00 + 63,00 = 120,00 €",
      "topic": 4,
      "first": false
    }
  ]
};
