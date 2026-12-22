# Image64

<img src="src/favicon.svg" alt="Image64 icon" width="96">

[English](README.md) · [Русский](README.ru.md) · [Español](README.es.md)

![JavaScript vanilla](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black)
![UI HTML & CSS](https://img.shields.io/badge/UI-HTML%20%26%20CSS-E34F26?logo=html5&logoColor=white)
![Files FileReader API](https://img.shields.io/badge/Files-FileReader%20API-555555)
[![Check](https://github.com/d9911/image64/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/image64/actions/workflows/check.yml)

Браузерный инструмент для преобразования файлов изображений в Base64 Data URL и отображения изображений, декодированных из Base64-ввода.

**Онлайн:** [image64.d9911.org](https://image64.d9911.org/)

![Интерфейс Image64](docs/screenshot.png)

## Возможности

- Читает выбранное изображение через `FileReader` и выводит его Base64 Data URL.
- Декодирует URL данных изображения или Base64-ввод в предпросмотр изображения.
- Сообщает в интерфейсе об отсутствующих или некорректных данных.
- Поддерживает светлую и тёмную темы, а также английский, испанский и русский интерфейс.

## Локальный запуск

Это статический сайт. В корне репозитория запустите любой статический HTTP-сервер, например:

```bash
python3 -m http.server 8000
```

Затем откройте [http://localhost:8000](http://localhost:8000).

## Структура

```text
index.html              разметка приложения
src/styles.css          стили интерфейса
src/theme.css           стили темы
src/script.js           логика конвертации, предпросмотра, темы и языка
src/icons/              иконки приложения
src/manifest.webmanifest манифест веб-приложения
```

## Технологии

HTML, CSS, JavaScript, FileReader API и Web Storage API.

## Автор

Denis Gutsuliak ([d9911.org](https://d9911.org/)), 2025–2026.

## Лицензия

Полные условия — в файле [LICENSE](LICENSE).

[![License: GPL-3.0](https://img.shields.io/badge/license-GPL--3.0-blue)](LICENSE)
