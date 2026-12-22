// src/script.js

const translations = {
  en: {
    title: 'Base64 Image Converter',
    subtitle: 'Private image conversion in your browser',
    languageLabel: 'Language',
    languageAria: 'Select language',
    lightTheme: 'Light',
    darkTheme: 'Dark',
    switchToLight: 'Switch to light theme',
    switchToDark: 'Switch to dark theme',
    uploadLabel: '1. Upload an image',
    toBase64Btn: 'Image → Base64',
    base64OutputPlaceholder: 'Base64 code will appear here...',
    decodeLabel: '2. Paste Base64 to decode',
    base64InputPlaceholder: 'Paste base64 code...',
    toImgBtn: 'Base64 → Image',
    note: 'Your data never leaves your browser. Everything works locally and securely.',
    errorNoImage: 'Please select an image.',
    errorNoBase64: 'Enter base64 code.',
    errorInvalidBase64: 'Invalid base64 code or unsupported format.',
    uploadImageLabel: 'Upload image'
  },
  ru: {
    title: 'Конвертер изображений Base64',
    subtitle: 'Приватная обработка изображений в браузере',
    languageLabel: 'Язык',
    languageAria: 'Выбрать язык',
    lightTheme: 'Светлая',
    darkTheme: 'Тёмная',
    switchToLight: 'Переключить на светлую тему',
    switchToDark: 'Переключить на тёмную тему',
    uploadLabel: '1. Загрузите изображение',
    toBase64Btn: 'В изображение → Base64',
    base64OutputPlaceholder: 'Base64 код появится здесь...',
    decodeLabel: '2. Вставьте Base64 для декодирования',
    base64InputPlaceholder: 'Вставьте base64 код...',
    toImgBtn: 'Base64 → В изображение',
    note: 'Данные не покидают ваш браузер. Всё работает локально и безопасно.',
    errorNoImage: 'Пожалуйста, выберите изображение.',
    errorNoBase64: 'Введите base64 код.',
    errorInvalidBase64: 'Некорректный base64 код или неподдерживаемый формат.',
    uploadImageLabel: 'Загрузить изображение'
  },
  es: {
    title: 'Convertidor de Imágenes Base64',
    subtitle: 'Conversión privada de imágenes en tu navegador',
    languageLabel: 'Idioma',
    languageAria: 'Seleccionar idioma',
    lightTheme: 'Claro',
    darkTheme: 'Oscuro',
    switchToLight: 'Cambiar al tema claro',
    switchToDark: 'Cambiar al tema oscuro',
    uploadLabel: '1. Sube una imagen',
    toBase64Btn: 'Imagen → Base64',
    base64OutputPlaceholder: 'El código Base64 aparecerá aquí...',
    decodeLabel: '2. Pega Base64 para decodificar',
    base64InputPlaceholder: 'Pega el código base64...',
    toImgBtn: 'Base64 → Imagen',
    note: 'Tus datos nunca salen de tu navegador. Todo funciona localmente y de forma segura.',
    errorNoImage: 'Por favor, selecciona una imagen.',
    errorNoBase64: 'Introduce el código base64.',
    errorInvalidBase64: 'Código base64 inválido o formato no soportado.',
    uploadImageLabel: 'Subir imagen'
  }
};

function updateText(lang) {
  document.querySelectorAll('[data-i18n]').forEach((elem) => {
    const key = elem.getAttribute('data-i18n');
    if (key === 'uploadImageLabel') {
      // Обновляем только .upload-label-text внутри label
      const labelText = elem.querySelector('.upload-label-text');
      if (labelText && translations[lang][key]) {
        labelText.textContent = translations[lang][key];
      }
    } else if (translations[lang][key]) {
      elem.textContent = translations[lang][key];
    }
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((elem) => {
    const key = elem.getAttribute('data-i18n-placeholder');
    if (translations[lang][key]) {
      elem.placeholder = translations[lang][key];
    }
  });

  updateThemeControl(document.body.classList.contains('dark'), lang);
  updateLanguageMenu(lang);
}

function updateLanguageMenu(lang) {
  const menuButton = document.getElementById('language-menu-button');
  const selectedOption = document.querySelector(`.language-menu__option[data-language="${lang}"]`);
  if (!menuButton || !selectedOption) return;

  const name = selectedOption.querySelector('span:nth-child(2)')?.textContent?.trim() ?? lang;
  menuButton.querySelector('.language-menu__flag').textContent = selectedOption.dataset.flag ?? '';
  menuButton.querySelector('.language-menu__label').textContent = name;
  menuButton.querySelector('.language-menu__sr')?.replaceChildren(`${translations[lang].languageAria}: `);
  document.querySelectorAll('.language-menu__option').forEach(option => {
    option.setAttribute('aria-checked', String(option === selectedOption));
  });
}

function setupLanguageMenu(languageSwitcher) {
  const controls = document.querySelector('.language-menu');
  const menuButton = document.getElementById('language-menu-button');
  const menuPanel = document.getElementById('language-menu-list');
  const menuOptions = [...document.querySelectorAll('.language-menu__option')];
  if (!controls || !menuButton || !menuPanel || menuOptions.length === 0) return;

  const closeMenu = (restoreFocus = false) => {
    menuButton.setAttribute('aria-expanded', 'false');
    menuPanel.hidden = true;
    if (restoreFocus) menuButton.focus();
  };
  const openMenu = () => {
    menuButton.setAttribute('aria-expanded', 'true');
    menuPanel.hidden = false;
    (menuOptions.find(option => option.getAttribute('aria-checked') === 'true') ?? menuOptions[0]).focus();
  };

  menuButton.addEventListener('click', () => {
    menuButton.getAttribute('aria-expanded') === 'true' ? closeMenu() : openMenu();
  });
  menuButton.addEventListener('keydown', event => {
    if (['Enter', ' ', 'ArrowDown', 'ArrowUp'].includes(event.key)) {
      event.preventDefault();
      openMenu();
      if (event.key === 'ArrowUp') menuOptions.at(-1)?.focus();
    }
  });
  menuOptions.forEach(option => {
    option.addEventListener('click', () => {
      languageSwitcher.value = option.dataset.language;
      languageSwitcher.dispatchEvent(new Event('change', { bubbles: true }));
      closeMenu(true);
    });
  });
  menuPanel.addEventListener('keydown', event => {
    const currentIndex = menuOptions.indexOf(document.activeElement);
    if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
      event.preventDefault();
      let nextIndex = currentIndex;
      if (event.key === 'ArrowDown') nextIndex = (currentIndex + 1) % menuOptions.length;
      if (event.key === 'ArrowUp') nextIndex = (currentIndex - 1 + menuOptions.length) % menuOptions.length;
      if (event.key === 'Home') nextIndex = 0;
      if (event.key === 'End') nextIndex = menuOptions.length - 1;
      menuOptions[nextIndex].focus();
    }
    if (event.key === 'Escape') {
      event.preventDefault();
      closeMenu(true);
    }
    if (event.key === 'Tab') closeMenu();
  });
  document.addEventListener('pointerdown', event => {
    if (!controls.contains(event.target)) closeMenu();
  });
}

function updateThemeControl(isDark, lang) {
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = themeToggle.querySelector('.theme-icon');
  const themeLabel = themeToggle.querySelector('.theme-label');
  const targetTheme = isDark ? 'lightTheme' : 'darkTheme';

  themeIcon.textContent = isDark ? '☀️' : '🌙';
  themeLabel.textContent = translations[lang][targetTheme];
  themeToggle.setAttribute('aria-label', translations[lang][isDark ? 'switchToLight' : 'switchToDark']);
  document.getElementById('language-menu-button').querySelector('.language-menu__sr')?.replaceChildren(`${translations[lang].languageAria}: `);
}

document.addEventListener('DOMContentLoaded', () => {
  // Theme
  const themeToggle = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('theme');
  const isDarkTheme = savedTheme !== 'light';
  document.body.classList.toggle('dark', isDarkTheme);
  document.documentElement.dataset.theme = isDarkTheme ? 'dark' : 'light';
  document.querySelector('meta[name="theme-color"]').content = isDarkTheme ? '#080d15' : '#eef5ff';

  themeToggle.addEventListener('click', () => {
		document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
    document.querySelector('meta[name="theme-color"]').content = isDark ? '#080d15' : '#eef5ff';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    updateThemeControl(isDark, document.getElementById('language-switcher').value);
  });

  // Language
  const languageSwitcher = document.getElementById('language-switcher');
  const storedLanguage = localStorage.getItem('language');
  const savedLanguage = translations[storedLanguage] ? storedLanguage : 'en';
  languageSwitcher.value = savedLanguage;
  document.documentElement.lang = savedLanguage;
  updateText(savedLanguage);
  languageSwitcher.addEventListener('change', (e) => {
    const lang = e.target.value;
    document.documentElement.lang = lang;
    localStorage.setItem('language', lang);
    updateText(lang);
  });
  setupLanguageMenu(languageSwitcher);

  // Base64 logic
  const imgInput = document.getElementById('imgInput');
  const toBase64Btn = document.getElementById('toBase64Btn');
  const base64Output = document.getElementById('base64Output');
  const base64Input = document.getElementById('base64Input');
  const toImgBtn = document.getElementById('toImgBtn');
  const imgPreview = document.getElementById('imgPreview');

  function getLang() {
    return document.getElementById('language-switcher').value;
  }

  toBase64Btn.onclick = () => {
    const file = imgInput.files[0];
    if (!file) {
      base64Output.value = translations[getLang()].errorNoImage;
      return;
    }
    const reader = new FileReader();
    reader.onload = function(e) {
      base64Output.value = e.target.result;
    };
    reader.readAsDataURL(file);
  };

  toImgBtn.onclick = () => {
    const b64 = base64Input.value.trim();
    imgPreview.innerHTML = '';
    if (!b64) {
      imgPreview.innerHTML = `<span class="error">${translations[getLang()].errorNoBase64}</span>`;
      return;
    }
    let src = b64;
    if (!/^data:image\//.test(b64)) {
      src = 'data:image/png;base64,' + b64;
    }
    const img = document.createElement('img');
    img.src = src;
    img.alt = 'Decoded Image';
    img.onload = () => {
      imgPreview.appendChild(img);
    };
    img.onerror = () => {
      imgPreview.innerHTML = `<span class="error">${translations[getLang()].errorInvalidBase64}</span>`;
    };
  };
});

// Keeps the last year of the project in the footer up to date.
document.querySelectorAll('[data-current-year]').forEach(element => {
  element.dateTime = element.textContent = String(new Date().getFullYear());
});
