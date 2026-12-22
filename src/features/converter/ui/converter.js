import { toImageSource } from '../domain/image-source.js';

/** Image → Base64 and back. `getText` returns the texts of the current language. */
export function setupConverter(getText) {
  const imgInput = document.getElementById('imgInput');
  const toBase64Btn = document.getElementById('toBase64Btn');
  const base64Output = document.getElementById('base64Output');
  const base64Input = document.getElementById('base64Input');
  const toImgBtn = document.getElementById('toImgBtn');
  const imgPreview = document.getElementById('imgPreview');

  toBase64Btn.onclick = () => {
    const file = imgInput.files[0];
    if (!file) {
      base64Output.value = getText().errorNoImage;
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
      imgPreview.innerHTML = `<span class="error">${getText().errorNoBase64}</span>`;
      return;
    }
    const img = document.createElement('img');
    img.src = toImageSource(b64);
    img.alt = 'Decoded Image';
    img.onload = () => {
      imgPreview.appendChild(img);
    };
    img.onerror = () => {
      imgPreview.innerHTML = `<span class="error">${getText().errorInvalidBase64}</span>`;
    };
  };
}
