---
seoTitle: "KI-Bilder vergleichen und das beste finden | Pairpoll"
description: "Ein Dutzend KI-Bilder erstellt und keine Entscheidung? Stelle bis zu 16 in eine kostenlose Umfrage, teile einen Link und lass andere immer das bessere von zwei wählen."
title: "Lass andere das beste KI-Bild auswählen"
name: "KI-Bilder"
blurb: "Finde das beste Bild unter deinen KI-Varianten."
lead: "Mit Bildgeneratoren hast du schnell ein Dutzend Versionen. Schwieriger ist es, eine auszusuchen. Stelle bis zu 16 in eine Umfrage und verschick einen Link. Jede Person sieht immer zwei auf einmal und wählt das bessere, bis ihre Top-Liste feststeht."
order: 13
demo: thumbnails
demoQuestion: "Welches Bild würdest du verwenden?"
---

## Wann das hilft

Du hast mehrere Varianten für ein Cover, einen Header, eine Anzeige oder eine Illustration erzeugt, und einige davon sind gut. Du hast sie so lange angesehen, dass du kaum noch Unterschiede erkennst. Die Menschen, für die das Bild gedacht ist, haben noch keines davon gesehen. Also frag sie.

## So funktioniert es

1. Erzeuge deine Varianten und speichere sie in einem Ordner. Pairpoll nimmt JPEG, PNG, WebP oder GIF an, bis zu 10 MB pro Bild.
2. Erstelle eine Umfrage im Browser oder lass deinen Agenten das mit dem Kommandozeilentool direkt aus dem Ordner erledigen:

   ```sh
   pairpoll create ./out --question "Which image would you use?" --top 3 --open
   ```

3. Schick den Abstimmungslink an dein Publikum, dein Team oder deine Auftraggeber. Teilnehmende geben einen Namen ein und legen los, ohne sich zu registrieren.
4. Öffne die Ergebnisse. Du siehst das Gesamtranking und die Top-Liste jeder Person.

Wenn die Bilder von einem KI-Assistenten stammen, kann er auch gleich die Umfrage erstellen und die Ergebnisse für dich auslesen. Mehr dazu unter [Überlass die Umfrage deinem KI-Assistenten](/for/ai-agents).

## Warum Menschen fragen und kein Modell

Ein Modell kann die Schärfe eines Bildes bewerten oder es mit einem Prompt abgleichen. Ob es das richtige Bild für dein Publikum ist, bleibt Geschmackssache, und das beurteilen am besten die Menschen, für die du es machst. Eines von zweien zu wählen, geht schnell, deshalb schaffen Teilnehmende auch eine lange Reihe.

## Was Pairpoll nicht macht

Pairpoll erzeugt keine Bilder und importiert auch keine von einer Webadresse. Du lädst Dateien hoch, die du schon hast. Kommentare werden ebenfalls nicht gesammelt: Du erfährst, welches Bild besser ankommt, aber nicht, warum.

## Tipps

- Sortiere zuerst aus. Wirf Varianten mit fehlerhaften Händen, falschem Text oder Bildfehlern vor der Umfrage raus.
- Behalte den Prompt bei und ändere nur eine Sache, etwa den Stil, die Farbe oder den Bildausschnitt. Dann weißt du durch das Ergebnis, was du beim nächsten Mal in den Prompt schreibst.
- Zeige jedes Bild in der Größe, in der es später zu sehen ist. Ein Header in voller Breite wirkt anders als ein Thumbnail im Feed.

## Häufige Fragen

### Wie viele Bilder kann ich vergleichen?

2 bis 16 in einer Umfrage.

### Kann ich sehen, wer welches Bild gewählt hat?

Ja. Du siehst von jeder Person den Namen und die Top-Liste. Teilnehmende sehen am Ende nur ihre eigene Liste.

### Ist das kostenlos?

Ja. Pairpoll ist kostenlos und Open Source. Umfragen, Dateien und Stimmen werden 30 Tage nach dem Erstellen der Umfrage gelöscht.

## Mehr zum Thema

- [Überlass die Umfrage deinem KI-Assistenten](/for/ai-agents)
- [CLI-Referenz](/docs/cli)
- [Designs](/for/designs)
