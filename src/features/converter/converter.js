import { describe, FORMATS, toBytes, toDataUrl } from './image-code.js';

const TYPING_PAUSE_MS = 350;
const RESULT_VISIBLE_MS = 2000;
const FILE_READY_MS = 60000; // the browser has surely read the file by then

/** One picture, two sides: the file on the left, its code on the right. Either side updates the other. */
export function createConverter({ t, getLanguage, onImage, onChange, root = document }) {
  const find = (name) => root.querySelector(`[data-converter="${name}"]`);
  const drop = find('drop');
  const file = find('file');
  const picture = find('picture');
  const code = find('code');
  const status = find('status');
  const facts = find('facts');
  const copy = find('copy');
  const save = find('save');
  const clear = find('clear');

  let dataUrl = '';
  let shown = null;
  let request = 0; // a late answer for an older picture is ignored
  let messageKey = '';
  let typingTimer;
  let copyTimer;

  const format = () => FORMATS[root.querySelector('[name="format"]:checked').value];

  function render() {
    const hasImage = Boolean(shown);
    drop.classList.toggle('has-image', hasImage);
    status.textContent = messageKey ? t(messageKey) : '';
    copy.disabled = !hasImage;
    clear.disabled = !hasImage && !code.value && !messageKey;
    save.toggleAttribute('hidden', !hasImage);
    facts.hidden = !hasImage;
    onChange();
    if (!hasImage) return;
    const { type, bytes } = describe(dataUrl);
    const number = new Intl.NumberFormat(getLanguage(), { maximumFractionDigits: 1 });
    const values = [
      type,
      `${number.format(shown.naturalWidth)} × ${number.format(shown.naturalHeight)}`,
      bytes < 1024 ? `${number.format(bytes)} ${t('bytes')}` : `${number.format(bytes / 1024)} ${t('kilobytes')}`,
      number.format(code.value.length),
    ];
    facts.querySelectorAll('dd').forEach((element, i) => {
      element.textContent = values[i];
    });
  }

  function fail(key) {
    messageKey = key;
    shown = null;
    dataUrl = '';
    picture.replaceChildren();
    render();
  }

  function show(url, writesCode) {
    const current = ++request;
    const image = new Image();
    image.alt = t('pictureAlt');
    image.onload = () => {
      if (current !== request) return;
      messageKey = '';
      dataUrl = url;
      shown = image;
      picture.replaceChildren(image);
      if (writesCode) code.value = format()(url);
      render();
      onImage(image);
    };
    image.onerror = () => {
      if (current !== request) return;
      if (writesCode) code.value = '';
      fail(writesCode ? 'errorFile' : 'errorCode');
    };
    image.src = url;
  }

  function read(chosen) {
    if (!chosen) return;
    const current = ++request;
    if (!chosen.type.startsWith('image/')) {
      code.value = '';
      fail('errorFile');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => current === request && show(reader.result, true);
    reader.onerror = () => current === request && fail('errorFile');
    reader.readAsDataURL(chosen);
  }

  function reset() {
    request += 1;
    clearTimeout(typingTimer);
    code.value = '';
    file.value = '';
    fail('');
  }

  file.addEventListener('change', () => read(file.files[0]));

  code.addEventListener('input', () => {
    clearTimeout(typingTimer);
    typingTimer = setTimeout(() => (code.value.trim() ? show(toDataUrl(code.value), false) : reset()), TYPING_PAUSE_MS);
  });

  root.querySelectorAll('[name="format"]').forEach((option) =>
    option.addEventListener('change', () => {
      if (!shown) return;
      code.value = format()(dataUrl);
      render();
    }),
  );

  copy.addEventListener('click', async () => {
    let key = 'copied';
    try {
      await navigator.clipboard.writeText(code.value);
    } catch {
      code.focus();
      code.select();
      key = 'copyFailed';
    }
    copy.textContent = t(key);
    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => {
      copy.textContent = t('copy');
    }, RESULT_VISIBLE_MS);
  });

  // A real file instead of a link to the code: browsers limit or cut long and unescaped Data URLs.
  save.addEventListener('click', () => {
    const { type, extension } = describe(dataUrl);
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([toBytes(dataUrl)], { type }));
    link.download = `image.${extension}`;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), FILE_READY_MS);
  });

  clear.addEventListener('click', () => {
    reset();
    file.focus();
  });

  // The whole window accepts a file, so a drop beside the frame does not open it in the tab.
  let depth = 0;
  const hasFile = (event) => event.dataTransfer?.types.includes('Files');
  addEventListener('dragenter', (event) => {
    if (hasFile(event)) drop.classList.toggle('is-over', ++depth > 0);
  });
  addEventListener('dragleave', (event) => {
    if (hasFile(event)) drop.classList.toggle('is-over', --depth > 0);
  });
  addEventListener('dragover', (event) => hasFile(event) && event.preventDefault());
  addEventListener('drop', (event) => {
    if (!hasFile(event)) return;
    event.preventDefault();
    depth = 0;
    drop.classList.remove('is-over');
    read(event.dataTransfer.files[0]);
  });
  addEventListener('paste', (event) => {
    const pasted = [...(event.clipboardData?.files ?? [])].find(({ type }) => type.startsWith('image/'));
    if (!pasted) return;
    event.preventDefault();
    read(pasted);
  });

  render();
  return { render };
}
