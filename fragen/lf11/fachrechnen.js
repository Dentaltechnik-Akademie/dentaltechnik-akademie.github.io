window.TRAININGS = window.TRAININGS || {};
window.TRAININGS["lf11-rechnen"] = {
  "title": "LF 11 – Fachrechnen",
  "topics": [
    {
      "title": "Haltekraft und Messwerte",
      "situation": "Idealisiertes Reibungsmodell und fiktive Prüfstands-Messwerte. Keine Sollwerte für tatsächliche Verankerungen.",
      "motto": "Reibkraft und Messwertstatistik unterscheiden.",
      "count": 2,
      "task": "01 – Reibkraft eines Prüfkörpers\n02 – Mittlere Abzugskraft"
    },
    {
      "title": "Statik und Sattellagerung",
      "situation": "Vereinfachte Modelle mit fiktiven, senkrecht wirkenden Kräften und idealisiertem Lager. Keine individuellen Belastungsgrenzen.",
      "motto": "Moment und mittlerer Druck unterscheiden.",
      "count": 2,
      "task": "03 – Hebelmoment eines Sattels\n04 – Mittlere Flächenbelastung"
    },
    {
      "title": "Passungsgeometrie und Platz",
      "situation": "Fiktive Modellquerschnitte; keine Herstellervorgabe für Konuswinkel oder Doppelkronenstärken.",
      "motto": "Radius, Durchmesser und Schichtstärke sauber unterscheiden.",
      "count": 2,
      "task": "05 – Radiusänderung eines Modellkonus\n06 – Querschnitt einer Modell-Doppelkrone"
    },
    {
      "title": "Fügetechnik und Maßänderung",
      "situation": "Idealisiertes Rechenmodell mit fiktiver Klebefläche und frei expandierendem Stab. Keine Freigabe- oder Prozessgrenzwerte.",
      "motto": "Fügegeometrie und thermische Maße berechnen.",
      "count": 2,
      "task": "07 – Mittlere Schubspannung\n08 – Thermisches Längenmaß"
    },
    {
      "title": "Material- und Reparaturkalkulation",
      "situation": "Fiktive Materialmengen und Kosten für eine Laborplanung ohne weitere Zuschläge. Keine Herstellerrezepturen oder Preisvorgaben.",
      "motto": "Grundbedarf mit Zuschlag, Zeit in Stunden.",
      "count": 2,
      "task": "09 – Gerüstmaterial mit Reserve\n10 – Reparaturkosten"
    }
  ],
  "questions": [
    {
      "question": "Wie groß ist die rechnerische Reibkraft im Coulomb-Modell?",
      "options": [
        "7,00 N",
        "28,25 N",
        "112,00 N",
        "0,70 N"
      ],
      "correct": 0,
      "explanation": "Das einfache Modell betrachtet einen idealisierten Reibkontakt, nicht den tatsächlichen Halt einer Prothese.",
      "merksatz": "Reibkraft = Reibwert mal Normalkraft.",
      "title": "Reibkraft eines Prüfkörpers",
      "situation": "Ein idealisierter Prüfkörper erfährt eine Normalkraft von 28 N. Für die Übung gilt ein Reibungskoeffizient von 0,25.",
      "details": [
        [
          "Normalkraft",
          "28 N"
        ],
        [
          "Reibungskoeffizient",
          "0,25"
        ]
      ],
      "rounding": "2 Nachkommastellen",
      "rechenweg": "1. Reibkraft = Reibungskoeffizient × Normalkraft\n2. 0,25 × 28 = 7,00 N",
      "topic": 0,
      "first": true
    },
    {
      "question": "Welcher rechnerische Mittelwert ergibt sich?",
      "options": [
        "7,2 N",
        "6,8 N",
        "20,4 N",
        "0,8 N"
      ],
      "correct": 1,
      "explanation": "Der Mittelwert ist eine statistische Kenngröße, nicht automatisch ein klinischer Sollwert.",
      "merksatz": "Summe der Werte durch Anzahl.",
      "title": "Mittlere Abzugskraft",
      "situation": "Drei fiktive Prüfstandsmessungen einer Laborprobe ergeben 6,4 N, 6,8 N und 7,2 N.",
      "details": [
        [
          "Messungen",
          "6,4 N / 6,8 N / 7,2 N"
        ]
      ],
      "rounding": "1 Nachkommastelle",
      "rechenweg": "1. Summe = 6,4 + 6,8 + 7,2 = 20,4 N\n2. 20,4 / 3 = 6,8 N",
      "topic": 0,
      "first": false
    },
    {
      "question": "Welches rechnerische Moment ergibt sich?",
      "options": [
        "72 Nmm",
        "720 Nmm",
        "5 Nmm",
        "600 Nmm"
      ],
      "correct": 1,
      "explanation": "Der Wert beschreibt ein idealisiertes Moment um die angegebene Achse.",
      "merksatz": "Kraft mal senkrechter Hebelarm.",
      "title": "Hebelmoment eines Sattels",
      "situation": "Eine senkrechte Übungskraft von 60 N wirkt an einem Modellhebel im Abstand von 12 mm zur Drehachse.",
      "details": [
        [
          "Kraft",
          "60 N"
        ],
        [
          "Hebelarm",
          "12 mm"
        ]
      ],
      "rounding": "Ganze Nmm",
      "rechenweg": "1. M = F × l\n2. 60 × 12 = 720 Nmm",
      "topic": 1,
      "first": true
    },
    {
      "question": "Welcher mittlere Druck entsteht rechnerisch?",
      "options": [
        "0,20 N/mm²",
        "0,02 N/mm²",
        "11,52 N/mm²",
        "5,00 N/mm²"
      ],
      "correct": 0,
      "explanation": "In realen Prothesenlagern verteilt sich der Druck nicht notwendigerweise gleichmäßig.",
      "merksatz": "Druck = Kraft durch Fläche.",
      "title": "Mittlere Flächenbelastung",
      "situation": "Auf eine idealisiert gleichmäßig belastete Übungsfläche von 240 mm² wirkt eine Kraft von 48 N.",
      "details": [
        [
          "Kraft",
          "48 N"
        ],
        [
          "Fläche",
          "240 mm²"
        ]
      ],
      "rounding": "2 Nachkommastellen",
      "rechenweg": "1. Druck = Kraft / Fläche\n2. 48 / 240 = 0,20 N/mm²",
      "topic": 1,
      "first": false
    },
    {
      "question": "Wie groß ist die Differenz der zugehörigen Radien?",
      "options": [
        "1,60 mm",
        "0,40 mm",
        "0,80 mm",
        "0,20 mm"
      ],
      "correct": 1,
      "explanation": "Ein Radius ist der halbe Durchmesser.",
      "merksatz": "Durchmesserdifferenz halbieren.",
      "title": "Radiusänderung eines Modellkonus",
      "situation": "Ein rotationssymmetrischer Modellkonus besitzt auf einer Messhöhe einen Durchmesser von 6,40 mm und auf einer anderen 5,60 mm.",
      "details": [
        [
          "Großer Durchmesser",
          "6,40 mm"
        ],
        [
          "Kleiner Durchmesser",
          "5,60 mm"
        ]
      ],
      "rounding": "2 Nachkommastellen",
      "rechenweg": "1. Durchmesserdifferenz = 6,40 − 5,60 = 0,80 mm\n2. Radiusdifferenz = 0,80 / 2 = 0,40 mm",
      "topic": 2,
      "first": true
    },
    {
      "question": "Wie viel rechnerischer Platz bleibt für die übrige Schichtgestaltung?",
      "options": [
        "1,02 mm",
        "1,53 mm",
        "0,98 mm",
        "1,12 mm"
      ],
      "correct": 2,
      "explanation": "Alle belegten Bereiche werden vom Gesamtmaß abgezogen.",
      "merksatz": "Gesamtplatz minus belegte Schichten.",
      "title": "Querschnitt einer Modell-Doppelkrone",
      "situation": "Im fiktiven Schnitt stehen 2,10 mm Gesamtplatz bereit. Für Befestigung, Primärteil, Passungsraum und Sekundärteil sind 0,08 mm, 0,55 mm, 0,04 mm und 0,45 mm vorgesehen.",
      "details": [
        [
          "Gesamt",
          "2,10 mm"
        ],
        [
          "Befestigungsraum",
          "0,08 mm"
        ],
        [
          "Primärteil",
          "0,55 mm"
        ],
        [
          "Passungsraum",
          "0,04 mm"
        ],
        [
          "Sekundärteil",
          "0,45 mm"
        ]
      ],
      "rounding": "2 Nachkommastellen",
      "rechenweg": "1. Belegung = 0,08 + 0,55 + 0,04 + 0,45 = 1,12 mm\n2. 2,10 − 1,12 = 0,98 mm",
      "topic": 2,
      "first": false
    },
    {
      "question": "Welche mittlere rechnerische Schubspannung ergibt sich?",
      "options": [
        "1125,00 N/mm²",
        "0,20 N/mm²",
        "5,00 N/mm²",
        "7,50 N/mm²"
      ],
      "correct": 2,
      "explanation": "Das Modell geht von gleichmäßiger Belastung aus und erfasst keine Spannungsspitzen.",
      "merksatz": "Tangentialkraft durch Fügefläche.",
      "title": "Mittlere Schubspannung",
      "situation": "Eine Modellklebefuge mit 15 mm² Fläche wird mit einer tangentialen Kraft von 75 N beansprucht.",
      "details": [
        [
          "Kraft",
          "75 N"
        ],
        [
          "Fügefläche",
          "15 mm²"
        ]
      ],
      "rounding": "2 Nachkommastellen",
      "rechenweg": "1. Schubspannung = Kraft / Fläche\n2. 75 / 15 = 5,00 N/mm²",
      "topic": 3,
      "first": true
    },
    {
      "question": "Wie groß ist die rechnerische Längenzunahme?",
      "options": [
        "0,012 mm",
        "1,200 mm",
        "0,480 mm",
        "0,120 mm"
      ],
      "correct": 3,
      "explanation": "Die freie Ausdehnung eines Prüfkörpers bildet keine reale verspannte Fügezone ab.",
      "merksatz": "WAK mal Länge mal Temperaturdifferenz.",
      "title": "Thermisches Längenmaß",
      "situation": "Ein idealisiert frei expandierender Metallstab ist 30 mm lang. Der fiktive WAK beträgt 16 × 10^-6 K^-1. Die Temperatur steigt um 250 K.",
      "details": [
        [
          "Länge",
          "30 mm"
        ],
        [
          "WAK",
          "16 × 10^-6 K^-1"
        ],
        [
          "Temperaturzunahme",
          "250 K"
        ]
      ],
      "rounding": "3 Nachkommastellen",
      "rechenweg": "1. Längenänderung = WAK × Länge × Temperaturänderung\n2. 0,000016 × 30 × 250 = 0,120 mm",
      "topic": 3,
      "first": false
    },
    {
      "question": "Wie groß ist der rechnerische Gesamtbedarf?",
      "options": [
        "21,50 g",
        "19,25 g",
        "14,25 g",
        "23,75 g"
      ],
      "correct": 3,
      "explanation": "Die Reserve wird auf die gesamte Grundmasse aufgeschlagen.",
      "merksatz": "Erst Gesamtmenge, dann Zuschlag.",
      "title": "Gerüstmaterial mit Reserve",
      "situation": "Für zwei Übungsgerüste werden je 9,5 g Legierung eingeplant. Eine zusätzliche Reserve von 25 % bezieht sich auf den Gesamtgrundbedarf.",
      "details": [
        [
          "Anzahl",
          "2"
        ],
        [
          "Material je Gerüst",
          "9,5 g"
        ],
        [
          "Reserve",
          "25 %"
        ]
      ],
      "rounding": "2 Nachkommastellen",
      "rechenweg": "1. Grundbedarf = 2 × 9,5 = 19,00 g\n2. 19,00 × 1,25 = 23,75 g",
      "topic": 4,
      "first": true
    },
    {
      "question": "Welcher kalkulierte Gesamtaufwand ergibt sich?",
      "options": [
        "59,80 €",
        "42,00 €",
        "53,80 €",
        "89,80 €"
      ],
      "correct": 0,
      "explanation": "Die Arbeitszeitkosten werden mit dem Ersatzteilpreis addiert.",
      "merksatz": "Minuten durch 60, dann Kosten addieren.",
      "title": "Reparaturkosten",
      "situation": "Ein fiktiver Halteeinsatz kostet 17,80 €. Die Arbeitszeit beträgt 35 Minuten bei einem kalkulatorischen Stundensatz von 72 €/h. Weitere Kosten sind nicht einzubeziehen.",
      "details": [
        [
          "Ersatzteil",
          "17,80 €"
        ],
        [
          "Arbeitszeit",
          "35 min"
        ],
        [
          "Stundensatz",
          "72 €/h"
        ]
      ],
      "rounding": "2 Nachkommastellen",
      "rechenweg": "1. Arbeitszeit = 35 / 60 h\n2. 35 / 60 × 72 = 42,00 €\n3. 42,00 + 17,80 = 59,80 €",
      "topic": 4,
      "first": false
    }
  ]
};
