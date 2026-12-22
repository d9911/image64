# Image64

<img src="src/favicon.svg" alt="Image64 icon" width="96">

[English](README.md) · [Русский](README.ru.md) · [Español](README.es.md)

![JavaScript vanilla](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black)
![UI HTML & CSS](https://img.shields.io/badge/UI-HTML%20%26%20CSS-E34F26?logo=html5&logoColor=white)
![Files FileReader API](https://img.shields.io/badge/Files-FileReader%20API-555555)
[![Check](https://github.com/d9911/image64/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/image64/actions/workflows/check.yml)

Una utilidad de navegador para convertir archivos de imagen en URL de datos Base64 y mostrar imágenes decodificadas desde una entrada Base64.

**En línea:** [image64.d9911.org](https://image64.d9911.org/)

![Interfaz de Image64](docs/screenshot.png)

## Funciones

- Lee una imagen seleccionada con `FileReader` y muestra su URL de datos Base64.
- Decodifica una URL de datos de imagen o una entrada Base64 en una vista previa de imagen.
- Informa en la interfaz sobre entradas ausentes o no válidas.
- Ofrece temas claro y oscuro y traducciones de interfaz en inglés, español y ruso.

## Ejecución local

Es un sitio estático. Desde la raíz del repositorio, sirve los archivos con cualquier servidor HTTP estático; por ejemplo:

```bash
python3 -m http.server 8000
```

Después abre [http://localhost:8000](http://localhost:8000).

## Estructura

```text
index.html              marcado de la aplicación
src/styles.css          estilos de la interfaz
src/theme.css           estilos de tema
src/script.js           lógica de conversión, vista previa, tema e idioma
src/icons/              iconos de la aplicación
src/manifest.webmanifest manifiesto de aplicación web
```

## Tecnologías

HTML, CSS, JavaScript, FileReader API y Web Storage API.

## Autor

Denis Gutsuliak ([d9911.org](https://d9911.org/)), 2025–2026.

## Licencia

Lee los términos completos en [LICENSE](LICENSE).

[![License: GPL-3.0](https://img.shields.io/badge/license-GPL--3.0-blue)](LICENSE)
