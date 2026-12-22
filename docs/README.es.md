# Image64

<img src="../src/img/favicon.svg" alt="Image64" width="96">

[English](../README.md) · [Русский](README.ru.md) · [Español](README.es.md)

![JavaScript vanilla](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black)
![UI HTML & CSS](https://img.shields.io/badge/UI-HTML%20%26%20CSS-E34F26?logo=html5&logoColor=white)
![Files FileReader API](https://img.shields.io/badge/Files-FileReader%20API-555555)
[![Check](https://github.com/d9911/image64/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/image64/actions/workflows/check.yml)

Convierte imágenes en Base64 y Base64 en imágenes. Los archivos se quedan en tu navegador.

**En línea:** [image64.d9911.org](https://image64.d9911.org/)

![Un icono se convierte en texto Base64 y luego vuelve a ser imagen](demo.gif)

## Funciones

- Lee la imagen elegida y entrega su Data URL en Base64.
- Muestra una imagen a partir de un Data URL o de Base64 puro.
- Avisa si falta la imagen o el código no es válido.
- Ofrece temas claro y oscuro y traducciones al inglés, español y ruso.

## Ejecución local

Es un sitio estático de módulos ES, así que necesita un servidor HTTP; no funciona al abrir el archivo directamente. Con Node.js 22 o posterior:

```bash
npm run dev     # Wrangler con las cabeceras de producción
npm run check   # sintaxis y referencias a archivos locales
npm test        # pruebas de las reglas
```

Sin Node.js, ejecuta `python3 -m http.server 8000` y abre [http://localhost:8000](http://localhost:8000).

## Estructura

```text
wrangler.jsonc   ajustes de despliegue en Cloudflare
index.html       marcado y metadatos
src/             código de la aplicación
  app/           punto de entrada que conecta las funciones y estilos globales
  features/
    converter/   conversión: domain → ui
    language/    menú de idiomas y traducciones
    theme/       temas claro y oscuro
  shared/        año actual
  img/           iconos
```

`domain` contiene reglas sin API del navegador y tiene pruebas. Las funciones no se importan entre sí; `src/app/main.js` las conecta. La página carga los módulos directamente, sin compilación.

## Tecnologías

HTML, CSS, JavaScript, FileReader API y Web Storage API.

## Autor

Denis Gutsuliak ([d9911.org](https://d9911.org/)), 2025–2026.

## Licencia

Las condiciones completas están en [LICENSE](../LICENSE).

[![License: GPL-3.0](https://img.shields.io/badge/license-GPL--3.0-blue)](../LICENSE)
