---
seoTitle: "Elige la mejor imagen generada con IA por votación | Pairpoll"
description: "¿Generaste una docena de imágenes con IA y no sabes cuál usar? Pon hasta 16 en una encuesta gratis, envía un enlace y deja que la gente elija la mejor de cada par."
title: "Deja que la gente elija la mejor imagen generada con IA"
name: "Imágenes de IA"
blurb: "Elige la mejor de tus variantes generadas con IA."
lead: "Con un generador de imágenes es fácil sacar una docena de versiones. Lo difícil es elegir una. Pon hasta 16 en una encuesta y envía un enlace. Cada persona ve las imágenes de dos en dos y elige la mejor hasta definir su top."
order: 13
demo: thumbnails
demoQuestion: "¿Qué imagen usarías?"
---

## Cuándo te sirve

Generaste varias versiones para una portada, una cabecera, un anuncio o una ilustración, y varias son buenas. Las has mirado tanto que ya te parecen todas iguales. Las personas a las que va dirigida la imagen todavía no han visto ninguna, así que pregúntales.

## Cómo funciona

1. Genera tus variantes y guárdalas en una carpeta. Pairpoll acepta JPEG, PNG, WebP o GIF, de hasta 10 MB cada una.
2. Crea una encuesta en el navegador o deja que tu agente de IA la haga a partir de la carpeta con la herramienta de línea de comandos:

   ```sh
   pairpoll create ./out --question "Which image would you use?" --top 3 --open
   ```

3. Envía el enlace de votación a tu público, tu equipo o tu cliente. Cada votante escribe un nombre y empieza, sin registrarse.
4. Abre los resultados para ver el ranking general y el top de cada votante.

Si las imágenes las hizo un asistente de IA, también puede crear la encuesta y leer los resultados por ti. Consulta [Deja la encuesta en manos de tu asistente de IA](/for/ai-agents).

## Por qué preguntar a personas y no a un modelo

Un modelo puede puntuar la nitidez de una imagen o ver si se ajusta a un prompt. Que sea la imagen adecuada para tu público es cuestión de gusto, y eso lo juzgan mejor las personas para las que la haces. Elegir una de dos es rápido, así que se puede votar una serie larga sin problema.

## Lo que no hace

Pairpoll no genera imágenes ni las importa desde una dirección web. Subes los archivos que ya tienes. Tampoco recoge comentarios, así que muestra qué imagen prefiere la gente, pero no por qué.

## Consejos

- Haz antes una primera selección. Descarta las variantes con manos deformes, texto incorrecto o defectos visibles.
- Mantén el mismo prompt y cambia una sola cosa, como el estilo, el color o el encuadre. Así el resultado te dice qué pedir la próxima vez.
- Muestra cada imagen al tamaño en que se va a ver. Una cabecera a todo lo ancho no se ve igual que una miniatura en un feed.

## Preguntas frecuentes

### ¿Cuántas imágenes puedo comparar?

De 2 a 16 en cada encuesta.

### ¿Puedo ver quién eligió cada imagen?

Sí. Ves el nombre y el top de cada votante. Cada votante solo ve su propio top al final.

### ¿Es gratis?

Sí. Pairpoll es gratis y de código abierto. Las encuestas, los archivos y los votos se eliminan 30 días después de crear la encuesta.

## Contenido relacionado

- [Deja la encuesta en manos de tu asistente de IA](/for/ai-agents)
- [Referencia de la CLI](/docs/cli)
- [Diseños](/for/designs)
