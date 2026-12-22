# Image64

<img src="src/favicon.svg" alt="Image64 icon" width="96">

[English](README.md) · [Русский](README.ru.md) · [Español](README.es.md)

![JavaScript vanilla](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black)
![UI HTML & CSS](https://img.shields.io/badge/UI-HTML%20%26%20CSS-E34F26?logo=html5&logoColor=white)
![Files FileReader API](https://img.shields.io/badge/Files-FileReader%20API-555555)
[![Check](https://github.com/d9911/image64/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/image64/actions/workflows/check.yml)

A browser utility for converting image files to Base64 Data URLs and displaying images decoded from Base64 input.

**Live:** [image64.d9911.org](https://image64.d9911.org/)

![Image64 interface](docs/screenshot.png)

## Features

- Reads a selected image with `FileReader` and outputs its Base64 Data URL.
- Decodes either an image Data URL or Base64 input into an image preview.
- Reports missing or invalid inputs in the interface.
- Provides light and dark themes and English, Spanish, and Russian interface translations.

## Run locally

This is a static site. From the repository root, serve the files with any static HTTP server, for example:

```bash
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000).

## Structure

```text
index.html              application markup
src/styles.css          interface styles
src/theme.css           theme styles
src/script.js           conversion, preview, theme, and language logic
src/icons/              application icons
src/manifest.webmanifest web app manifest
```

## Technologies

HTML, CSS, JavaScript, FileReader API, and Web Storage API.

## Author

Denis Gutsuliak ([d9911.org](https://d9911.org/)), 2025–2026.

## License

Read the complete terms in [LICENSE](LICENSE).

[![License: GPL-3.0](https://img.shields.io/badge/license-GPL--3.0-blue)](LICENSE)
