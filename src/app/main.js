import { createConverter } from '../features/converter/converter.js';
import { createDesignPrompt } from '../features/design-prompt/design-prompt.js';
import { createLanguage } from '../features/language/language.js';
import { createLight } from '../features/light/light.js';
import { createTheme } from '../features/theme/theme.js';
import { showCurrentYear } from '../shared/current-year.js';
import { createScrollbar } from '../shared/scrollbar.js';

// Features do not import each other; this file is the only place where they meet.
const light = createLight(document.querySelector('.light'));
const language = createLanguage({
  onChange: () => {
    theme.render();
    converter.render();
  },
});
const { t, getLanguage } = language;
const theme = createTheme({ t, onChange: light.render });
language.apply();
theme.render();

const code = document.querySelector('[data-converter="code"]');
const codeScrollbar = createScrollbar({ scroller: code, host: code.parentElement });
// Phones keep their own page scrollbar: it is thin and hides itself.
if (matchMedia('(pointer: fine)').matches) createScrollbar({ scroller: document.documentElement, host: document.body, isPage: true });

/** The rays of the scrollbars have the same colours as the light. */
function recolor(image) {
  light.recolor(image).forEach((color, i) => {
    document.documentElement.style.setProperty(`--ray-${i + 1}`, `rgb(${color.map((value) => Math.round(value * 255)).join(' ')})`);
  });
}

const converter = createConverter({ t, getLanguage, onImage: recolor, onChange: codeScrollbar.update });

createDesignPrompt({ t });
showCurrentYear();
light.render();
