window.TRAININGS = window.TRAININGS || {};
window.TRAININGS["lf8-rechnen"] = {
  "title": "LF 8 – Fachrechnen",
  "topics": [
    {
      "title": "Materialbedarf und Materialkosten",
      "count": 3,
      "situation": "Bei der Herstellung monolithischer Kronen, Teilkronen und Füllungen müssen Werkstoffe bedarfsgerecht eingesetzt und Materialkosten zuverlässig kalkuliert werden.\n\nEine wirtschaftliche Materialplanung trägt dazu bei, Materialverluste zu reduzieren und die Fertigungskosten im Dentallabor besser einzuschätzen.",
      "task": "01 – Materialbedarf berechnen\n02 – Materialkosten ermitteln\n03 – Materialausnutzung und Materialverlust berechnen",
      "motto": "Planen. Berechnen. Wirtschaftlich arbeiten."
    },
    {
      "title": "Sinterschrumpfung und Vergrößerungsfaktor",
      "count": 3,
      "situation": "Bei der CAD/CAM-Fertigung von Restaurationen aus vorgesintertem Zirkonoxid kommt es während des abschließenden Sinterprozesses zu einer Verdichtung des Werkstoffs und einer damit verbundenen Schrumpfung.\n\nDamit die Restauration nach dem Sintern die vorgesehenen Abmessungen erreicht, muss die werkstoffspezifische Schrumpfung bei der Fertigung durch eine entsprechende Vergrößerung berücksichtigt werden.\n\nDas Verständnis dieser mathematischen Zusammenhänge ist eine wichtige Grundlage für die Beurteilung der Maßhaltigkeit und Passgenauigkeit von Zirkonoxidrestaurationen.",
      "task": "04 – Endmaß nach dem Sintern berechnen\n05 – Erforderliches Ausgangsmaß berechnen\n06 – Vergrößerungsfaktor ermitteln",
      "motto": "Berechnen. Dimensionieren. Präzision sichern."
    },
    {
      "title": "Schichtstärken und Platzangebot",
      "count": 2,
      "situation": "Bei der Herstellung monolithischer Kronen, Teilkronen und Füllungen müssen das verfügbare Platzangebot und die werkstoffbezogenen Mindestwandstärken berücksichtigt werden.\n\nEine unzureichende Materialstärke kann die mechanische Belastbarkeit einer Restauration beeinträchtigen. Gleichzeitig müssen die anatomischen und funktionellen Anforderungen eingehalten werden.\n\nDurch gezielte Berechnungen kannst du beurteilen, ob das vorhandene Platzangebot für die geplante Restauration rechnerisch ausreicht. Maßgeblich sind dabei die werkstoff- und indikationsbezogenen Herstellervorgaben.",
      "task": "07   Verfügbares Platzangebot berechnen\n08   Unterschreitung der Mindestwandstärke berechnen",
      "motto": "Messen. Berechnen. Qualität sichern."
    },
    {
      "title": "Mischungsverhältnisse",
      "count": 1,
      "situation": "Bei der Herstellung vollkeramischer Restaurationen im Pressverfahren spielt die Verarbeitung von Einbettmassen eine wichtige Rolle.\n\nDas Verhältnis von Pulver und Anmischflüssigkeit sowie die Konzentration einer gegebenenfalls verdünnten Spezialflüssigkeit können die Verarbeitungseigenschaften, die Expansion und die Qualität der Einbettform beeinflussen.\n\nDurch die korrekte Berechnung der benötigten Materialmengen unterstützt du eine kontrollierte und reproduzierbare Verarbeitung. Dabei sind die jeweiligen Herstellervorgaben einzuhalten.",
      "task": "09   Anmischflüssigkeit und Flüssigkeitsanteile berechnen",
      "motto": "Berechnen. Dosieren. Präzise verarbeiten."
    },
    {
      "title": "Arbeitszeit und Wirtschaftlichkeit",
      "count": 1,
      "situation": "Neben der fachgerechten Herstellung monolithischer Kronen, Teilkronen und Füllungen spielt auch die Wirtschaftlichkeit der zahntechnischen Arbeitsabläufe eine wichtige Rolle.\n\nFür eine wirtschaftliche Fertigung müssen Arbeitszeiten, Materialkosten und weitere betriebliche Kosten berücksichtigt werden. Eine sorgfältige Arbeitsplanung ermöglicht eine gezielte Nutzung der verfügbaren personellen und technischen Ressourcen.\n\nDurch die Berechnung von Arbeitszeit und anteiligen Arbeitskosten lernst du, zahntechnische Herstellungsprozesse auch unter wirtschaftlichen Gesichtspunkten zu betrachten. Dabei dürfen die fachliche Qualität und die Sicherheit der Restauration nicht beeinträchtigt werden.",
      "task": "10   Arbeitszeit und anteilige Arbeitskosten berechnen",
      "motto": "Planen. Kalkulieren. Wirtschaftlich arbeiten."
    }
  ],
  "questions": [
    {
      "title": "Materialbedarf berechnen",
      "situation": "Für die Herstellung mehrerer monolithischer Kronen benötigt ein Dentallabor insgesamt 24 g keramischen Werkstoff als Nettomaterialmenge. Für die Verarbeitung wird zusätzlich ein Materialzuschlag von 15 % auf die Nettomaterialmenge eingeplant.",
      "details": [
        [
          "Nettomaterialmenge",
          "24 g"
        ],
        [
          "Materialzuschlag",
          "15 %"
        ]
      ],
      "question": "Wie hoch ist der gesamte Materialbedarf einschließlich des Materialzuschlags?",
      "rounding": "Runde dein Ergebnis auf eine Nachkommastelle.",
      "options": [
        "25,6 g",
        "26,4 g",
        "27,6 g",
        "28,2 g"
      ],
      "correct": 2,
      "rechenweg": "1. Materialzuschlag: 24 g × 15 / 100 = 3,6 g\n2. Gesamtmaterialbedarf: 24 g + 3,6 g = 27,6 g",
      "explanation": "Bei der Materialplanung müssen neben der benötigten Nettomaterialmenge auch verarbeitungsbedingte Materialverluste berücksichtigt werden. Ein kalkulierter Materialzuschlag hilft, den gesamten Materialbedarf vor Beginn der Fertigung zu bestimmen.",
      "merksatz": "Gesamtmaterialbedarf = Nettomaterialmenge + Materialzuschlag.",
      "topic": 0,
      "first": true
    },
    {
      "title": "Materialkosten berechnen",
      "situation": "Ein Dentallabor kauft eine Verpackungseinheit mit fünf Lithiumdisilikat-Keramikblöcken zu einem Nettopreis von 187,50 €. Für die Herstellung einer monolithischen Teilkrone wird ein Keramikblock benötigt. Zusätzlich fallen anteilige Kosten für Verbrauchsmaterialien in Höhe von 4,80 € an.",
      "details": [
        [
          "Verpackungseinheit",
          "5 Blöcke"
        ],
        [
          "Nettoeinkaufspreis",
          "187,50 €"
        ],
        [
          "Materialbedarf",
          "1 Block"
        ],
        [
          "Verbrauchsmaterialien (netto)",
          "4,80 €"
        ]
      ],
      "question": "Wie hoch sind die gesamten Nettomaterialkosten für die Herstellung dieser Teilkrone?",
      "rounding": "Gib dein Ergebnis auf zwei Nachkommastellen genau an.",
      "options": [
        "42,30 €",
        "38,46 €",
        "37,50 €",
        "43,20 €"
      ],
      "correct": 0,
      "rechenweg": "1. Stückpreis: 187,50 € ÷ 5 = 37,50 €\n2. Nettomaterialkosten: 37,50 € + 4,80 € = 42,30 €",
      "explanation": "Bei der Materialkostenkalkulation wird zunächst der Einkaufspreis einer Verpackungseinheit auf die einzelnen Materialeinheiten umgerechnet. Anschließend werden die auftragsbezogenen Verbrauchsmaterialien hinzugerechnet. Die ermittelten Nettomaterialkosten sind nicht mit den gesamten Herstellungskosten gleichzusetzen. Personalkosten, Maschinenkosten und weitere betriebliche Kosten müssen bei einer vollständigen Kalkulation zusätzlich berücksichtigt werden.",
      "merksatz": "Materialkosten = benötigte Materialeinheiten × Stückpreis + anteilige Verbrauchsmaterialkosten.",
      "topic": 0,
      "first": false
    },
    {
      "title": "Materialausnutzung berechnen",
      "situation": "Bei der CAD/CAM-Fertigung mehrerer monolithischer Kronen werden insgesamt 80 g keramischer Werkstoff eingesetzt. Nach der Bearbeitung beträgt die Gesamtmasse der gefertigten Restaurationen 32 g. Das übrige Material ist nicht weiterverwendbar.",
      "details": [
        [
          "Eingesetzte Materialmenge",
          "80 g"
        ],
        [
          "Nutzbare Materialmenge",
          "32 g"
        ]
      ],
      "question": "Wie hoch sind die prozentuale Materialausnutzung und der prozentuale Materialverlust?",
      "rounding": "Gib beide Ergebnisse in ganzen Prozentwerten an.",
      "options": [
        "60 % Materialausnutzung / 40 % Materialverlust",
        "32 % Materialausnutzung / 68 % Materialverlust",
        "48 % Materialausnutzung / 52 % Materialverlust",
        "40 % Materialausnutzung / 60 % Materialverlust"
      ],
      "correct": 3,
      "rechenweg": "1. Materialausnutzung: 32 g ÷ 80 g × 100 = 40 %\n2. Materialverlust: 80 g − 32 g = 48 g\n3. Prozentualer Materialverlust: 48 g ÷ 80 g × 100 = 60 %\n4. Kontrolle: 40 % + 60 % = 100 %",
      "explanation": "Bei subtraktiven CAD/CAM-Fertigungsverfahren wird Material durch Fräsen oder Schleifen abgetragen. Eine möglichst wirtschaftliche Anordnung der Restaurationen im Rohling (Nesting) kann dazu beitragen, den Materialverbrauch zu reduzieren. Dabei müssen jedoch die werkstoffbezogenen und fertigungstechnischen Anforderungen eingehalten werden. Die Wirtschaftlichkeit darf nicht zulasten der Qualität gehen.",
      "merksatz": "Materialausnutzung und Materialverlust ergeben zusammen 100 %, sofern das gesamte eingesetzte Material diesen beiden Anteilen zugeordnet wird.",
      "topic": 0,
      "first": false
    },
    {
      "title": "Endmaß nach dem Sintern berechnen",
      "situation": "Eine monolithische Krone wird aus vorgesintertem Zirkonoxid gefertigt. Vor dem abschließenden Sinterprozess beträgt ihre mesiodistale Breite 12,5 mm. Für den verwendeten Werkstoff wird eine lineare Sinterschrumpfung von 20 % angenommen.",
      "details": [
        [
          "Breite vor dem Sintern",
          "12,5 mm"
        ],
        [
          "Lineare Sinterschrumpfung",
          "20 %"
        ]
      ],
      "question": "Welche mesiodistale Breite besitzt die Krone nach dem Sintern?",
      "rounding": "Gib dein Ergebnis auf zwei Nachkommastellen genau an.",
      "options": [
        "10,42 mm",
        "10,00 mm",
        "9,38 mm",
        "10,50 mm"
      ],
      "correct": 1,
      "rechenweg": "1. Schrumpfung: 12,5 mm × 20 / 100 = 2,5 mm\n2. Endmaß: 12,5 mm − 2,5 mm = 10,00 mm\nAlternativ: 12,5 mm × 0,8 = 10,00 mm",
      "explanation": "Während des abschließenden Sinterns von vorgesintertem Zirkonoxid verdichtet sich das keramische Gefüge. Die Porosität nimmt ab und die Abmessungen der Restauration verringern sich. Bei einer linearen Sinterschrumpfung von 20 % verbleiben 80 % des ursprünglichen Längenmaßes. Diese Maßänderung muss bereits bei der CAD/CAM-Fertigung durch eine entsprechende Vergrößerung berücksichtigt werden. Die lineare Sinterschrumpfung darf dabei nicht mit der Volumenschrumpfung verwechselt werden. Für die tatsächliche Fertigung ist der vom Hersteller vorgegebene Vergrößerungsfaktor des jeweiligen Rohlings maßgeblich.",
      "merksatz": "Endmaß = Ausgangsmaß × (1 − Schrumpfungsprozentsatz / 100).",
      "topic": 1,
      "first": true
    },
    {
      "title": "Erforderliches Ausgangsmaß berechnen",
      "situation": "Eine monolithische Zirkonoxidkrone soll nach dem abschließenden Sinterprozess eine mesiodistale Breite von 9,6 mm aufweisen. Für den verwendeten vorgesinterten Zirkonoxidrohling wird eine lineare Sinterschrumpfung von 20 % angenommen.",
      "details": [
        [
          "Gewünschte Breite nach dem Sintern",
          "9,6 mm"
        ],
        [
          "Lineare Sinterschrumpfung",
          "20 %"
        ]
      ],
      "question": "Welche mesiodistale Breite muss die Krone vor dem Sintern besitzen, damit das gewünschte Endmaß erreicht wird?",
      "rounding": "Gib dein Ergebnis auf zwei Nachkommastellen genau an.",
      "options": [
        "11,52 mm",
        "11,20 mm",
        "12,00 mm",
        "12,48 mm"
      ],
      "correct": 2,
      "rechenweg": "1. Verbleibender Anteil: 100 % − 20 % = 80 %\n2. Dezimalzahl: 80 / 100 = 0,8\n3. Ausgangsmaß: 9,6 mm ÷ 0,8 = 12,00 mm\n4. Kontrolle: 12 mm × 0,8 = 9,6 mm",
      "explanation": "Bei einer linearen Sinterschrumpfung von 20 % entspricht das gewünschte Endmaß lediglich 80 % des ursprünglichen Ausgangsmaßes. Um die erforderliche Größe vor dem Sintern zu bestimmen, muss das Endmaß durch den verbleibenden Längenanteil dividiert werden. Eine einfache Vergrößerung des Endmaßes um 20 % wäre falsch, da sich die Schrumpfung auf das Ausgangsmaß und nicht auf das Endmaß bezieht.\n\nTypischer Rechenfehler: 9,6 × 1,2 = 11,52 mm; 11,52 × 0,8 = 9,216 mm. Das gewünschte Endmaß wird nicht erreicht.\n\nIn der tatsächlichen CAD/CAM-Fertigung sind die herstellerspezifischen Vergrößerungsfaktoren des jeweiligen Zirkonoxidrohlings zu berücksichtigen.",
      "merksatz": "Ausgangsmaß = Endmaß ÷ (1 − Schrumpfungsprozentsatz / 100).",
      "topic": 1,
      "first": false
    },
    {
      "title": "Vergrößerungsfaktor ermitteln",
      "situation": "Ein Dentallabor fertigt monolithische Restaurationen aus vorgesintertem Zirkonoxid. Für einen Rohling wird in einem vereinfachten Rechenbeispiel eine gleichmäßige lineare Sinterschrumpfung von 22 % angenommen. Die digital konstruierten Restaurationen müssen für die Fertigung entsprechend vergrößert werden.",
      "details": [
        [
          "Lineare Sinterschrumpfung",
          "22 %"
        ],
        [
          "Bezugsgröße vor dem Sintern",
          "100 %"
        ]
      ],
      "question": "Welcher Vergrößerungsfaktor ist erforderlich, um die lineare Sinterschrumpfung rechnerisch auszugleichen?",
      "rounding": "Runde dein Ergebnis auf vier Nachkommastellen.",
      "options": [
        "1,2821",
        "1,2200",
        "1,2564",
        "1,3200"
      ],
      "correct": 0,
      "rechenweg": "1. Verbleibender Anteil: 100 % − 22 % = 78 %\n2. Dezimalzahl: 78 / 100 = 0,78\n3. Faktor: 1 ÷ 0,78 = 1,282051… ≈ 1,2821\n4. Vergrößerung: rund 28,21 %\n5. Kontrolle: 10 mm × 1,2821 = 12,821 mm; 12,821 mm × 0,78 ≈ 10,00 mm",
      "explanation": "Der Vergrößerungsfaktor beschreibt das Verhältnis zwischen dem erforderlichen Fertigungsmaß vor dem Sintern und dem gewünschten Endmaß nach dem Sintern. Er ist der Kehrwert des verbleibenden linearen Längenanteils. Bei einer linearen Sinterschrumpfung von 22 % muss die Restauration daher rechnerisch um rund 28,21 % vergrößert werden.\n\nTypischer Rechenfehler: f = 1 + 0,22 = 1,22. Die Kontrolle ergibt 10 × 1,22 × 0,78 = 9,516 mm. Die Bezugsgrößen sind unterschiedlich.\n\nIn der tatsächlichen CAD/CAM-Fertigung ist der herstellerspezifische Vergrößerungsfaktor des jeweiligen Rohlings entsprechend den Systemvorgaben zu verwenden. Der hier berechnete Faktor dient ausschließlich dem Verständnis des mathematischen Zusammenhangs.",
      "merksatz": "f = 1 / (1 − p / 100). Der Vergrößerungsfaktor ist der Kehrwert des verbleibenden linearen Längenanteils. Er besitzt keine Maßeinheit.",
      "topic": 1,
      "first": false
    },
    {
      "title": "Verfügbares Platzangebot berechnen",
      "situation": "Bei der digitalen Konstruktion einer monolithischen Seitenzahnkrone wird an einer okklusalen Messstelle ein Abstand von 1,45 mm zwischen dem präparierten Zahnstumpf und dem Antagonisten ermittelt. Für den Zementspalt werden an dieser Stelle 80 µm eingeplant.",
      "details": [
        [
          "Okklusales Platzangebot",
          "1,45 mm"
        ],
        [
          "Geplanter Zementspalt",
          "80 µm"
        ]
      ],
      "question": "Welche maximale Materialstärke steht an dieser Messstelle nach Abzug des Zementspalts rechnerisch zur Verfügung?",
      "rounding": "Gib dein Ergebnis in Millimetern auf zwei Nachkommastellen genau an.",
      "options": [
        "1,53 mm",
        "1,37 mm",
        "1,45 mm",
        "1,29 mm"
      ],
      "correct": 1,
      "rechenweg": "1. Umrechnung: 1 mm = 1.000 µm\n2. Zementspalt: 80 µm ÷ 1.000 = 0,08 mm\n3. Materialstärke: 1,45 mm − 0,08 mm = 1,37 mm",
      "explanation": "Bei der digitalen Konstruktion einer monolithischen Krone steht nicht das gesamte gemessene Platzangebot für den keramischen Werkstoff zur Verfügung. Der eingeplante Zementspalt beansprucht ebenfalls einen Teil dieses Raumes. Vor der Berechnung müssen alle Längenangaben in dieselbe Maßeinheit umgerechnet werden. Anschließend wird der Zementspalt vom vorhandenen Platzangebot abgezogen. Die ermittelte Materialstärke von 1,37 mm stellt in diesem vereinfachten Rechenbeispiel die rechnerische Obergrenze an der betrachteten Messstelle dar. Ob diese Materialstärke für die geplante Restauration tatsächlich ausreicht, hängt unter anderem vom verwendeten Werkstoff, der Indikation, der anatomischen Gestaltung und den Herstellervorgaben ab. Auch funktionelle Anforderungen und die okklusale Kontaktgestaltung müssen berücksichtigt werden. Die verwendeten Zahlen sind bewusst gewählte Übungswerte und keine allgemeingültigen Herstellervorgaben.",
      "merksatz": "Verfügbare Materialstärke = Platzangebot − Zementspalt. Vor jeder Berechnung müssen alle Maßeinheiten vereinheitlicht werden. 1 mm = 1.000 µm.",
      "topic": 2,
      "first": true
    },
    {
      "title": "Unterschreitung der Mindestwandstärke berechnen",
      "situation": "Bei der digitalen Qualitätskontrolle einer monolithischen Teilkrone wird an einer kritischen Stelle eine Materialstärke von 0,96 mm festgestellt. Für den verwendeten keramischen Werkstoff wird in diesem Rechenbeispiel eine erforderliche Mindestwandstärke von 1,20 mm vorgegeben.",
      "details": [
        [
          "Erforderliche Mindestwandstärke",
          "1,20 mm"
        ],
        [
          "Vorhandene Materialstärke",
          "0,96 mm"
        ]
      ],
      "question": "Um wie viel Millimeter und um wie viel Prozent wird die erforderliche Mindestwandstärke unterschritten?",
      "rounding": "Gib die Abweichung in Millimetern auf zwei Nachkommastellen und die prozentuale Abweichung als ganzen Prozentwert an.",
      "options": [
        "0,24 mm / 25 %",
        "0,20 mm / 24 %",
        "0,24 mm / 80 %",
        "0,24 mm / 20 %"
      ],
      "correct": 3,
      "rechenweg": "1. Absolute Unterschreitung: 1,20 mm − 0,96 mm = 0,24 mm\n2. Prozentuale Unterschreitung: 0,24 ÷ 1,20 × 100 = 20 %\n3. Kontrolle: 1,20 mm × 0,80 = 0,96 mm",
      "explanation": "Die werkstoffbezogene Mindestwandstärke ist ein wesentliches Qualitätskriterium bei der Herstellung monolithischer keramischer Restaurationen. Wird die vorgeschriebene Mindestwandstärke unterschritten, kann dies die mechanische Belastbarkeit der Restauration beeinträchtigen und das Risiko einer Fraktur erhöhen. Bei der prozentualen Berechnung einer Unterschreitung dient die erforderliche Mindestwandstärke als Bezugsgröße beziehungsweise Grundwert.\n\nTypischer Rechenfehler: 0,24 ÷ 0,96 × 100 = 25 %. Diese 25 % beschreiben jedoch die erforderliche relative Erhöhung der vorhandenen Materialstärke, nicht die prozentuale Unterschreitung der Mindestwandstärke. Die digitale Konstruktion muss vor der Fertigung überprüft und gegebenenfalls korrigiert werden. Dabei sind das verfügbare Platzangebot, die anatomischen und funktionellen Anforderungen sowie die werkstoffbezogenen Herstellervorgaben zu berücksichtigen. Die angegebenen Materialstärken sind bewusst gewählte Übungswerte und keine allgemeingültigen Herstellervorgaben.",
      "merksatz": "Absolute Unterschreitung = Sollwert − Istwert. Prozentuale Unterschreitung = (Sollwert − Istwert) / Sollwert × 100. Bei der Berechnung einer prozentualen Unterschreitung ist der Sollwert die Bezugsgröße.",
      "topic": 2,
      "first": false
    },
    {
      "title": "Anmischflüssigkeit und Flüssigkeitsanteile berechnen",
      "situation": "Für die Herstellung mehrerer vollkeramischer Restaurationen im Pressverfahren benötigt ein Dentallabor 150 g Einbettmassenpulver. In diesem Rechenbeispiel werden pro 100 g Pulver insgesamt 24 ml Anmischflüssigkeit benötigt. Die Anmischflüssigkeit soll zu 75 % aus Spezialflüssigkeit und zu 25 % aus destilliertem Wasser bestehen.",
      "details": [
        [
          "Benötigte Pulvermenge",
          "150 g"
        ],
        [
          "Anmischverhältnis",
          "24 ml / 100 g"
        ],
        [
          "Anteil Spezialflüssigkeit",
          "75 %"
        ],
        [
          "Anteil destilliertes Wasser",
          "25 %"
        ]
      ],
      "question": "Wie viel Spezialflüssigkeit und wie viel destilliertes Wasser werden für die benötigte Pulvermenge benötigt?",
      "rounding": "Gib beide Ergebnisse in Millilitern auf eine Nachkommastelle genau an.",
      "options": [
        "18,0 ml Spezialflüssigkeit / 6,0 ml Wasser",
        "24,0 ml Spezialflüssigkeit / 12,0 ml Wasser",
        "27,0 ml Spezialflüssigkeit / 9,0 ml Wasser",
        "30,0 ml Spezialflüssigkeit / 10,0 ml Wasser"
      ],
      "correct": 2,
      "rechenweg": "1. Dreisatz: 100 g → 24 ml; 1 g → 0,24 ml; 150 g → 36 ml\n2. Spezialflüssigkeit: 36 ml × 75 / 100 = 27,0 ml\n3. Destilliertes Wasser: 36 ml × 25 / 100 = 9,0 ml\n4. Kontrolle: 27,0 ml + 9,0 ml = 36,0 ml",
      "explanation": "Bei der Verarbeitung von Einbettmassen für das keramische Pressverfahren müssen sowohl das Pulver-Flüssigkeits-Verhältnis als auch die gegebenenfalls erforderliche Verdünnung der Spezialflüssigkeit berücksichtigt werden.\n\nDas Pulver-Flüssigkeits-Verhältnis beeinflusst unter anderem die Konsistenz, die Verarbeitungseigenschaften und die Eigenschaften der abgebundenen Einbettmasse.\n\nDie Konzentration der Spezialflüssigkeit kann bei dafür vorgesehenen Einbettmassensystemen zur Steuerung der Expansion beitragen. Eine kontrollierte Expansion ist für die Maßhaltigkeit und Passgenauigkeit der gepressten Restauration von Bedeutung.\n\nBei der Berechnung muss zunächst die gesamte benötigte Anmischflüssigkeit bestimmt werden. Erst anschließend wird diese entsprechend den vorgegebenen Prozentanteilen aufgeteilt.\n\nTypischer Rechenfehler: Die Prozentanteile werden auf die Pulvermenge oder auf die ursprünglichen 24 ml bezogen, anstatt auf die tatsächlich benötigten 36 ml Anmischflüssigkeit.\n\nDie verwendeten Mischungsverhältnisse sind bewusst gewählte Übungswerte. Für die tatsächliche Verarbeitung sind ausschließlich die jeweiligen Herstellervorgaben maßgeblich.",
      "merksatz": "Erst die Gesamtflüssigkeitsmenge berechnen, anschließend die einzelnen Flüssigkeitsanteile bestimmen. Teilmenge = Gesamtmenge × p / 100. Die einzelnen Flüssigkeitsanteile müssen zusammen 100 % der Gesamtflüssigkeitsmenge ergeben.",
      "topic": 3,
      "first": true
    },
    {
      "title": "Arbeitszeit und anteilige Arbeitskosten berechnen",
      "situation": "Für die Herstellung einer monolithischen Zirkonoxidkrone erfasst ein Dentallabor die personengebundenen Arbeitszeiten der einzelnen Fertigungsschritte. Für die digitale Konstruktion werden 18 Minuten, für die Vorbereitung der Fertigung 12 Minuten, für die Nachbearbeitung 25 Minuten und für die abschließende Qualitätskontrolle 10 Minuten benötigt. Der kalkulatorische Arbeitskostensatz beträgt 48,00 € pro Arbeitsstunde.",
      "details": [
        [
          "Digitale Konstruktion",
          "18 min"
        ],
        [
          "Vorbereitung der Fertigung",
          "12 min"
        ],
        [
          "Nachbearbeitung",
          "25 min"
        ],
        [
          "Qualitätskontrolle",
          "10 min"
        ],
        [
          "Arbeitskostensatz",
          "48,00 €/h"
        ]
      ],
      "question": "Wie hoch sind die gesamte personengebundene Arbeitszeit und die daraus resultierenden anteiligen Arbeitskosten für diese Krone?",
      "rounding": "Gib die Arbeitszeit in Minuten und die Arbeitskosten in Euro auf zwei Nachkommastellen genau an. Runde erst das Endergebnis.",
      "options": [
        "65 min / 52,00 €",
        "65 min / 48,00 €",
        "60 min / 48,00 €",
        "65 min / 55,20 €"
      ],
      "correct": 0,
      "rechenweg": "1. Arbeitszeit: 18 + 12 + 25 + 10 = 65 min\n2. Umrechnung: 65 ÷ 60 = 1,083333… h\n3. Arbeitskosten: 65 / 60 × 48,00 € = 52,00 €\n4. Alternativ: 48,00 € ÷ 60 = 0,80 €/min; 65 × 0,80 € = 52,00 €",
      "explanation": "Die Erfassung personengebundener Arbeitszeiten ist eine wichtige Grundlage für die wirtschaftliche Kalkulation zahntechnischer Leistungen.\n\nUm die anteiligen Arbeitskosten eines Herstellungsprozesses zu bestimmen, werden zunächst die einzelnen Arbeitszeiten addiert. Anschließend wird die Gesamtarbeitszeit mit dem entsprechenden kalkulatorischen Arbeitskostensatz verrechnet.\n\nDabei ist zwischen personengebundener Arbeitszeit und reiner Maschinen- beziehungsweise Prozesslaufzeit zu unterscheiden. Beispielsweise entspricht die gesamte Dauer eines Sinterprogramms nicht automatisch der personengebundenen Arbeitszeit.\n\nTypischer Rechenfehler: Minuten werden bei der Umrechnung in Dezimalstunden falsch interpretiert. 65 Minuten entsprechen nicht 1,65 Stunden, sondern rund 1,0833 Stunden.\n\nDie ermittelten Arbeitskosten von 52,00 € stellen keine vollständigen Herstellungskosten und keinen Verkaufspreis dar. Materialkosten, Maschinenkosten und weitere betriebliche Kosten müssen bei einer vollständigen Kalkulation zusätzlich berücksichtigt werden, soweit sie nicht bereits im verwendeten Kostensatz enthalten sind.\n\nDer verwendete Arbeitskostensatz ist ein bewusst gewählter Übungswert und keine allgemeingültige Kalkulationsgrundlage für Dentallabore.",
      "merksatz": "Arbeitskosten = Arbeitszeit in Stunden × Arbeitskostensatz pro Stunde. Arbeitskosten = Arbeitsminuten / 60 × Stundensatz. Eine Stunde entspricht 60 Minuten. Zwischenwerte möglichst nicht runden.",
      "topic": 4,
      "first": true
    }
  ]
};
