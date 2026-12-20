window.TRAININGS = window.TRAININGS || {};
window.TRAININGS["lf13-rechnen"] = {
  "title": "LF 13 – Fachrechnen",
  "topics": [
    {
      "title": "Platzanalyse und Messgenauigkeit",
      "situation": "Fiktive Modellmessungen für mathematische Übungen; keine individuellen Behandlungsmaße.",
      "motto": "Platzangebot und Platzbedarf unterscheiden.",
      "count": 2,
      "task": "01 – Platzbilanz einer Modellseite\n02 – Messabweichung einer Referenzstrecke"
    },
    {
      "title": "Schraubengeometrie und Wege",
      "situation": "Reine technische Demonstrationsmodelle, keine klinischen Aktivierungsvorgaben.",
      "motto": "Umdrehungsanteile und rechnerische Wege bestimmen.",
      "count": 2,
      "task": "03 – Gewindesteigung eines Prüfmodells\n04 – Vergleich geometrischer Auslenkungen"
    },
    {
      "title": "Drahtmechanik und Geometrie",
      "situation": "Fiktive technische Prüfkörper und Kräfte; keine therapeutischen Kraftwerte.",
      "motto": "Moment und Querschnitt unterscheiden.",
      "count": 2,
      "task": "05 – Hebelmoment einer Prüfbelastung\n06 – Querschnitt einer Rundprobe"
    },
    {
      "title": "Material und Fertigung",
      "situation": "Fiktive Mengen, keine Misch- oder Verarbeitungsanleitung.",
      "motto": "Materialbedarf und Geometrie berechnen.",
      "count": 2,
      "task": "07 – Materialreserve einer Übungsserie\n08 – Volumen einer quaderförmigen Probe"
    },
    {
      "title": "Zeit und Kosten",
      "situation": "Fiktive Laborwerte für Übungsaufträge.",
      "motto": "Arbeitszeit und Materialaufwand kalkulieren.",
      "count": 2,
      "task": "09 – Arbeitszeit einer Gerätefertigung\n10 – Bauteile und Arbeitsaufwand"
    }
  ],
  "questions": [
    {
      "question": "Welche rechnerische Platzbilanz (Angebot minus Bedarf) ergibt sich?",
      "options": [
        "-1,6 mm",
        "+2,6 mm",
        "-2,6 mm",
        "+1,6 mm"
      ],
      "correct": 0,
      "explanation": "Das negative Ergebnis bezeichnet einen rechnerischen Platzmangel in diesem Modellabschnitt.",
      "merksatz": "Angebot minus Bedarf.",
      "title": "Platzbilanz einer Modellseite",
      "situation": "Im Modellabschnitt stehen 26,8 mm Zahnbogenraum zur Verfügung; die Summe der zugeordneten Zahnbreiten beträgt 28,4 mm.",
      "details": [
        [
          "Raum",
          "26,8 mm"
        ],
        [
          "Bedarf",
          "28,4 mm"
        ]
      ],
      "rounding": "1 Nachkommastelle",
      "rechenweg": "1. Bilanz = Angebot − Bedarf\n2. 26,8 − 28,4 = −1,6 mm",
      "topic": 0,
      "first": true
    },
    {
      "question": "Wie groß ist die relative positive Maßabweichung?",
      "options": [
        "0,40 %",
        "1,40 %",
        "4,00 %",
        "0,14 %"
      ],
      "correct": 0,
      "explanation": "Bezugsgröße ist die Referenzlänge.",
      "merksatz": "Differenz durch Referenzwert mal 100.",
      "title": "Messabweichung einer Referenzstrecke",
      "situation": "Eine Prüflänge beträgt auf der Referenz 35,00 mm und im Datensatz 35,14 mm.",
      "details": [
        [
          "Referenz",
          "35,00 mm"
        ],
        [
          "Datensatz",
          "35,14 mm"
        ]
      ],
      "rounding": "2 Nachkommastellen",
      "rechenweg": "1. Differenz = 35,14 − 35,00 = 0,14 mm\n2. Abweichung = 0,14 / 35,00 × 100 = 0,40 %",
      "topic": 0,
      "first": false
    },
    {
      "question": "Welchen Weg legt der Modellzeiger zurück?",
      "options": [
        "0,80 mm",
        "0,53 mm",
        "1,20 mm",
        "1,50 mm"
      ],
      "correct": 2,
      "explanation": "Das Beispiel ist eine abstrakte mechanische Rechnung, kein Aktivierungsschema für Patienten.",
      "merksatz": "Weg = Steigung mal Umdrehungen.",
      "title": "Gewindesteigung eines Prüfmodells",
      "situation": "Eine Demonstrationsspindel bewegt einen Zeiger pro voller Umdrehung rechnerisch um 0,80 mm.",
      "details": [
        [
          "Steigung",
          "0,80 mm/U"
        ],
        [
          "Drehung",
          "1,5 U"
        ]
      ],
      "rounding": "2 Nachkommastellen",
      "rechenweg": "1. Weg = Steigung × Umdrehungszahl\n2. 0,80 × 1,5 = 1,20 mm",
      "topic": 1,
      "first": true
    },
    {
      "question": "Wie groß ist der Gesamtweg?",
      "options": [
        "0,20 mm",
        "0,55 mm",
        "1,45 mm",
        "1,10 mm"
      ],
      "correct": 3,
      "explanation": "Gleichgerichtete Teilwege werden addiert.",
      "merksatz": "Teilwege summieren.",
      "title": "Vergleich geometrischer Auslenkungen",
      "situation": "Ein Zeiger einer Demonstrationsvorrichtung legt zuerst 0,65 mm, dann weitere 0,45 mm in derselben Richtung zurück.",
      "details": [
        [
          "Weg A",
          "0,65 mm"
        ],
        [
          "Weg B",
          "0,45 mm"
        ]
      ],
      "rounding": "2 Nachkommastellen",
      "rechenweg": "1. Gesamt = 0,65 + 0,45\n2. Gesamt = 1,10 mm",
      "topic": 1,
      "first": false
    },
    {
      "question": "Welches rechnerische Moment entsteht?",
      "options": [
        "180 Nmm",
        "125 Nmm",
        "215 Nmm",
        "270 Nmm"
      ],
      "correct": 0,
      "explanation": "Das Ergebnis gilt für den vorgegebenen idealisierten Versuchsaufbau.",
      "merksatz": "Moment = Kraft mal senkrechter Hebelarm.",
      "title": "Hebelmoment einer Prüfbelastung",
      "situation": "Eine Kraft von 12 N greift in einem Prüfaufbau senkrecht im Abstand 15 mm zur Drehachse an.",
      "details": [
        [
          "Kraft",
          "12 N"
        ],
        [
          "Hebelarm",
          "15 mm"
        ]
      ],
      "rounding": "Ganze Nmm",
      "rechenweg": "1. M = F × l\n2. 12 × 15 = 180 Nmm",
      "topic": 2,
      "first": true
    },
    {
      "question": "Welche Querschnittsfläche ergibt sich?",
      "options": [
        "4,52 mm²",
        "0,57 mm²",
        "1,13 mm²",
        "3,77 mm²"
      ],
      "correct": 2,
      "explanation": "Der Radius entspricht dem halben Durchmesser.",
      "merksatz": "Kreisfläche = π × r².",
      "title": "Querschnitt einer Rundprobe",
      "situation": "Ein runder Demonstrationsdraht besitzt einen Durchmesser von 1,20 mm. Verwende π ≈ 3,1416.",
      "details": [
        [
          "Durchmesser",
          "1,20 mm"
        ],
        [
          "π",
          "3,1416"
        ]
      ],
      "rounding": "2 Nachkommastellen",
      "rechenweg": "1. Radius = 0,60 mm\n2. A = π × r² = 3,1416 × 0,36 ≈ 1,13 mm²",
      "topic": 2,
      "first": false
    },
    {
      "question": "Welche Gesamtmenge ist rechnerisch einzuplanen?",
      "options": [
        "39,50 g",
        "45,00 g",
        "37,50 g",
        "42,00 g"
      ],
      "correct": 3,
      "explanation": "Die Reserve bezieht sich auf die Gesamtgrundmenge.",
      "merksatz": "Grundmenge × Zuschlagsfaktor.",
      "title": "Materialreserve einer Übungsserie",
      "situation": "Fünf Übungskörper benötigen jeweils 7,5 g eines Modellmaterials. Auf den Gesamtgrundbedarf werden 12 % Reserve gerechnet.",
      "details": [
        [
          "Anzahl",
          "5"
        ],
        [
          "Material",
          "7,5 g je Körper"
        ],
        [
          "Reserve",
          "12 %"
        ]
      ],
      "rounding": "2 Nachkommastellen",
      "rechenweg": "1. Grundbedarf = 5 × 7,5 = 37,50 g\n2. 37,50 × 1,12 = 42,00 g",
      "topic": 3,
      "first": true
    },
    {
      "question": "Wie groß ist das Volumen in cm³?",
      "options": [
        "4,00 cm³",
        "1,60 cm³",
        "16,00 cm³",
        "0,16 cm³"
      ],
      "correct": 1,
      "explanation": "Die Umrechnung erfolgt über die dritte Potenz der Längeneinheit.",
      "merksatz": "1000 mm³ = 1 cm³.",
      "title": "Volumen einer quaderförmigen Probe",
      "situation": "Ein Demonstrationskörper hat 25 mm Länge, 16 mm Breite und 4 mm Dicke.",
      "details": [
        [
          "Länge",
          "25 mm"
        ],
        [
          "Breite",
          "16 mm"
        ],
        [
          "Dicke",
          "4 mm"
        ]
      ],
      "rounding": "2 Nachkommastellen",
      "rechenweg": "1. V = 25 × 16 × 4 = 1600 mm³\n2. 1600 / 1000 = 1,60 cm³",
      "topic": 3,
      "first": false
    },
    {
      "question": "Wie hoch ist der gesamte Zeitaufwand?",
      "options": [
        "85 min",
        "75 min",
        "65 min",
        "60 min"
      ],
      "correct": 1,
      "explanation": "Alle aufeinanderfolgenden Arbeitsabschnitte werden addiert.",
      "merksatz": "Zeiten summieren.",
      "title": "Arbeitszeit einer Gerätefertigung",
      "situation": "Für Entwurf, Fertigung und Kontrolle werden 18, 42 und 15 Minuten angesetzt.",
      "details": [
        [
          "Entwurf",
          "18 min"
        ],
        [
          "Fertigung",
          "42 min"
        ],
        [
          "Kontrolle",
          "15 min"
        ]
      ],
      "rounding": "Ganze Minuten",
      "rechenweg": "1. Gesamt = 18 + 42 + 15\n2. Gesamt = 75 min",
      "topic": 4,
      "first": true
    },
    {
      "question": "Welche Gesamtsumme ergibt sich ohne weitere Zuschläge?",
      "options": [
        "58,80 €",
        "64,80 €",
        "22,80 €",
        "42,00 €"
      ],
      "correct": 1,
      "explanation": "Zeit- und Teilekosten werden addiert.",
      "merksatz": "Minuten durch 60 in Stunden umrechnen.",
      "title": "Bauteile und Arbeitsaufwand",
      "situation": "Die fiktiven Bauteile kosten 14,50 € und 8,30 €. Die Arbeitszeit beträgt 35 Minuten bei 72 €/h kalkulatorischem Satz.",
      "details": [
        [
          "Teil A",
          "14,50 €"
        ],
        [
          "Teil B",
          "8,30 €"
        ],
        [
          "Zeit",
          "35 min"
        ],
        [
          "Satz",
          "72 €/h"
        ]
      ],
      "rounding": "2 Nachkommastellen",
      "rechenweg": "1. Teile = 14,50 + 8,30 = 22,80 €\n2. Zeitkosten = 35 / 60 × 72 = 42,00 €\n3. Gesamt = 64,80 €",
      "topic": 4,
      "first": false
    }
  ]
};
