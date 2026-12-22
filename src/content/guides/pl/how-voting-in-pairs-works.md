---
seoTitle: "Porównywanie parami: jak to działa | Pairpoll"
description: "Na czym polega porównywanie parami, jak Pairpoll zamienia wybory między dwiema opcjami w listy najlepszych i ranking ogólny oraz kiedy warto z tego korzystać."
title: "Porównywanie parami: jak to działa"
blurb: "Jak z wyborów między dwiema opcjami powstają listy najlepszych i ranking ogólny."
published: 2026-12-21
order: 1
picture: "pairwise"
---

Porównywanie parami (po angielsku pairwise comparison lub pairwise ranking) polega na tym, że każda osoba widzi dwie opcje naraz i wybiera tę, którą woli. Wybór między dwiema opcjami jest łatwiejszy niż układanie całej listy albo ocenianie każdej z osobna.

## Co widzi głosujący

Głosujący otwiera link do głosowania, wpisuje imię i zaczyna. Widzi dwie opcje obok siebie i wybiera jedną. Potem widzi następną parę i kolejne, aż powstanie jego lista najlepszych. Na końcu głosujący ją widzi.

W ankiecie z filmami osoba, która ją tworzy, może włączyć „Każdy film odtwarza się raz”. Wtedy oba filmy z pary odtwarzają się do końca, bez powtórki, pauzy i przewijania, i dopiero wtedy można wybrać. Gdy ustawienie jest wyłączone, a także przy obrazach, można patrzeć tak długo, jak się chce.

## Jak dobierane są pary

<div class="article-picture" aria-hidden="true">
  <div class="knockout-picture">
    <svg class="knockout-lines" viewBox="0 0 600 240" preserveAspectRatio="none" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round">
      <path d="M95 30H190V60H285 M95 90H190V60 M95 150H190V180H285 M95 210H190V180 M345 60H440V120H520 M345 180H440V120" />
    </svg>
    <div class="knockout-round">
      <span class="knockout-card"><span class="frame"><img src="/demo/sunrise-hike.svg" alt="" loading="lazy"></span></span>
      <span class="knockout-card"><span class="frame"><img src="/demo/ramen-at-home.svg" alt="" loading="lazy"></span></span>
      <span class="knockout-card"><span class="frame"><img src="/demo/rocket-launch.svg" alt="" loading="lazy"></span></span>
      <span class="knockout-card"><span class="frame"><img src="/demo/city-at-night.svg" alt="" loading="lazy"></span></span>
    </div>
    <div class="knockout-round">
      <span class="knockout-card"><span class="frame"><img src="/demo/sunrise-hike.svg" alt="" loading="lazy"></span></span>
      <span class="knockout-card"><span class="frame"><img src="/demo/rocket-launch.svg" alt="" loading="lazy"></span></span>
    </div>
    <div class="knockout-round">
      <span class="knockout-card is-winner"><span class="frame"><img src="/demo/rocket-launch.svg" alt="" loading="lazy"></span></span>
    </div>
  </div>
</div>

Każdy głosujący osobno porównuje opcje w systemie pucharowym:

1. Opcje są tasowane, więc każda osoba widzi je w innej kolejności.
2. Opcje są łączone w pary. Ta, którą wybierzesz, przechodzi do następnej rundy.
3. Jeśli liczba opcji jest nieparzysta, niektóre przechodzą od razu do następnej rundy.
4. Rundy trwają, aż jedna opcja wygra. Potem kilka dodatkowych par ustala pozostałe miejsca na liście najlepszych, na przykład trzecie.

System pucharowy wymaga znacznie mniej wyborów niż porównanie wszystkich par. Przy 16 opcjach wszystkie możliwe pary to 120 wyborów. W systemie pucharowym do wyłonienia zwycięskiej opcji wystarczy 15.

## Jak powstaje ranking ogólny

Osoba, która tworzy ankietę, wybiera top 1, 3 lub 5. Lista każdego, kto dokończył głosowanie, daje punkty: przy top 3 pierwsze miejsce to 3 punkty, drugie 2, a trzecie 1. Ranking ogólny sumuje punkty od wszystkich. Jeśli dwie opcje mają tyle samo punktów, wyżej jest ta, która ma więcej pierwszych miejsc. Jeśli i tu jest równo, zajmują to samo miejsce.

<div class="article-picture points-picture" aria-hidden="true">
  <ol class="voter-list">
    <li><span>A</span><b>3</b></li>
    <li><span>B</span><b>2</b></li>
    <li><span>C</span><b>1</b></li>
  </ol>
  <b class="points-plus">+</b>
  <ol class="voter-list">
    <li><span>B</span><b>3</b></li>
    <li><span>A</span><b>2</b></li>
    <li><span>C</span><b>1</b></li>
  </ol>
  <div class="points-total">
    <span>A: 3 + 2 = 5</span>
    <span>B: 2 + 3 = 5</span>
    <span>C: 1 + 1 = 2</span>
  </div>
</div>

Do rankingu liczą się tylko osoby, które dokończyły głosowanie. Ktoś, kto przerwie w połowie, nie wpływa na ranking.

## Czego nie powie system pucharowy

System pucharowy nie daje pełnego rankingu wszystkich opcji dla każdego głosującego. Opcja, która wcześnie trafi na mocną rywalkę, odpada wcześnie, nawet jeśli wygrałaby z całą resztą. Kolejność jest losowana dla każdego osobno, więc im więcej osób głosuje, tym bardziej się to wyrównuje.

## Kiedy z tego korzystać

Porównywanie parami sprawdza się najlepiej, gdy opcje są do siebie podobne, a pytanie dotyczy gustu: która miniatura, które logo, która wersja montażu. Jeśli potrzebujesz uzasadnienia każdego wyboru albo oceny na skali, użyj kwestionariusza.

## Zobacz też

- [Ilu głosujących potrzebujesz?](/guides/how-many-voters-do-you-need)
- [Metoda porównywania parami](/guides/paired-comparison-method): ręczne porównanie wszystkich par.
- [MaxDiff, pytanie rankingowe czy porównywanie parami](/guides/maxdiff-vs-pairwise-comparison)
- [Narzędzie do porównywania obrazów i filmów parami](/for/pairwise-ranking): ilu wyborów dokonuje głosujący i kiedy lepsze jest narzędzie, które pokazuje wszystkie pary.
- [Miniatury](/for/thumbnails), [logo](/for/logos) i [wersje montażu](/for/video-cuts): jak działa ankieta w każdym z tych przypadków.
