English | [Español](README.es.md) | [Русский](README.ru.md)

# Image64

A browser utility for converting image files to Base64 Data URLs and displaying images decoded from Base64 input.

## Web address

[image64.d9911.org](https://image64.d9911.org/)

## Features

- Reads a selected image with `FileReader` and outputs its Base64 Data URL.
- Decodes either an image Data URL or Base64 input into an image preview.
- Reports missing or invalid inputs in the interface.
- Provides light and dark themes and English, Spanish, and Russian interface translations.

## Usage

1. Select an image and choose **Image → Base64** to obtain a Data URL.
2. Paste a Base64 string or image Data URL into the second field.
3. Choose **Base64 → Image** to display the decoded image.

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

## License

Distribution terms are provided in [LICENSE](LICENSE).

## Author

Denis Gutsuliak ([d9911.org](https://d9911.org/)).
