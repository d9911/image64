import { setupConverter } from '../features/converter/index.js';
import { setupLanguageMenu, translations, updateText } from '../features/language/index.js';
import { setupTheme, updateThemeControl } from '../features/theme/index.js';
import { showCurrentYear } from '../shared/current-year.js';

// Features do not import each other; this file is the only place where they meet.
const languageSwitcher = document.getElementById('language-switcher');
const getText = () => translations[languageSwitcher.value];

function showLanguage(lang) {
  updateText(lang);
  updateThemeControl(document.body.classList.contains('dark'), translations[lang]);
}

setupTheme(getText);

const storedLanguage = localStorage.getItem('language');
const savedLanguage = translations[storedLanguage] ? storedLanguage : 'en';
languageSwitcher.value = savedLanguage;
document.documentElement.lang = savedLanguage;
showLanguage(savedLanguage);
languageSwitcher.addEventListener('change', (e) => {
  const lang = e.target.value;
  document.documentElement.lang = lang;
  localStorage.setItem('language', lang);
  showLanguage(lang);
});
setupLanguageMenu(languageSwitcher);

setupConverter(getText);
showCurrentYear();
