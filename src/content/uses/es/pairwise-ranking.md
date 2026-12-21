---
seoTitle: "Comparación por pares de imágenes o videos, gratis | Pairpoll"
description: "Comparación por pares gratis y de código abierto. Sube de 2 a 16 imágenes o videos, comparte un enlace, la gente elige la mejor de cada par y obtienes un ranking."
title: "Un ranking por pares para imágenes o videos"
name: "Ranking por pares"
blurb: "Ordena imágenes o videos comparándolos de dos en dos."
lead: "Sube de 2 a 16 imágenes o videos y comparte un enlace. Cada persona ve las opciones de dos en dos y elige la mejor hasta definir su top. Recibes el top de cada votante y un ranking general. Pairpoll es gratis y de código abierto."
order: 9
demo: photos
demoQuestion: "¿Qué foto te gusta más?"
picture: "pairwise-tool"
---

## Qué hace una herramienta de ranking por pares

El ranking por pares, también llamado comparación por pares, consiste en valorar las opciones de dos en dos en lugar de ordenar una lista entera de una vez. Elegir una de dos es rápido, incluso cuando la lista es larga. La herramienta convierte esas elecciones en un ranking.

Muchas herramientas gratis de este tipo ordenan una lista de palabras para una sola persona, como tareas, ideas o nombres. Pairpoll ordena imágenes o videos, y mucha gente puede votar en la misma encuesta con un solo enlace.

## Cómo convierte Pairpoll las elecciones en un ranking

1. Subes de 2 a 16 imágenes o de 2 a 16 videos y escribes la pregunta que verán los votantes.
2. Decides si cada votante define un top 1, 3 o 5.
3. Cada votante recibe las opciones en un orden aleatorio propio y completa una eliminatoria. La opción que elige pasa a la siguiente ronda hasta que hay una ganadora clara. Unas pocas elecciones más definen los demás puestos de su top.
4. Cada votante termina con su propio top. Pairpoll suma todos los tops en un ranking general.

El ranking general da puntos por cada puesto. Con un top 3, el primer puesto recibe 3 puntos, el segundo 2 y el tercero 1. Si dos opciones tienen los mismos puntos, queda por delante la que tiene más primeros puestos. Si también empatan en eso, comparten el puesto. En el ranking solo cuentan los votantes que terminan.

## Cuántas elecciones hace cada votante

Una eliminatoria necesita muchas menos elecciones que comparar todos los pares:

| Opciones | Top 1 | Top 3 | Top 5 | Todos los pares |
| --- | --- | --- | --- | --- |
| 4 | 3 | 4 | 4 | 6 |
| 8 | 7 | 8 | 11 | 28 |
| 16 | 15 | 16 | 19 | 120 |

Con menos elecciones es más fácil terminar la encuesta, sobre todo en el teléfono.

## Eliminatoria o todos los pares: cuál necesitas

Pairpoll no compara cada opción con todas las demás. Eso mantiene cortas las encuestas, y tiene un precio. El top de cada votante incluye solo los primeros puestos, no el orden completo. El segundo puesto es para la opción que perdió la final, así que, si las dos favoritas de un votante se cruzan en la primera ronda, una de ellas sale pronto. Como el orden es aleatorio para cada votante, esto se compensa a medida que vota más gente. Aun así, el top de un solo votante no es un ranking completo.

Una herramienta que muestra todos los pares (el sistema de todos contra todos) es mejor cuando:

- necesitas el orden completo de todas las opciones, no solo los primeros puestos
- haces el ranking por tu cuenta o con una o dos personas, y no importa hacer muchas elecciones
- tus opciones son texto, como tareas, funciones o nombres
- necesitas pesos o puntuaciones para una decisión formal

Pairpoll es mejor cuando:

- tus opciones son imágenes o videos
- debe votar mucha gente con un solo enlace y sin cuenta
- quieres el top de cada votante además del ranking general
- solo necesitas saber cuáles son las opciones más fuertes

## Gratis y de código abierto

Usar Pairpoll es gratis. El [código está en GitHub](https://github.com/BuildShipGrowRepeat/pairpoll) con licencia MIT. Cada votante escribe un nombre y empieza. Solo inicia sesión quien crea la encuesta, con un enlace que llega por correo. Las encuestas, los archivos y los votos se eliminan 30 días después de crear la encuesta.

Los agentes de IA pueden crear encuestas y leer los resultados con una API REST, una herramienta de línea de comandos o un servidor MCP. Consulta [Pairpoll para agentes de IA](/docs/agents).

## Límites

- De 2 a 16 opciones por encuesta, todas imágenes o todas videos.
- Imágenes: JPEG, PNG, WebP o GIF de hasta 10 MB cada una. Videos: MP4 o WebM de hasta 30 MB cada uno.
- Hasta 200 votantes por encuesta. El límite predeterminado es 50.
- No admite opciones de solo texto ni comentarios de los votantes.

## Contenido relacionado

- [Cómo funciona la votación por pares](/guides/how-voting-in-pairs-works)
- [El método de comparación por pares](/guides/paired-comparison-method): cómo comparar todos los pares a mano.
- [¿Cuántos votantes necesitas?](/guides/how-many-voters-do-you-need)
- [PollUnit](/alternatives/pollunit) y [OpinionX](/alternatives/opinionx) también hacen votaciones por pares. Cada página compara esa herramienta con Pairpoll.
