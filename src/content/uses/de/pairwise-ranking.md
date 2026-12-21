---
seoTitle: "Paarvergleich kostenlos: Tool für Bilder oder Videos | Pairpoll"
description: "Kostenloses Open-Source-Tool für den Paarvergleich: 2 bis 16 Bilder oder Videos hochladen, einen Link teilen und andere wählen lassen. Du bekommst ein Ranking."
title: "Ein Tool für den Paarvergleich von Bildern oder Videos"
name: "Paarvergleich"
blurb: "Bilder oder Videos ranken, immer zwei auf einmal."
lead: "Lade 2 bis 16 Bilder oder Videos hoch und teile einen Link. Jede Person sieht immer zwei auf einmal und wählt das bessere, bis ihre Top-Liste feststeht. Du bekommst jede einzelne Liste und ein Gesamtranking. Pairpoll ist kostenlos und Open Source."
order: 9
demo: photos
demoQuestion: "Welches Foto gefällt dir besser?"
picture: "pairwise-tool"
---

## Was ein Tool für den Paarvergleich macht

Beim paarweisen Ranking, auch Paarvergleich genannt, beurteilst du immer zwei Optionen auf einmal, statt eine ganze Liste zu sortieren. Eine von zweien zu wählen, geht schnell, auch wenn die Liste lang ist. Das Tool macht aus den einzelnen Entscheidungen ein Ranking.

Viele kostenlose Tools für den Paarvergleich ordnen eine Liste von Wörtern für eine einzelne Person, etwa Aufgaben, Ideen oder Namen. Pairpoll vergleicht Bilder oder Videos, und über einen Link können viele Menschen in derselben Umfrage abstimmen.

## So macht Pairpoll aus Entscheidungen ein Ranking

1. Du lädst 2 bis 16 Bilder oder 2 bis 16 Videos hoch und schreibst die Frage, die alle sehen.
2. Du legst fest, ob jede Person eine Top 1, 3 oder 5 bestimmt.
3. Jede Person bekommt die Optionen in einer eigenen, zufälligen Reihenfolge und spielt sie im K.-o.-System durch. Die gewählte Option kommt in die nächste Runde, bis der Sieger feststeht. Ein paar zusätzliche Paare klären die übrigen Plätze der Top-Liste.
4. Am Ende hat jede Person ihre eigene Top-Liste. Pairpoll rechnet die Listen zu einem Gesamtranking zusammen.

Im Gesamtranking gibt es Punkte für jeden Platz. Bei einer Top 3 bringt Platz 1 drei Punkte, Platz 2 zwei Punkte und Platz 3 einen Punkt. Haben zwei Optionen gleich viele Punkte, steht die mit mehr ersten Plätzen weiter oben. Ist auch das gleich, teilen sie sich den Platz. Es zählen nur die Listen von Personen, die bis zum Ende abgestimmt haben.

## Wie oft jede Person wählt

Im K.-o.-System muss man viel seltener wählen als beim Vergleich aller Paare:

| Optionen | Top 1 | Top 3 | Top 5 | Alle Paare |
| --- | --- | --- | --- | --- |
| 4 | 3 | 4 | 4 | 6 |
| 8 | 7 | 8 | 11 | 28 |
| 16 | 15 | 16 | 19 | 120 |

Je weniger Paare, desto leichter bringt man eine Umfrage zu Ende, besonders auf dem Smartphone.

## K.-o.-System oder alle Paare: Was brauchst du?

Pairpoll vergleicht nicht jede Option mit jeder anderen. Das hält Umfragen kurz, hat aber seinen Preis. Die Liste jeder Person enthält nur ihre obersten Plätze, nicht die ganze Reihenfolge. Platz 2 geht an die Option, die das Finale verloren hat. Treffen die beiden Favoriten einer Person schon in der ersten Runde aufeinander, scheidet einer davon früh aus. Weil die Reihenfolge für jede Person neu gemischt wird, gleicht sich das aus, je mehr Menschen abstimmen. Die Liste einer einzelnen Person ist trotzdem kein vollständiges Ranking.

Ein Tool, das alle Paare zeigt (oft „Jeder gegen jeden“ genannt), ist die bessere Wahl, wenn:

- du eine vollständige Reihenfolge aller Optionen brauchst und nicht nur die ersten Plätze
- du für dich allein oder mit ein, zwei anderen vergleichst und viele einzelne Vergleiche kein Problem sind
- deine Optionen Text sind, etwa Aufgaben, Funktionen oder Namen
- du für eine formale Entscheidung Gewichtungen oder Punktwerte brauchst

Pairpoll ist die bessere Wahl, wenn:

- deine Optionen Bilder oder Videos sind
- viele Menschen über einen Link abstimmen sollen, ohne Konto
- du neben dem Gesamtranking auch die Top-Liste jeder Person willst
- du nur wissen musst, welche wenigen Optionen am stärksten sind

## Kostenlos und Open Source

Pairpoll ist kostenlos. Der [Code steht auf GitHub](https://github.com/BuildShipGrowRepeat/pairpoll) unter der MIT-Lizenz. Teilnehmende geben einen Namen ein und legen los. Nur wer die Umfrage erstellt, meldet sich an, und zwar mit einem Link per E-Mail. Umfragen, Dateien und Stimmen werden 30 Tage nach dem Erstellen der Umfrage gelöscht.

KI-Agenten können über eine REST API, ein Kommandozeilentool oder einen MCP-Server Umfragen erstellen und Ergebnisse auslesen. Mehr dazu unter [Pairpoll für KI-Agenten](/docs/agents).

## Grenzen

- 2 bis 16 Optionen pro Umfrage, entweder nur Bilder oder nur Videos.
- Bilder: JPEG, PNG, WebP oder GIF mit je bis zu 10 MB. Videos: MP4 oder WebM mit je bis zu 30 MB.
- Bis zu 200 Teilnehmende pro Umfrage. Voreingestellt sind höchstens 50.
- Keine reinen Textoptionen und keine Kommentare von Teilnehmenden.

## Mehr zum Thema

- [So funktioniert die Abstimmung per Paarvergleich](/guides/how-voting-in-pairs-works)
- [Die Methode des Paarvergleichs](/guides/paired-comparison-method): alle Paare von Hand vergleichen.
- [Wie viele Teilnehmende brauchst du?](/guides/how-many-voters-do-you-need)
- Auch [PollUnit](/alternatives/pollunit) und [OpinionX](/alternatives/opinionx) bieten Abstimmungen per Paarvergleich. Jede dieser Seiten stellt das Tool Pairpoll gegenüber.
