export function updateThemeControl(isDark, text) {
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = themeToggle.querySelector('.theme-icon');
  const themeLabel = themeToggle.querySelector('.theme-label');
  const targetTheme = isDark ? 'lightTheme' : 'darkTheme';

  themeIcon.textContent = isDark ? '☀️' : '🌙';
  themeLabel.textContent = text[targetTheme];
  themeToggle.setAttribute('aria-label', text[isDark ? 'switchToLight' : 'switchToDark']);
  document.getElementById('language-menu-button').querySelector('.language-menu__sr')?.replaceChildren(`${text.languageAria}: `);
}

/** Applies the saved theme and connects the button. `getText` returns the texts of the current language. */
export function setupTheme(getText) {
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
    updateThemeControl(isDark, getText());
  });
}
