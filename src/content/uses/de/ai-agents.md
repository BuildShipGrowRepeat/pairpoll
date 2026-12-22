---
seoTitle: "Umfrage per MCP-Server: Claude, ChatGPT, Agenten | Pairpoll"
description: "Per MCP-Server erstellen Claude, ChatGPT oder ein Coding-Agent Umfragen mit Bildern oder Videos für dein Publikum, teilen den Link und lesen das Ranking aus. Kostenlos."
title: "Überlass die Umfrage deinem KI-Assistenten"
name: "KI-Assistenten"
blurb: "Claude, ChatGPT oder ein Coding-Agent legt die Umfrage an und liest die Ergebnisse aus."
lead: "Bitte Claude, ChatGPT oder einen Coding-Agenten um eine Umfrage mit Bildern oder Videos. Der Assistent erstellt sie, gibt dir den Link zum Teilen und nennt dir später das Ranking. Pairpoll ist kostenlos, und abstimmen lässt du dein eigenes Publikum."
order: 12
demo: designs
picture: "agents"
---

## Was dein Assistent kann

Der MCP-Server von Pairpoll unter `https://pairpoll.com/mcp` gibt einem Assistenten acht Werkzeuge:

- eine Bild- oder Videoumfrage als Entwurf erstellen
- die Upload-Seite abrufen, auf der du die Dateien hinzufügst
- die Umfrage starten und den Abstimmungslink abrufen
- die Ergebnisse lesen: das Gesamtranking und die Top-Liste jeder Person
- deine Umfragen auflisten
- eine Umfrage beenden
- das Ergebnis einer einzelnen Person entfernen
- eine Umfrage samt Dateien löschen

Dasselbe geht über das Kommandozeilentool und die REST API. Beide können die Dateien auch direkt hochladen.

## Drei Wege, ihn zu verbinden

**Chat-Apps wie Claude und ChatGPT.** Füge `https://pairpoll.com/mcp` als benutzerdefinierten Konnektor hinzu und melde dich mit deiner Pairpoll-E-Mail-Adresse an. Die einzelnen Schritte stehen auf der [Seite zum MCP-Server](/docs/mcp). In deinem Pairpoll-Konto kannst du eine App jederzeit wieder trennen.

**Coding-Agenten wie Claude Code, Codex und Cursor.** Erstelle in deinem Pairpoll-Konto einen API-Schlüssel und füge den MCP-Server mit diesem Schlüssel hinzu. Den passenden Befehl für jeden Agenten findest du auf der [Seite zum MCP-Server](/docs/mcp).

**Skripte und Agenten mit Shell-Zugriff.** Das [Kommandozeilentool `pairpoll`](/docs/cli) macht aus einem Ordner mit Dateien in einem Schritt eine Umfrage. Die [REST API](/docs/api) kann das auch über HTTP.

## Worum du bitten kannst

- „Mach aus diesen vier Thumbnails eine Umfrage, Top 3, und schick mir den Link.“
- „Erstelle eine Videoumfrage, in der jedes Video nur einmal läuft. Höchstens 30 Teilnehmende.“
- „Wie läuft die Logo-Umfrage? Was liegt vorn?“
- „Beende die Cover-Umfrage und gib mir die Top 3 mit Punkten.“

## Grenzen

- Der Konnektor von Pairpoll nimmt keine Dateien an, die du an einen Chat anhängst. Der Assistent gibt dir stattdessen einen Upload-Link, und du fügst die Bilder oder Videos im Browser hinzu. Das Kommandozeilentool und die API laden Dateien direkt hoch.
- Pairpoll ruft keine Dateien von Webadressen ab.
- Pairpoll sucht keine Teilnehmenden für dich. Du teilst den Link mit deinem Publikum, deinen Kunden oder deinem Team.
- Eine Umfrage enthält 2 bis 16 Bilder oder 2 bis 16 Videos und nimmt bis zu 200 Teilnehmende auf. Voreingestellt sind höchstens 50; erhöhe die Zahl, bevor du die Umfrage startest.

## Pairpoll und MCP-Server mit Panel

Auch einige Marktforschungsdienste haben MCP-Server. Der [von PickFu](https://www.pickfu.com/docs/integrations/mcp-server.md) erstellt zum Beispiel Fragebögen für das bezahlte Panel und nennt vor dem Versand den Preis. Nimm so einen Dienst, wenn du Antworten von Fremden aus einer Zielgruppe brauchst. Nimm Pairpoll, wenn dein eigenes Publikum, deine Kunden oder dein Team entscheiden sollen. [PickFu und Pairpoll im Vergleich](/alternatives/pickfu) geht mehr ins Detail.

## Häufige Fragen

### Ist das kostenlos?

Ja. Pairpoll ist kostenlos und Open Source. Umfragen, Dateien und Stimmen werden 30 Tage nach dem Erstellen der Umfrage gelöscht.

### Kann der Assistent sehen, wer abgestimmt hat?

Er sieht dieselben Ergebnisse wie du: Name, Status und Top-Liste jeder Person. Teilnehmende melden sich nie an.

### Muss ich etwas installieren?

Nicht für Chat-Apps und Coding-Agenten, die entfernte MCP-Server unterstützen. Das Kommandozeilentool braucht Node.js 22 oder neuer.

## Mehr zum Thema

- [Pairpoll für KI-Agenten](/docs/agents): die komplette Anleitung, der ein Agent folgen kann.
- [Das beste KI-Bild auswählen](/for/ai-images)
- [So funktioniert die Abstimmung per Paarvergleich](/guides/how-voting-in-pairs-works)
