# Image64

<img src="src/img/favicon.svg" alt="Image64" width="96">

[English](README.md) · [Русский](docs/README.ru.md) · [Español](docs/README.es.md)

![JavaScript vanilla](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black)
![UI HTML & CSS](https://img.shields.io/badge/UI-HTML%20%26%20CSS-E34F26?logo=html5&logoColor=white)
![Files FileReader API](https://img.shields.io/badge/Files-FileReader%20API-555555)
[![Check](https://github.com/d9911/image64/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/image64/actions/workflows/check.yml)

Turns images into Base64 and Base64 back into images. The files stay in your browser.

**Live:** [image64.d9911.org](https://image64.d9911.org/)

![An icon becomes Base64 text and then an image again](docs/demo.gif)

## Features

- Reads a chosen image and gives its Base64 Data URL.
- Shows an image from a Data URL or from bare Base64.
- Reports a missing image or invalid code in the interface.
- Provides light and dark themes and English, Spanish, and Russian translations.

## Run locally

This is a static site made of ES modules, so it needs an HTTP server; opening the file directly does not work. With Node.js 22 or later:

```bash
npm run dev     # Wrangler with the production headers
npm run check   # syntax and local file references
npm test        # domain tests
```

Without Node.js, run `python3 -m http.server 8000` and open [http://localhost:8000](http://localhost:8000).

## Structure

```text
wrangler.jsonc   Cloudflare deployment settings
index.html       markup and metadata
src/             application code
  app/           entry point that connects the features, global styles
  features/
    converter/   conversion: domain → ui
    language/    language menu and translations
    theme/       light and dark themes
  shared/        current year
  img/           icons
```

`domain` holds rules without browser APIs and is covered by tests. Features do not import each other; `src/app/main.js` connects them. The page loads these modules directly, without a build step.

## Technologies

HTML, CSS, JavaScript, FileReader API, and Web Storage API.

## Author

Denis Gutsuliak ([d9911.org](https://d9911.org/)), 2025–2026.

## License

Read the complete terms in [LICENSE](LICENSE).

[![License: GPL-3.0](https://img.shields.io/badge/license-GPL--3.0-blue)](LICENSE)
