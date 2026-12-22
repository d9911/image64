# Image64

<img src="../src/img/favicon.svg" alt="Image64" width="96">

[English](../README.md) · [Русский](README.ru.md) · [Español](README.es.md)

![JavaScript vanilla](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black)
![UI HTML & CSS](https://img.shields.io/badge/UI-HTML%20%26%20CSS-E34F26?logo=html5&logoColor=white)
![Light WebGL](https://img.shields.io/badge/Light-WebGL-990000?logo=webgl&logoColor=white)
![Dependencies none](https://img.shields.io/badge/dependencies-none-2E7D32)
[![Check](https://github.com/d9911/image64/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/image64/actions/workflows/check.yml)

Convierte imágenes en Base64 y Base64 en imágenes. Los archivos se quedan en tu navegador y la luz del fondo toma los colores de tu imagen.

**En línea:** [image64.d9911.org](https://image64.d9911.org/)

![Una imagen se convierte en código y la luz cambia de color](demo.gif)

## Funciones

- Elige, suelta o pega una imagen: el código aparece al instante. Pega código: aparece la imagen.
- Entrega el código como Data URL, Base64 puro, CSS o etiqueta HTML, y entiende los cuatro al pegarlos, además de SVG escrito como texto.
- Reconoce el tipo del Base64 puro: PNG, JPEG, GIF, WebP, SVG, BMP, ICO.
- Muestra tipo, píxeles, tamaño del archivo y longitud del código; copia el código y guarda la imagen.
- Tiñe los rayos de luz y las barras de desplazamiento con los tonos más fuertes de la imagen. Con movimiento reducido la luz queda quieta.
- Ofrece temas oscuro y claro y traducciones al inglés, español y ruso; ambas elecciones se guardan.

## Capturas

| Tema oscuro | Tema claro | Teléfono |
| --- | --- | --- |
| ![Tema oscuro](screenshot.png) | ![Tema claro](light.png) | <img src="phone.png" alt="Teléfono" width="200"> |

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
index.html                   marcado y metadatos
src/app/                     punto de entrada que conecta las funciones y estilos globales
src/features/converter/      imagen ↔ código; las reglas están en image-code.js
src/features/light/          rayos con WebGL, colores de la imagen en palette.js
src/features/language/       menú y traducciones
src/features/theme/          temas oscuro y claro
src/features/design-prompt/  descripción del diseño
src/shared/                  año actual, barra de desplazamiento
src/fonts/                   fuentes (SIL OFL 1.1)
src/img/                     iconos e imagen para redes
```

Las funciones no se importan entre sí; `src/app/main.js` las conecta. La página carga los módulos directamente, sin compilación ni bibliotecas.

## Tecnologías

HTML, CSS, JavaScript, WebGL, FileReader API, Clipboard API y Web Storage API.

## Autor

Denis Gutsuliak ([d9911.org](https://d9911.org/)), 2025–2026.

## Licencia

Las condiciones completas están en [LICENSE](../LICENSE).

[![License: GPL-3.0](https://img.shields.io/badge/license-GPL--3.0-blue)](../LICENSE)
