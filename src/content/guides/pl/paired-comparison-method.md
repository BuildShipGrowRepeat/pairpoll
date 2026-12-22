---
seoTitle: "Metoda porównywania parami z przykładem | Pairpoll"
description: "Metoda porównywania parami krok po kroku: porównaj wszystkie pary opcji, policz wygrane i zobacz, jak szybko rośnie liczba par, gdy lista się wydłuża."
title: "Metoda porównywania parami"
blurb: "Ranking z porównania wszystkich par: jak zrobić go ręcznie i kiedy trwa to za długo."
published: 2026-12-21
order: 6
picture: "paired-method"
---

Metoda porównywania parami pozwala ustalić ranking opcji, zestawiając je po dwie. Porównujesz każdą opcję z każdą inną, zapisujesz, która wygrała w danej parze, i liczysz wygrane. Opcja z największą liczbą wygranych jest pierwsza. Metoda przydaje się, gdy trudno uporządkować listę naraz, bo pojedynczy wybór między dwiema opcjami jest łatwy.

## Jak to zrobić ręcznie

Załóżmy, że zespół wybiera spośród pięciu propozycji logo: A, B, C, D i E.

1. Wypisz wszystkie pary: A-B, A-C, A-D, A-E, B-C, B-D, B-E, C-D, C-E i D-E. To 10 par.
2. W każdej parze zdecyduj, która opcja jest lepsza, i ją zapisz.
3. Policz wygrane każdej opcji.
4. Uporządkuj opcje według liczby wygranych.

<div class="article-picture all-pairs-picture" aria-hidden="true">
  <span>A–B</span><span>A–C</span><span>A–D</span><span>A–E</span><span>B–C</span>
  <span>B–D</span><span>B–E</span><span>C–D</span><span>C–E</span><span>D–E</span>
</div>

W tabeli łatwiej się nie pogubić. Każda komórka zawiera opcję, która wygrała w parze z danego wiersza i kolumny, więc wypełniasz tylko połowę nad przekątną:

| | B | C | D | E |
| --- | --- | --- | --- | --- |
| A | A | C | A | A |
| B | | C | B | E |
| C | | | C | C |
| D | | | | E |

Teraz policz wygrane:

| Opcja | Wygrane |
| --- | --- |
| C | 4 |
| A | 3 |
| E | 2 |
| B | 1 |
| D | 0 |

Opcja C wygrała z każdą inną, więc jest pierwsza. W grupie każda osoba wypełnia własną tabelę, a ty sumujesz wygrane od wszystkich.

## Ile porównań potrzeba

Każda opcja spotyka się z każdą inną raz, więc lista n opcji daje n × (n − 1) ÷ 2 par:

| Opcje | Pary |
| --- | --- |
| 3 | 3 |
| 5 | 10 |
| 8 | 28 |
| 10 | 45 |
| 16 | 120 |

Dwa razy dłuższa lista to mniej więcej cztery razy więcej pracy: 8 opcji wymaga 28 decyzji od każdej osoby, a 16 już 120.

## Kiedy metoda zawodzi

- **Długie listy.** Już dziesięć opcji to 45 decyzji na osobę, a to dużo.
- **Wiele osób.** Każda musi wykonać wszystkie porównania, a ktoś musi zebrać i podliczyć tabele.
- **Remisy.** Dwie opcje mogą mieć tyle samo wygranych. Remis rozstrzygniesz, sprawdzając, która wygrała w ich wspólnej parze, ale gdy tyle samo wygranych mają co najmniej trzy opcje, wyniki mogą się zapętlić: A wygrywa z B, B z C, a C z A.
- **Wynik bez siły preferencji.** Wygrana to wygrana. Metoda nie pokazuje, czy opcja A była dużo lepsza od B, czy wygrała o włos.

## System pucharowy jako skrót

System pucharowy pomija większość par. Opcje spotykają się w rundach, wybrana przechodzi dalej, a do wyłonienia zwycięskiej potrzeba o jeden wybór mniej, niż jest opcji: przy 16 opcjach 15 wyborów zamiast 120. Kilka dodatkowych wyborów ustala drugie i trzecie miejsce.

Ceną jest to, że nie wszystkie pary zostają porównane. Opcja, która wcześnie trafi na mocną rywalkę, odpada wcześnie, nawet jeśli wygrałaby z całą resztą. Jeśli każda osoba dostaje inną, losową kolejność, w grupie się to wyrównuje, ale wynik jednej osoby nie jest pełnym rankingiem. Kiedy wybrać które rozwiązanie, wyjaśnia [System pucharowy czy wszystkie pary](/for/pairwise-ranking#system-pucharowy-czy-wszystkie-pary-co-wybrać).

## Porównanie w grupie w Pairpoll

Pairpoll stosuje system pucharowy do obrazów i filmów. Przesyłasz od 2 do 16 opcji i udostępniasz jeden link. Każda osoba widzi po dwie opcje w losowej kolejności i wybiera jedną, aż powstanie jej top 1, 3 lub 5. Pairpoll łączy listy wszystkich osób w jeden ranking ogólny, w którym każde miejsce daje punkty.

Pairpoll nie porównuje wszystkich par i nie przyjmuje opcji tekstowych. Do pełnej tabeli z opcjami tekstowymi lepiej nadaje się arkusz kalkulacyjny albo narzędzie, które pokazuje wszystkie pary.

## Zobacz też

- [Porównywanie parami: jak to działa](/guides/how-voting-in-pairs-works)
- [Narzędzie do porównywania obrazów i filmów parami](/for/pairwise-ranking)
- [Ilu głosujących potrzebujesz?](/guides/how-many-voters-do-you-need)
- [MaxDiff, pytanie rankingowe czy porównywanie parami](/guides/maxdiff-vs-pairwise-comparison)
