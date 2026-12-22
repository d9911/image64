import en from './locales/en.js';
import es from './locales/es.js';
import ru from './locales/ru.js';

const translations = { en, ru, es };

/** Interface language: the saved one or English. */
export function createLanguage({ onChange }) {
  const saved = localStorage.getItem('language');
  let language = Object.hasOwn(translations, saved) ? saved : 'en';
  const t = (key) => translations[language][key];

  function apply() {
    document.documentElement.lang = language;
    document.querySelectorAll('[data-i18n]').forEach((element) => {
      element.textContent = t(element.dataset.i18n);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
      element.placeholder = t(element.dataset.i18nPlaceholder);
    });
    document.querySelectorAll('[data-i18n-label]').forEach((element) => {
      element.setAttribute('aria-label', t(element.dataset.i18nLabel));
    });
    renderMenu(language);
  }

  setupMenu((selected) => {
    language = selected;
    localStorage.setItem('language', language);
    apply();
    onChange();
  });

  return { apply, t, getLanguage: () => language };
}

function renderMenu(language) {
  document.querySelectorAll('.language-menu__option').forEach((option) => {
    const isSelected = option.dataset.language === language;
    option.setAttribute('aria-checked', String(isSelected));
    if (isSelected) document.querySelector('.language-menu__label').textContent = option.querySelector('.language-menu__name').textContent;
  });
}

function setupMenu(onSelect) {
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
    if (menuButton.getAttribute('aria-expanded') === 'true') closeMenu();
    else openMenu();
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
      onSelect(option.dataset.language);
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
