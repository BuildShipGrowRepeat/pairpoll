---
seoTitle: "Servidor MCP de encuestas para Claude y ChatGPT | Pairpoll"
description: "Con el servidor MCP de Pairpoll, Claude, ChatGPT o un agente de código crea una encuesta de imágenes o videos, te da el enlace y lee el ranking. Gratis, con tu público."
title: "Deja la encuesta en manos de tu asistente de IA"
name: "Asistentes de IA"
blurb: "Claude, ChatGPT o un agente de código prepara la encuesta y lee los resultados."
lead: "Pide a Claude, ChatGPT o un agente de código que haga una encuesta de imágenes o videos. Crea la encuesta, te da el enlace para compartir y te cuenta cómo queda el ranking. Pairpoll es gratis, y a los votantes los eliges tú."
order: 12
demo: designs
picture: "agents"
---

## Qué puede hacer tu asistente

El servidor MCP de Pairpoll, en `https://pairpoll.com/mcp`, da al asistente ocho herramientas:

- crear una encuesta de imágenes o videos como borrador
- obtener la página donde subes los archivos
- iniciar la encuesta y obtener el enlace de votación
- leer los resultados: el ranking general y el top de cada votante
- ver la lista de tus encuestas
- cerrar una encuesta
- quitar el resultado de un votante
- eliminar una encuesta con sus archivos

Lo mismo se puede hacer con la herramienta de línea de comandos y la API REST, que además suben los archivos directamente.

## Tres formas de conectarlo

**Apps de chat como Claude y ChatGPT.** Añade `https://pairpoll.com/mcp` como conector personalizado e inicia sesión con tu correo de Pairpoll. Los pasos están en la [página del servidor MCP](/docs/mcp). Puedes desconectar una app cuando quieras desde tu cuenta de Pairpoll.

**Agentes de código como Claude Code, Codex y Cursor.** Crea una clave de API en tu cuenta de Pairpoll y añade el servidor MCP con esa clave. En la [página del servidor MCP](/docs/mcp) está el comando para cada uno.

**Scripts y agentes con terminal.** La [herramienta de línea de comandos `pairpoll`](/docs/cli) crea una encuesta a partir de una carpeta de archivos en un solo paso. La [API REST](/docs/api) hace lo mismo por HTTP.

## Qué le puedes pedir

- “Haz una encuesta con estas cuatro miniaturas, top 3, y mándame el enlace”.
- “Prepara una encuesta de videos en la que cada video se reproduzca una vez. Hasta 30 votantes”.
- “¿Cómo va la encuesta del logo? ¿Cuál va ganando?”.
- “Cierra la encuesta de la portada y dame el top 3 con los puntos”.

## Límites

- El conector de Pairpoll no admite archivos adjuntos en un chat. En su lugar, el asistente te da un enlace y subes las imágenes o los videos desde el navegador. La herramienta de línea de comandos y la API suben los archivos directamente.
- Pairpoll no descarga archivos desde direcciones web.
- Pairpoll no busca votantes. Tú compartes el enlace con tu público, tus clientes o tu equipo.
- Cada encuesta admite de 2 a 16 imágenes o de 2 a 16 videos, y hasta 200 votantes. El límite predeterminado es de 50; súbelo antes de iniciar la encuesta.

## Pairpoll y los servidores MCP con panel

Algunos servicios de investigación también tienen servidor MCP. [El de PickFu](https://www.pickfu.com/docs/integrations/mcp-server.md), por ejemplo, crea cuestionarios para sus participantes pagados y da un precio antes de enviarlos. Usa un servicio así cuando necesites respuestas de desconocidos de un público objetivo. Usa Pairpoll cuando deban decidir tus espectadores, tus clientes o tu equipo. En [PickFu y Pairpoll comparados](/alternatives/pickfu) hay más detalles.

## Preguntas frecuentes

### ¿Es gratis?

Sí. Pairpoll es gratis y de código abierto. Las encuestas, los archivos y los votos se eliminan 30 días después de crear la encuesta.

### ¿Puede ver el asistente quién ha votado?

Lee los mismos resultados que ves tú: el nombre, el estado y el top de cada votante. Los votantes nunca inician sesión.

### ¿Tengo que instalar algo?

No, si usas una app de chat o un agente de código compatible con servidores MCP remotos. La herramienta de línea de comandos necesita Node.js 22 o posterior.

## Contenido relacionado

- [Pairpoll para agentes de IA](/docs/agents): la receta completa que puede seguir un agente.
- [Elegir la mejor imagen generada con IA](/for/ai-images)
- [Cómo funciona la votación por pares](/guides/how-voting-in-pairs-works)
