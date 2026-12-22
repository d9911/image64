import { translations } from './translations.js';

export { translations };

export function updateText(lang) {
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

  updateLanguageMenu(lang);
}

export function updateLanguageMenu(lang) {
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

export function setupLanguageMenu(languageSwitcher) {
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
