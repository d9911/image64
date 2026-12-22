# Image64

<img src="src/img/favicon.svg" alt="Image64" width="96">

[English](README.md) · [Русский](docs/README.ru.md) · [Español](docs/README.es.md)

![JavaScript vanilla](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black)
![UI HTML & CSS](https://img.shields.io/badge/UI-HTML%20%26%20CSS-E34F26?logo=html5&logoColor=white)
![Light WebGL](https://img.shields.io/badge/Light-WebGL-990000?logo=webgl&logoColor=white)
![Dependencies none](https://img.shields.io/badge/dependencies-none-2E7D32)
[![Check](https://github.com/d9911/image64/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/image64/actions/workflows/check.yml)

Turns pictures into Base64 and Base64 back into pictures. Files stay in your browser, and the light behind the page takes the colours of your picture.

**Live:** [image64.d9911.org](https://image64.d9911.org/)

![A picture becomes code, and the light changes its colours](docs/demo.gif)

## Features

- Choose, drop, or paste a picture: the code appears at once. Paste code: the picture appears.
- Gives the code as a Data URL, bare Base64, CSS, or an HTML tag; understands all four when pasted, and SVG written as text.
- Recognizes the type of bare Base64: PNG, JPEG, GIF, WebP, SVG, BMP, ICO.
- Shows type, pixels, file size, and length of the code; copies the code and saves the picture.
- Colours the rays of light and the scrollbars with the strongest hues of the picture. With reduced motion the light stands still.
- Provides dark and light themes and English, Spanish, and Russian translations; both choices are saved.

## Screenshots

| Dark theme | Light theme | Phone |
| --- | --- | --- |
| ![Dark theme](docs/screenshot.png) | ![Light theme](docs/light.png) | <img src="docs/phone.png" alt="Phone" width="200"> |

## Run locally

This is a static site made of ES modules, so it needs an HTTP server; opening the file directly does not work. With Node.js 22 or later:

```bash
npm run dev     # Wrangler with the production headers
npm run check   # syntax and local file references
npm test        # tests of the rules
```

Without Node.js, run `python3 -m http.server 8000` and open [http://localhost:8000](http://localhost:8000).

## Structure

```text
index.html                   markup and metadata
src/app/                     entry point that connects the features, global styles
src/features/converter/      picture ↔ code; the rules are in image-code.js
src/features/light/          WebGL rays, colours of the picture in palette.js
src/features/language/       menu and translations
src/features/theme/          dark and light themes
src/features/design-prompt/  description of the design
src/shared/                  current year, scrollbar
src/fonts/                   fonts (SIL OFL 1.1)
src/img/                     icons and social card
```

Features do not import each other; `src/app/main.js` connects them. The page loads these modules directly, without a build step or libraries.

## Technologies

HTML, CSS, JavaScript, WebGL, FileReader API, Clipboard API, and Web Storage API.

## Author

Denis Gutsuliak ([d9911.org](https://d9911.org/)), 2025–2026.

## License

Read the complete terms in [LICENSE](LICENSE).

[![License: GPL-3.0](https://img.shields.io/badge/license-GPL--3.0-blue)](LICENSE)
