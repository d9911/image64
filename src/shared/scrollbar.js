const SMALLEST_THUMB = 44; // px, still easy to catch
const ACTIVE_MS = 700;

/**
 * A scrollbar drawn as a ray of light. The native one is hidden only while this one works;
 * wheel, touch and keyboard scrolling stay native, so the ray is hidden from assistive technology.
 */
export function createScrollbar({ scroller, host, isPage = false }) {
  const rail = document.createElement('div');
  rail.className = isPage ? 'ray ray--page' : 'ray';
  rail.setAttribute('aria-hidden', 'true');
  const thumb = document.createElement('span');
  thumb.className = 'ray__thumb';
  rail.append(thumb);
  host.append(rail);
  scroller.classList.add('has-ray');

  let grabbedAt = 0; // place of the pointer inside the thumb
  let activeTimer;

  function measure() {
    const range = scroller.scrollHeight - scroller.clientHeight;
    const length = rail.clientHeight;
    const size = Math.max(SMALLEST_THUMB, (length * scroller.clientHeight) / scroller.scrollHeight);
    return { range, size, way: length - size };
  }

  function update() {
    rail.hidden = scroller.scrollHeight - scroller.clientHeight < 2;
    if (rail.hidden) return;
    const { range, size, way } = measure();
    const place = Math.min(1, Math.max(0, scroller.scrollTop / range)) * way;
    rail.style.setProperty('--ray-size', `${size}px`);
    rail.style.setProperty('--ray-place', `${place}px`);
  }

  function showActive() {
    rail.classList.add('is-active');
    clearTimeout(activeTimer);
    activeTimer = setTimeout(() => rail.classList.remove('is-active'), ACTIVE_MS);
  }

  function follow({ clientY }) {
    const { range, way } = measure();
    const place = clientY - rail.getBoundingClientRect().top - grabbedAt;
    scroller.scrollTop = (place / way) * range;
  }

  rail.addEventListener('pointerdown', (event) => {
    if (event.button !== 0) return;
    event.preventDefault(); // the text field keeps its focus and selection
    const box = thumb.getBoundingClientRect();
    const isOnThumb = event.clientY >= box.top && event.clientY <= box.bottom;
    grabbedAt = isOnThumb ? event.clientY - box.top : box.height / 2;
    rail.setPointerCapture(event.pointerId);
    rail.classList.add('is-grabbed');
    follow(event);
  });
  rail.addEventListener('pointermove', (event) => rail.hasPointerCapture(event.pointerId) && follow(event));
  rail.addEventListener('lostpointercapture', () => rail.classList.remove('is-grabbed'));

  (isPage ? window : scroller).addEventListener('scroll', () => {
    update();
    showActive();
  }, { passive: true });
  if (!isPage) scroller.addEventListener('input', update);
  const observer = new ResizeObserver(update);
  observer.observe(isPage ? document.body : scroller);
  if (isPage) addEventListener('resize', update);
  update();

  return { update };
}
