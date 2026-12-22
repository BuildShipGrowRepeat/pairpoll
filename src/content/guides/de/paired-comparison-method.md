---
seoTitle: "Paarweiser Vergleich: Methode mit Beispiel und Tabelle | Pairpoll"
description: "Der Paarvergleich Schritt für Schritt: jede Option mit jeder anderen vergleichen, Siege zählen und sehen, wie schnell die Zahl der Paare mit der Liste wächst."
title: "Die Methode des Paarvergleichs"
blurb: "Optionen ranken, indem du alle Paare vergleichst: wie das von Hand geht und wann es zu lang wird."
published: 2026-12-21
order: 6
picture: "paired-method"
---

Die Methode des Paarvergleichs bringt eine Liste von Optionen in eine Reihenfolge, indem du immer zwei davon vergleichst. Du vergleichst jede Option mit jeder anderen, notierst den Sieger jedes Paars und zählst die Siege. Die Option mit den meisten Siegen steht auf Platz 1. Das hilft, wenn sich eine Liste schwer auf einmal sortieren lässt, denn eine Entscheidung zwischen zweien ist leicht.

## So geht es von Hand

Angenommen, ein Team wählt zwischen fünf Logokonzepten: A, B, C, D und E.

1. Schreib alle Paare auf: A-B, A-C, A-D, A-E, B-C, B-D, B-E, C-D, C-E und D-E. Das sind 10 Paare.
2. Entscheide bei jedem Paar, welche Option besser ist, und notiere den Sieger.
3. Zähle die Siege jeder Option.
4. Sortiere die Optionen nach Siegen.

<div class="article-picture all-pairs-picture" aria-hidden="true">
  <span>A–B</span><span>A–C</span><span>A–D</span><span>A–E</span><span>B–C</span>
  <span>B–D</span><span>B–E</span><span>C–D</span><span>C–E</span><span>D–E</span>
</div>

Mit einer Tabelle behältst du leichter den Überblick. In jeder Zelle steht der Sieger des Paars aus Zeile und Spalte. Du füllst also nur die Hälfte über der Diagonale aus:

| | B | C | D | E |
| --- | --- | --- | --- | --- |
| A | A | C | A | A |
| B | | C | B | E |
| C | | | C | C |
| D | | | | E |

Jetzt zählst du die Siege:

| Option | Siege |
| --- | --- |
| C | 4 |
| A | 3 |
| E | 2 |
| B | 1 |
| D | 0 |

C hat jede andere Option geschlagen und steht damit auf Platz 1. In einer Gruppe füllt jede Person ihre eigene Tabelle aus, und du zählst alle Siege zusammen.

## Wie viele Vergleiche es braucht

Jede Option trifft einmal auf jede andere. Eine Liste mit n Optionen hat also n × (n − 1) ÷ 2 Paare:

| Optionen | Paare |
| --- | --- |
| 3 | 3 |
| 5 | 10 |
| 8 | 28 |
| 10 | 45 |
| 16 | 120 |

Doppelt so viele Optionen bedeuten rund viermal so viel Arbeit: 8 Optionen brauchen 28 Entscheidungen pro Person, 16 brauchen 120.

## Wo die Methode an Grenzen stößt

- **Lange Listen.** Schon zehn Optionen bedeuten 45 Entscheidungen pro Person. Das ist viel verlangt.
- **Viele Menschen.** Jede Person muss alle Vergleiche machen, und jemand muss alle Tabellen einsammeln und die Siege zusammenzählen.
- **Gleichstand.** Zwei Optionen können am Ende gleich viele Siege haben. Dann kannst du nachsehen, welche im direkten Vergleich gewonnen hat. Bei drei oder mehr Optionen mit Gleichstand kann sich das aber im Kreis drehen: A schlägt B, B schlägt C und C schlägt A.
- **Kein Maß für den Abstand.** Ein Sieg ist ein Sieg. Die Methode zeigt nicht, ob A viel besser war als B oder nur ganz knapp.

## Das K.-o.-System als Abkürzung

Das K.-o.-System lässt die meisten Paare weg. Die Optionen treffen in Runden aufeinander, die gewählte kommt weiter. Der Sieger steht fest, wenn du einmal weniger gewählt hast, als es Optionen gibt: bei 16 Optionen nach 15 Paaren statt nach 120. Ein paar zusätzliche Paare klären Platz 2 und Platz 3.

Der Preis dafür: Es werden nicht alle Paare verglichen. Trifft eine Option früh auf einen starken Gegner, scheidet sie früh aus, selbst wenn sie alle anderen schlagen würde. Mischst du die Reihenfolge für jede Person neu, gleicht sich das in einer Gruppe aus. Das Ergebnis einer einzelnen Person ist aber kein vollständiges Ranking. Wann sich was eignet, steht unter [K.-o.-System oder alle Paare](/for/pairwise-ranking#k-o-system-oder-alle-paare-was-brauchst-du).

## Mit einer Gruppe in Pairpoll

Pairpoll nutzt das K.-o.-System für Bilder oder Videos. Du lädst 2 bis 16 Optionen hoch und teilst einen Link. Jede Person sieht immer zwei auf einmal, in ihrer eigenen zufälligen Reihenfolge, und wählt eine, bis ihre Top 1, 3 oder 5 feststeht. Pairpoll rechnet alle Listen zu einem Gesamtranking zusammen, mit Punkten für jeden Platz.

Den vollständigen Paarvergleich macht Pairpoll nicht, und Textoptionen gehen auch nicht. Für eine vollständige Tabelle mit Textoptionen eignet sich eine Tabellenkalkulation oder ein Tool, das alle Paare zeigt, besser.

## Mehr zum Thema

- [Paarvergleich: So funktioniert die Abstimmung](/guides/how-voting-in-pairs-works)
- [Ein Tool für den Paarvergleich von Bildern oder Videos](/for/pairwise-ranking)
- [Wie viele Teilnehmende brauchst du?](/guides/how-many-voters-do-you-need)
- [MaxDiff, Rangfolgefragen und Paarvergleich](/guides/maxdiff-vs-pairwise-comparison)
