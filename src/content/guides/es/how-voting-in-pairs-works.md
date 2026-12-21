---
seoTitle: "Comparación por pares: cómo funciona la votación | Pairpoll"
description: "Qué es la comparación por pares, cómo Pairpoll convierte elecciones entre dos opciones en el top de cada votante y un ranking general, y cuándo usarla."
title: "Comparación por pares: cómo funciona la votación"
blurb: "Cómo las elecciones entre dos opciones forman el top de cada votante y un ranking general."
published: 2026-11-19
order: 1
picture: "pairwise"
---

Votar por pares significa que cada persona compara dos opciones a la vez y elige la que prefiere. También se llama comparación por pares o ranking por pares. Elegir entre dos es más fácil que ordenar una lista entera o poner nota a cada opción.

## Qué ve un votante

El votante abre el enlace de votación, escribe su nombre y empieza. Ve dos opciones, una al lado de la otra, y elige una. Luego ve el siguiente par, y así sucesivamente hasta definir su top. Al final ve ese top.

Con videos, quien crea la encuesta puede activar “Cada video se reproduce una vez”. Entonces los dos videos de un par se reproducen hasta el final, sin poder repetir, pausar, avanzar ni retroceder, antes de que se pueda elegir. Si la opción está desactivada, y siempre con imágenes, se puede mirar todo el tiempo que haga falta.

## Cómo se forman los pares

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

Cada votante tiene su propia eliminatoria:

1. Las opciones se ordenan al azar, así que cada votante las encuentra en un orden distinto.
2. Se agrupan en pares. La opción que eliges pasa a la siguiente ronda.
3. Si el número de opciones es impar, algunas pasan directamente a la siguiente ronda.
4. Las rondas continúan hasta que hay una ganadora clara. Después, unos pocos pares más definen los demás puestos del top del votante, como el tercero.

Una eliminatoria necesita muchas menos elecciones que comparar todos los pares. Con 16 opciones, todos los pares posibles serían 120 elecciones. Una eliminatoria encuentra la ganadora en 15.

## Cómo funciona el ranking general

Quien crea la encuesta elige un top de 1, 3 o 5. El top de cada votante que termina da puntos: con un top 3, el primer puesto recibe 3 puntos, el segundo 2 y el tercero 1. El ranking general suma los puntos de todos los votantes. Si dos opciones tienen los mismos puntos, queda por delante la que tiene más primeros puestos. Si también empatan en eso, comparten el puesto.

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

En el ranking solo cuentan los votantes que terminaron. Quien lo deja a medias no lo cambia.

## Lo que una eliminatoria no puede decirte

Una eliminatoria no es un ranking completo de todas las opciones para cada votante. Una opción que se cruza pronto con una rival fuerte sale pronto de la eliminatoria de ese votante, aunque hubiera ganado a las demás. Como el orden es aleatorio para cada votante, esto se compensa a medida que vota más gente.

## Cuándo usarla

La votación por pares funciona mejor cuando las opciones se parecen y la pregunta es cuestión de gusto: qué miniatura, qué logo, qué versión de un video. Si necesitas el motivo de cada elección o una nota en una escala, usa un cuestionario.

## Contenido relacionado

- [¿Cuántos votantes necesitas?](/guides/how-many-voters-do-you-need)
- [El método de comparación por pares](/guides/paired-comparison-method): cómo comparar todos los pares a mano.
- [MaxDiff, preguntas de ranking o comparación por pares](/guides/maxdiff-vs-pairwise-comparison)
- [Un ranking por pares para imágenes o videos](/for/pairwise-ranking): cuántas elecciones hace un votante y cuándo conviene más una herramienta que muestra todos los pares.
- [Miniaturas](/for/thumbnails), [logos](/for/logos) y [versiones de un video](/for/video-cuts): cómo funciona una encuesta en cada caso.
