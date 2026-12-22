const COLORS = { dark: '#07080b', light: '#f1f2f6' };

/** Dark by default; the choice is saved. */
export function createTheme({ t, onChange, root = document }) {
  const button = root.querySelector('[data-theme-toggle]');
  let theme = localStorage.getItem('theme') === 'light' ? 'light' : 'dark';

  function render() {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content = COLORS[theme];
    button.setAttribute('aria-label', t(theme === 'dark' ? 'switchToLight' : 'switchToDark'));
  }

  button.addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme', theme);
    render();
    onChange();
  });

  return { render };
}
