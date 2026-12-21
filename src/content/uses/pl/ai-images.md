---
seoTitle: "Który obraz z AI jest najlepszy? Zapytaj ludzi | Pairpoll"
description: "Masz kilkanaście obrazów z AI i trudno wybrać? Dodaj maksymalnie 16 do darmowej ankiety i wyślij link. Ludzie wybierają lepszy z dwóch, aż wyłoni się najlepszy."
title: "Niech ludzie wybiorą najlepszy obraz z AI"
name: "Obrazy z AI"
blurb: "Wybierz najlepszy z wygenerowanych wariantów."
lead: "Generatory obrazów bez trudu tworzą kilkanaście wersji. Trudniej wybrać jedną. Dodaj do ankiety maksymalnie 16 obrazów i wyślij jeden link, a każda osoba będzie wybierać lepszy z dwóch, aż powstanie jej lista najlepszych."
order: 13
demo: thumbnails
demoQuestion: "Którego obrazu najlepiej użyć?"
---

## Kiedy to się przydaje

Masz zestaw wariantów okładki, nagłówka, reklamy albo ilustracji i kilka z nich jest dobrych. Patrzysz na nie tak długo, że wszystkie zlewają się w jedno. Osoby, dla których powstaje ten obraz, nie widziały jeszcze żadnego, więc zapytaj je.

## Jak to działa

1. Wygeneruj warianty i zapisz je w jednym folderze. Pairpoll przyjmuje pliki JPEG, PNG, WebP i GIF, do 10 MB każdy.
2. Utwórz ankietę w przeglądarce albo zleć to agentowi AI, który zrobi ją z folderu za pomocą narzędzia wiersza poleceń:

   ```sh
   pairpoll create ./out --question "Which image would you use?" --top 3 --open
   ```

3. Wyślij link do głosowania odbiorcom, zespołowi lub klientowi. Głosujący wpisują imię i zaczynają, bez zakładania konta.
4. Otwórz wyniki, żeby zobaczyć ranking ogólny i listę najlepszych każdego głosującego.

Jeśli obrazy stworzył asystent AI, może też utworzyć ankietę i odczytać wyniki za ciebie. Zobacz [Niech asystent AI poprowadzi ankietę](/for/ai-agents).

## Dlaczego pytać ludzi, a nie model

Model może ocenić ostrość obrazu albo jego zgodność z promptem. To, czy obraz pasuje do twoich odbiorców, jest kwestią gustu i najlepiej ocenią to ci, dla których powstaje. Wybór jednego z dwóch trwa chwilę, więc głosujący poradzą sobie nawet z dużym zestawem.

## Czego Pairpoll nie robi

Pairpoll nie generuje obrazów i nie pobiera ich z adresu internetowego. Przesyłasz pliki, które już masz. Nie zbiera też komentarzy, więc pokazuje, który obraz ludzie wolą, ale nie mówi dlaczego.

## Wskazówki

- Najpierw odrzuć słabe warianty: ze zniekształconymi dłońmi, błędami w tekście lub artefaktami.
- Zostaw ten sam prompt i zmieniaj jedną rzecz, na przykład styl, kolor albo kadr. Wtedy wynik podpowie ci, o co prosić następnym razem.
- Pokaż każdy obraz w rozmiarze, w jakim zobaczą go odbiorcy. Nagłówek na całą szerokość strony wygląda inaczej niż miniatura na liście.

## Częste pytania

### Ile obrazów mogę porównać?

Od 2 do 16 w jednej ankiecie.

### Czy zobaczę, kto wybrał który obraz?

Tak. Widzisz imię i listę najlepszych każdego głosującego. Głosujący widzą na końcu tylko swoją listę.

### Czy to jest za darmo?

Tak. Pairpoll jest bezpłatny i open source. Ankiety, pliki i głosy są usuwane 30 dni po utworzeniu ankiety.

## Zobacz też

- [Niech asystent AI poprowadzi ankietę](/for/ai-agents)
- [Dokumentacja CLI](/docs/cli)
- [Projekty graficzne](/for/designs)
