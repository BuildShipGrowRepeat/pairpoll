---
seoTitle: "Ankiety przez MCP w Claude, ChatGPT i agentach AI | Pairpoll"
description: "Serwer MCP Pairpoll: Claude, ChatGPT lub agent programistyczny utworzy ankietę z obrazami lub filmami, poda link i odczyta ranking. Za darmo, wśród twoich odbiorców."
title: "Niech asystent AI poprowadzi ankietę"
name: "Asystenci AI"
blurb: "Claude, ChatGPT lub agent programistyczny przygotuje ankietę i odczyta wyniki."
lead: "Poproś Claude, ChatGPT albo agenta programistycznego o ankietę z obrazami lub filmami. Asystent ją utworzy, poda ci link do udostępnienia i odczyta ranking. Pairpoll jest bezpłatny, a głosują osoby, które zaprosisz."
order: 12
demo: designs
picture: "agents"
---

## Co potrafi asystent

Serwer MCP Pairpoll pod adresem `https://pairpoll.com/mcp` daje asystentowi osiem narzędzi. Asystent może:

- utworzyć szkic ankiety z obrazami lub filmami
- podać stronę, na której dodasz pliki
- uruchomić ankietę i pobrać link do głosowania
- odczytać wyniki: ranking ogólny i listę najlepszych każdego głosującego
- wyświetlić twoje ankiety
- zakończyć ankietę
- usunąć wynik jednego głosującego
- usunąć ankietę razem z plikami

To samo zrobisz w narzędziu wiersza poleceń i przez REST API. Oba pozwalają też przesyłać pliki bezpośrednio.

## Trzy sposoby połączenia

**Aplikacje do czatu, takie jak Claude i ChatGPT.** Dodaj `https://pairpoll.com/mcp` jako własny konektor i zaloguj się adresem e-mail z Pairpoll. Kolejne kroki opisuje strona [serwera MCP](/docs/mcp). Aplikację możesz w każdej chwili odłączyć na swoim koncie Pairpoll.

**Agenci programistyczni, tacy jak Claude Code, Codex i Cursor.** Utwórz klucz API na swoim koncie Pairpoll i dodaj serwer MCP z tym kluczem. Polecenie dla każdego z nich znajdziesz na stronie [serwera MCP](/docs/mcp).

**Skrypty i agenci z dostępem do powłoki.** [Narzędzie wiersza poleceń `pairpoll`](/docs/cli) tworzy ankietę z folderu plików w jednym kroku. [REST API](/docs/api) robi to samo przez HTTP.

## O co możesz poprosić

- „Zrób ankietę z tych czterech miniatur, top 3, i podaj mi link”.
- „Przygotuj ankietę wideo, w której każdy film odtwarza się raz. Maksymalnie 30 głosujących”.
- „Jak idzie ankieta z logo? Co prowadzi?”
- „Zakończ ankietę z okładkami i podaj top 3 z punktami”.

## Ograniczenia

- Konektor Pairpoll nie przyjmuje plików załączonych na czacie. Asystent poda ci link do przesyłania, a obrazy lub filmy dodasz w przeglądarce. Narzędzie wiersza poleceń i API przesyłają pliki bezpośrednio.
- Pairpoll nie pobiera plików z adresów internetowych.
- Pairpoll nie szuka głosujących. Link udostępniasz swoim odbiorcom, klientom lub zespołowi.
- Ankieta mieści od 2 do 16 obrazów albo od 2 do 16 filmów i do 200 głosujących. Domyślny limit to 50; zwiększ go przed uruchomieniem ankiety.

## Pairpoll a serwery MCP z panelem respondentów

Niektóre serwisy badawcze też mają serwery MCP. Na przykład [serwer PickFu](https://www.pickfu.com/docs/integrations/mcp-server.md) tworzy kwestionariusze dla opłacanych respondentów tego serwisu i podaje cenę przed ich wysłaniem. Wybierz taki serwis, gdy potrzebujesz odpowiedzi od obcych osób z grupy docelowej. Wybierz Pairpoll, gdy mają zdecydować twoi widzowie, klienci lub zespół. Więcej szczegółów zawiera [porównanie PickFu i Pairpoll](/alternatives/pickfu).

## Częste pytania

### Czy to jest za darmo?

Tak. Pairpoll jest bezpłatny i open source. Ankiety, pliki i głosy są usuwane 30 dni po utworzeniu ankiety.

### Czy asystent widzi, kto głosował?

Widzi te same wyniki co ty: imię, status i listę najlepszych każdego głosującego. Głosujący nigdy się nie logują.

### Czy muszę coś instalować?

Nie, jeśli używasz aplikacji do czatu lub agenta programistycznego, który obsługuje zdalne serwery MCP. Narzędzie wiersza poleceń wymaga Node.js w wersji 22 lub nowszej.

## Zobacz też

- [Pairpoll dla agentów AI](/docs/agents): pełna instrukcja, którą agent może wykonać.
- [Wybór najlepszego obrazu z AI](/for/ai-images)
- [Jak działa porównywanie parami](/guides/how-voting-in-pairs-works)
