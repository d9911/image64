import { createConverter } from '../features/converter/converter.js';
import { createDesignPrompt } from '../features/design-prompt/design-prompt.js';
import { createLanguage } from '../features/language/language.js';
import { createLight } from '../features/light/light.js';
import { createTheme } from '../features/theme/theme.js';
import { showCurrentYear } from '../shared/current-year.js';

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
const converter = createConverter({ t, getLanguage, onImage: light.recolor });

createDesignPrompt({ t });
showCurrentYear();
light.render();
