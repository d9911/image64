# Image64

<img src="../src/img/favicon.svg" alt="Image64" width="96">

[English](../README.md) · [Русский](README.ru.md) · [Español](README.es.md)

![JavaScript vanilla](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black)
![UI HTML & CSS](https://img.shields.io/badge/UI-HTML%20%26%20CSS-E34F26?logo=html5&logoColor=white)
![Light WebGL](https://img.shields.io/badge/Light-WebGL-990000?logo=webgl&logoColor=white)
![Dependencies none](https://img.shields.io/badge/dependencies-none-2E7D32)
[![Check](https://github.com/d9911/image64/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/image64/actions/workflows/check.yml)

Превращает картинки в Base64 и обратно. Файлы остаются в вашем браузере, а свет на фоне берёт цвета вашей картинки.

**Сайт:** [image64.d9911.org](https://image64.d9911.org/)

![Картинка становится кодом, а свет меняет цвета](demo.gif)

## Возможности

- Выберите, перетащите или вставьте картинку — код появится сразу. Вставьте код — появится картинка.
- Выдаёт код как Data URL, чистый Base64, CSS или HTML-тег и понимает все четыре вида при вставке, а ещё SVG в виде текста.
- Узнаёт тип чистого Base64: PNG, JPEG, GIF, WebP, SVG, BMP, ICO.
- Показывает тип, размер в пикселях, вес файла и длину кода; копирует код и сохраняет картинку.
- Окрашивает лучи света и полосы прокрутки самыми сильными оттенками картинки. При уменьшении движения свет неподвижен.
- Есть тёмная и светлая темы и переводы на английский, испанский и русский; выбор запоминается.

## Скриншоты

| Тёмная тема | Светлая тема | Телефон |
| --- | --- | --- |
| ![Тёмная тема](screenshot.png) | ![Светлая тема](light.png) | <img src="phone.png" alt="Телефон" width="200"> |

## Локальный запуск

Это статический сайт из ES-модулей, поэтому ему нужен HTTP-сервер: открыть файл напрямую не получится. С Node.js 22 или новее:

```bash
npm run dev     # Wrangler с боевыми заголовками
npm run check   # синтаксис и ссылки на локальные файлы
npm test        # тесты правил
```

Без Node.js запустите `python3 -m http.server 8000` и откройте [http://localhost:8000](http://localhost:8000).

## Структура

```text
index.html                   разметка и метаданные
src/app/                     точка входа, которая соединяет функции, и общие стили
src/features/converter/      картинка ↔ код; правила лежат в image-code.js
src/features/light/          лучи на WebGL, цвета картинки — в palette.js
src/features/language/       меню и переводы
src/features/theme/          тёмная и светлая темы
src/features/design-prompt/  описание дизайна
src/shared/                  текущий год, полоса прокрутки
src/fonts/                   шрифты (SIL OFL 1.1)
src/img/                     иконки и картинка для соцсетей
```

Функции не импортируют друг друга, их соединяет `src/app/main.js`. Страница загружает модули напрямую, без сборки и библиотек.

## Технологии

HTML, CSS, JavaScript, WebGL, FileReader API, Clipboard API и Web Storage API.

## Автор

Denis Gutsuliak ([d9911.org](https://d9911.org/)), 2025–2026.

## Лицензия

Полные условия — в файле [LICENSE](../LICENSE).

[![License: GPL-3.0](https://img.shields.io/badge/license-GPL--3.0-blue)](../LICENSE)
