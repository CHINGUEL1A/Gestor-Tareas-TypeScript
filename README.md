# Gestor de Tareas en TypeScript

Aplicación de consola para organizar tareas pendientes. Está escrita en TypeScript y guarda los cambios en un archivo JSON local.

## Funciones

- Agregar tareas con ID automático.
- Listar tareas pendientes y completadas.
- Cambiar el estado de una tarea.
- Eliminar tareas.
- Guardar la información entre ejecuciones en tareas.json.

## Requisitos

- Node.js 18 o posterior.
- npm.

## Instalación y uso

En la carpeta del proyecto ejecuta:

~~~sh
npm install
npm run build
npm start
~~~

El menú permite ver, agregar, marcar o eliminar tareas. Selecciona 0 para guardar y salir. El programa crea tareas.json en la carpeta desde la que se ejecuta.

## Estructura

- src/index.ts: tipos, menú y operaciones de las tareas.
- package.json: comandos y dependencias de desarrollo.
- tsconfig.json: opciones de compilación estricta.
- dist/: JavaScript generado por npm run build.
- tareas.json: datos locales creados al usar el programa.

Este proyecto es de consola; requiere compilar TypeScript antes de ejecutarlo con Node.js.
