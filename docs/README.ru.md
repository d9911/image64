# Image64

<img src="../src/img/favicon.svg" alt="Image64" width="96">

[English](../README.md) · [Русский](README.ru.md) · [Español](README.es.md)

![JavaScript vanilla](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black)
![UI HTML & CSS](https://img.shields.io/badge/UI-HTML%20%26%20CSS-E34F26?logo=html5&logoColor=white)
![Files FileReader API](https://img.shields.io/badge/Files-FileReader%20API-555555)
[![Check](https://github.com/d9911/image64/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/image64/actions/workflows/check.yml)

Превращает изображения в Base64 и обратно. Файлы остаются в вашем браузере.

**Сайт:** [image64.d9911.org](https://image64.d9911.org/)

![Иконка становится текстом Base64, а затем снова изображением](demo.gif)

## Возможности

- Читает выбранное изображение и выдаёт его Base64 Data URL.
- Показывает изображение из Data URL или из чистого Base64.
- Сообщает, если изображение не выбрано или код неверный.
- Есть светлая и тёмная темы и переводы на английский, испанский и русский.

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
wrangler.jsonc   настройки публикации в Cloudflare
index.html       разметка и метаданные
src/             код приложения
  app/           точка входа, которая соединяет функции, и общие стили
  features/
    converter/   преобразование: domain → ui
    language/    меню языков и переводы
    theme/       светлая и тёмная темы
  shared/        текущий год
  img/           иконки
```

В `domain` лежат правила без API браузера, они покрыты тестами. Функции не импортируют друг друга, их соединяет `src/app/main.js`. Страница загружает модули напрямую, без сборки.

## Технологии

HTML, CSS, JavaScript, FileReader API и Web Storage API.

## Автор

Denis Gutsuliak ([d9911.org](https://d9911.org/)), 2025–2026.

## Лицензия

Полные условия — в файле [LICENSE](../LICENSE).

[![License: GPL-3.0](https://img.shields.io/badge/license-GPL--3.0-blue)](../LICENSE)
