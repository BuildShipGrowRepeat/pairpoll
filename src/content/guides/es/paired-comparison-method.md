---
seoTitle: "Método de comparación por pares, con ejemplo | Pairpoll"
description: "El método de comparación por pares paso a paso: compara todos los pares, cuenta las victorias y mira cuánto aumenta el número de pares al alargar la lista."
title: "El método de comparación por pares"
blurb: "Ordena opciones comparando todos los pares: cómo hacerlo a mano y cuándo se hace demasiado largo."
published: 2026-11-19
order: 6
picture: "paired-method"
---

El método de comparación por pares ordena una lista de opciones comparándolas de dos en dos. Comparas cada opción con todas las demás, anotas la ganadora de cada par y cuentas las victorias. La opción con más victorias queda primera. Es útil cuando cuesta ordenar una lista de una vez, porque una elección entre dos es fácil.

## Cómo hacerlo a mano

Imagina que un equipo elige entre cinco propuestas de logo: A, B, C, D y E.

1. Escribe todos los pares: A-B, A-C, A-D, A-E, B-C, B-D, B-E, C-D, C-E y D-E. Son 10 pares.
2. En cada par, decide qué opción es mejor y anota la ganadora.
3. Cuenta las victorias de cada opción.
4. Ordena las opciones por victorias.

<div class="article-picture all-pairs-picture" aria-hidden="true">
  <span>A–B</span><span>A–C</span><span>A–D</span><span>A–E</span><span>B–C</span>
  <span>B–D</span><span>B–E</span><span>C–D</span><span>C–E</span><span>D–E</span>
</div>

Con una tabla es más fácil llevar la cuenta. Cada celda contiene la ganadora del par formado por su fila y su columna, así que solo rellenas la mitad por encima de la diagonal:

| | B | C | D | E |
| --- | --- | --- | --- | --- |
| A | A | C | A | A |
| B | | C | B | E |
| C | | | C | C |
| D | | | | E |

Ahora cuenta las victorias:

| Opción | Victorias |
| --- | --- |
| C | 4 |
| A | 3 |
| E | 2 |
| B | 1 |
| D | 0 |

C ganó a todas las demás, así que queda primera. En un grupo, cada persona rellena su propia tabla y tú sumas las victorias de todas.

## Cuántas comparaciones hacen falta

Cada opción se compara una vez con cada una de las demás, así que una lista de n opciones tiene n × (n − 1) ÷ 2 pares:

| Opciones | Pares |
| --- | --- |
| 3 | 3 |
| 5 | 10 |
| 8 | 28 |
| 10 | 45 |
| 16 | 120 |

Duplicar la lista cuadruplica, más o menos, el trabajo: 8 opciones son 28 decisiones por persona, y 16 son 120.

## Cuándo deja de funcionar

- **Listas largas.** Diez opciones ya son 45 decisiones por persona, y eso es pedir mucho a cualquiera.
- **Mucha gente.** Cada persona tiene que hacer todas las comparaciones, y alguien tiene que reunir y sumar todas las tablas.
- **Empates.** Dos opciones pueden terminar con las mismas victorias. Puedes desempatar mirando cuál ganó cuando se compararon entre sí, pero con tres o más opciones empatadas los pares pueden formar un círculo: A gana a B, B gana a C y C gana a A.
- **Victorias sin matices.** Una victoria es una victoria. El método no muestra si A era mucho mejor que B o apenas un poco.

## La eliminatoria como atajo

Una eliminatoria se salta la mayoría de los pares. Las opciones se enfrentan por rondas, la elegida avanza y la ganadora queda clara con una elección menos que el número de opciones: 15 elecciones para 16 opciones en lugar de 120. Unas pocas elecciones más definen el segundo y el tercer puesto.

El precio es que una eliminatoria no compara todos los pares. Una opción que se cruza pronto con una rival fuerte sale pronto, aunque hubiera ganado a todas las demás. Si el orden es aleatorio para cada persona, eso se compensa en el grupo, pero el resultado de una sola persona no es un ranking completo. [Eliminatoria o todos los pares](/for/pairwise-ranking#eliminatoria-o-todos-los-pares-cuál-necesitas) explica cuándo conviene cada una.

## Cómo hacerlo en grupo con Pairpoll

Pairpoll usa la versión con eliminatoria para imágenes o videos. Subes de 2 a 16 opciones y compartes un enlace. Cada persona las ve de dos en dos, en un orden aleatorio propio, y elige una hasta definir su top 1, 3 o 5. Pairpoll suma los tops de todos los votantes en un ranking general, con puntos por cada puesto.

Pairpoll no hace la comparación completa de todos los pares y no admite opciones de texto. Para una tabla completa con opciones de texto, conviene más una hoja de cálculo o una herramienta que muestre todos los pares.

## Contenido relacionado

- [Comparación por pares: cómo funciona la votación](/guides/how-voting-in-pairs-works)
- [Un ranking por pares para imágenes o videos](/for/pairwise-ranking)
- [¿Cuántos votantes necesitas?](/guides/how-many-voters-do-you-need)
- [MaxDiff, preguntas de ranking o comparación por pares](/guides/maxdiff-vs-pairwise-comparison)
