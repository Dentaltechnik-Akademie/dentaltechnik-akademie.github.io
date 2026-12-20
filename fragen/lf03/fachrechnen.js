window.TRAININGS = window.TRAININGS || {};
window.TRAININGS["lf3-rechnen"] = {
  "title": "LF 3 – Fachrechnen",
  "topics": [
    {
      "title": "Kunststoffbedarf und Mischungsverhältnisse",
      "count": 2,
      "situation": "Pulver und Flüssigkeit müssen nach den Herstellerangaben dosiert werden. Die Werte sind didaktische Beispiele.",
      "task": "01 – Flüssigkeitsbedarf berechnen\n02 – Pulverbedarf ermitteln",
      "motto": "Dosieren. Berechnen. Werkstoffgerecht verarbeiten."
    },
    {
      "title": "Materialstärke und Materialabtrag",
      "count": 2,
      "situation": "Tiefziehen, Einschleifen und Polieren verändern die lokale Wandstärke. Die Mindeststärke muss erhalten bleiben.",
      "task": "03 – Materialverdünnung\n04 – Verfügbarer Materialabtrag",
      "motto": "Messen. Berechnen. Materialstärke sichern."
    },
    {
      "title": "Vertikaldimension und Hebelverhältnisse",
      "count": 2,
      "situation": "Ein idealisiertes Scharniermodell verdeutlicht die Abhängigkeit der Öffnungsstrecke vom Achsabstand.",
      "task": "05 – Frontzahnöffnung\n06 – Seitenzahnöffnung",
      "motto": "Geometrie verstehen. Bewegungen berechnen."
    },
    {
      "title": "Polymerisationsschrumpfung und Maßänderungen",
      "count": 2,
      "situation": "Frei schrumpfende Prüfkörper verdeutlichen Maßänderungen. Die tatsächliche Schienenpassung hängt von weiteren Faktoren ab.",
      "task": "07 – Lineare Schrumpfung\n08 – Volumenschrumpfung",
      "motto": "Werkstoffe verstehen. Maßänderungen berechnen."
    },
    {
      "title": "Materialkosten und Wirtschaftlichkeit",
      "count": 2,
      "situation": "Materialbedarf und nicht wiederverwendbare Fertigungsverluste müssen kalkuliert werden. Preise sind Beispielwerte.",
      "task": "09 – Materialkosten\n10 – Materialausnutzung und Verlust",
      "motto": "Planen. Kalkulieren. Wirtschaftlich arbeiten."
    }
  ],
  "questions": [
    {
      "title": "Flüssigkeitsbedarf berechnen",
      "situation": "Für mehrere Schienen werden 24 g Kunststoffpulver benötigt.",
      "details": [
        [
          "Pulver",
          "24 g"
        ],
        [
          "Mischungsverhältnis Pulver",
          "10 g"
        ],
        [
          "Mischungsverhältnis Flüssigkeit",
          "4 ml"
        ]
      ],
      "question": "Wie viel Flüssigkeit wird benötigt?",
      "rounding": "Eine Nachkommastelle.",
      "options": [
        "10,4 ml",
        "9,6 ml",
        "11,6 ml",
        "8,4 ml"
      ],
      "correct": 1,
      "rechenweg": "1. 4 ÷ 10 = 0,4 ml/g\n2. 24 × 0,4 = 9,6 ml",
      "explanation": "Der Flüssigkeitsbedarf steigt proportional zur Pulvermenge.",
      "merksatz": "Flüssigkeitsbedarf = Pulvermenge × Bedarf je Gramm.",
      "topic": 0,
      "first": true
    },
    {
      "title": "Pulverbedarf ermitteln",
      "situation": "Es stehen 18 ml Kunststoffflüssigkeit zur Verfügung.",
      "details": [
        [
          "Flüssigkeit",
          "18 ml"
        ],
        [
          "Pulver laut Verhältnis",
          "10 g"
        ],
        [
          "Flüssigkeit laut Verhältnis",
          "4 ml"
        ]
      ],
      "question": "Wie viel Pulver kann angemischt werden?",
      "rounding": "Ganze Gramm.",
      "options": [
        "42 g",
        "45 g",
        "40 g",
        "48 g"
      ],
      "correct": 1,
      "rechenweg": "1. 10 ÷ 4 = 2,5 g/ml\n2. 18 × 2,5 = 45 g",
      "explanation": "Das Mischungsverhältnis wird umgestellt.",
      "merksatz": "Pulverbedarf = Flüssigkeitsmenge × Bedarf je Milliliter.",
      "topic": 0,
      "first": false
    },
    {
      "title": "Materialverdünnung",
      "situation": "Eine Folie wird über ein Modell tiefgezogen. Am Höcker wird die Endstärke gemessen.",
      "details": [
        [
          "Ausgangsstärke",
          "3,0 mm"
        ],
        [
          "Endstärke",
          "2,1 mm"
        ]
      ],
      "question": "Um wie viel Prozent hat sich die Stärke verringert?",
      "rounding": "Eine Nachkommastelle.",
      "options": [
        "30,0 %",
        "70,0 %",
        "42,9 %",
        "33,3 %"
      ],
      "correct": 0,
      "rechenweg": "1. 3,0 − 2,1 = 0,9 mm\n2. 0,9 ÷ 3,0 × 100 = 30,0 %",
      "explanation": "Die Verdünnung wird auf die ursprüngliche Stärke bezogen.",
      "merksatz": "Stärkenverlust ÷ Ausgangsstärke × 100.",
      "topic": 1,
      "first": true
    },
    {
      "title": "Verfügbarer Materialabtrag",
      "situation": "Ein Frühkontakt soll korrigiert werden. Der Politurabtrag ist einzuplanen.",
      "details": [
        [
          "Aktuelle Stärke",
          "2,35 mm"
        ],
        [
          "Mindeststärke",
          "1,80 mm"
        ],
        [
          "Politurabtrag",
          "0,10 mm"
        ]
      ],
      "question": "Wie viel darf rechnerisch maximal eingeschliffen werden?",
      "rounding": "Zwei Nachkommastellen.",
      "options": [
        "0,40 mm",
        "0,55 mm",
        "0,45 mm",
        "0,35 mm"
      ],
      "correct": 2,
      "rechenweg": "1. 2,35 − 1,80 = 0,55 mm\n2. 0,55 − 0,10 = 0,45 mm\n3. Kontrolle: 2,35 − 0,45 − 0,10 = 1,80 mm",
      "explanation": "Der Wert ist eine theoretische Obergrenze; Messunsicherheiten sind zu beachten.",
      "merksatz": "Mindeststärke gilt nach Endbearbeitung.",
      "topic": 1,
      "first": false
    },
    {
      "title": "Frontzahnöffnung",
      "situation": "Im idealisierten Scharniermodell liegen beide Punkte auf derselben radialen Ausgangslinie.",
      "details": [
        [
          "Achsabstand Seitenzahn",
          "50 mm"
        ],
        [
          "Achsabstand Frontzahn",
          "100 mm"
        ],
        [
          "Öffnung Seitenzahn",
          "1,8 mm"
        ]
      ],
      "question": "Wie groß ist die vertikale Öffnung am Frontzahn?",
      "rounding": "Eine Nachkommastelle.",
      "options": [
        "2,7 mm",
        "3,2 mm",
        "4,2 mm",
        "3,6 mm"
      ],
      "correct": 3,
      "rechenweg": "1. 100 ÷ 50 = 2\n2. 1,8 × 2 = 3,6 mm",
      "explanation": "Bei gleicher Rotation und radialer Ausgangsrichtung sind die Strecken proportional. Keine klinische Höhenbestimmung.",
      "merksatz": "Achsferne Punkte bewegen sich weiter.",
      "topic": 2,
      "first": true
    },
    {
      "title": "Seitenzahnöffnung",
      "situation": "Bei idealisierter Scharnierbewegung liegen die Punkte auf derselben radialen Ausgangslinie.",
      "details": [
        [
          "Achsabstand Frontzahn",
          "100 mm"
        ],
        [
          "Achsabstand Seitenzahn",
          "60 mm"
        ],
        [
          "Öffnung Frontzahn",
          "4,5 mm"
        ]
      ],
      "question": "Wie groß ist die vertikale Öffnung am Seitenzahn?",
      "rounding": "Eine Nachkommastelle.",
      "options": [
        "2,4 mm",
        "3,0 mm",
        "2,7 mm",
        "3,3 mm"
      ],
      "correct": 2,
      "rechenweg": "1. 60 ÷ 100 = 0,6\n2. 4,5 × 0,6 = 2,7 mm",
      "explanation": "Der Seitenzahnpunkt hat 60 % des Achsabstands und der Öffnungsstrecke.",
      "merksatz": "Öffnungsstrecken sind im Modell proportional zum Achsabstand.",
      "topic": 2,
      "first": false
    },
    {
      "title": "Lineare Schrumpfung",
      "situation": "Ein frei schrumpfender Kunststoffprüfkörper wird betrachtet.",
      "details": [
        [
          "Ausgangslänge",
          "60,00 mm"
        ],
        [
          "Lineare Schrumpfung",
          "0,45 %"
        ]
      ],
      "question": "Welche Länge bleibt nach der Schrumpfung?",
      "rounding": "Zwei Nachkommastellen.",
      "options": [
        "59,82 mm",
        "59,65 mm",
        "59,55 mm",
        "59,73 mm"
      ],
      "correct": 3,
      "rechenweg": "1. 0,45 ÷ 100 = 0,0045\n2. 60 × 0,0045 = 0,27 mm\n3. 60 − 0,27 = 59,73 mm",
      "explanation": "Die Rechnung gilt für einen freien Prüfkörper, nicht unmittelbar für die Schienenpassung.",
      "merksatz": "Endlänge = Ausgangslänge − Schrumpfung.",
      "topic": 3,
      "first": true
    },
    {
      "title": "Volumenschrumpfung",
      "situation": "Das Volumen eines Prüfkörpers wird vor und nach Polymerisation ermittelt.",
      "details": [
        [
          "Ausgangsvolumen",
          "12,00 cm³"
        ],
        [
          "Endvolumen",
          "11,64 cm³"
        ]
      ],
      "question": "Wie groß ist die Volumenschrumpfung?",
      "rounding": "Eine Nachkommastelle.",
      "options": [
        "3,0 %",
        "4,0 %",
        "3,6 %",
        "4,3 %"
      ],
      "correct": 0,
      "rechenweg": "1. 12,00 − 11,64 = 0,36 cm³\n2. 0,36 ÷ 12 × 100 = 3,0 %",
      "explanation": "Volumenschrumpfung ist nicht mit linearer Schrumpfung gleichzusetzen.",
      "merksatz": "Volumen und Länge unterscheiden.",
      "topic": 3,
      "first": false
    },
    {
      "title": "Materialkosten",
      "situation": "Für eine gedruckte Schiene werden Harzverbrauch und Verluste kalkuliert.",
      "details": [
        [
          "Schiene",
          "8,4 ml"
        ],
        [
          "Stützstrukturen",
          "2,1 ml"
        ],
        [
          "Prozessverlust",
          "1,5 ml"
        ],
        [
          "Gebinde",
          "500 ml"
        ],
        [
          "Nettopreis",
          "249,00 €"
        ]
      ],
      "question": "Wie hoch sind die Netto-Harzkosten?",
      "rounding": "Erst Endergebnis auf zwei Nachkommastellen runden.",
      "options": [
        "5,98 €",
        "5,23 €",
        "5,72 €",
        "5,48 €"
      ],
      "correct": 0,
      "rechenweg": "1. 8,4 + 2,1 + 1,5 = 12 ml\n2. 249 ÷ 500 = 0,498 €/ml\n3. 12 × 0,498 = 5,976 € ≈ 5,98 €",
      "explanation": "Auch Stützstrukturen und nicht nutzbare Verluste verursachen Kosten.",
      "merksatz": "Gesamtverbrauch × Preis je Einheit.",
      "topic": 4,
      "first": true
    },
    {
      "title": "Materialausnutzung und Verlust",
      "situation": "Mehrere Schienen werden aus einem Rohling gefräst. Weiterverwendbares Restmaterial wird separat erfasst.",
      "details": [
        [
          "Rohling",
          "120 g"
        ],
        [
          "Fertige Schienen",
          "42 g"
        ],
        [
          "Nutzbarer Rest",
          "18 g"
        ]
      ],
      "question": "Wie hoch sind Ausnutzung und nicht wiederverwendbarer Verlust bezogen auf den Rohling?",
      "rounding": "Beide Werte auf eine Nachkommastelle.",
      "options": [
        "50,0 % / 35,0 %",
        "35,0 % / 50,0 %",
        "35,0 % / 65,0 %",
        "50,0 % / 50,0 %"
      ],
      "correct": 1,
      "rechenweg": "1. 120 − 42 − 18 = 60 g\n2. 42 ÷ 120 × 100 = 35,0 %\n3. 60 ÷ 120 × 100 = 50,0 %\n4. Rest: 15,0 %; Summe: 100 %",
      "explanation": "Nutzbarer Rest ist kein endgültiger Materialverlust.",
      "merksatz": "Ausgangsmaterial = Nutzmaterial + Rest + Verlust.",
      "topic": 4,
      "first": false
    }
  ]
};
