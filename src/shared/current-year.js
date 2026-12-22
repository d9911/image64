/** The footer always ends with the current year; the year in the HTML is a fallback. */
export function showCurrentYear(root = document) {
  root.querySelectorAll('[data-current-year]').forEach((element) => {
    element.dateTime = element.textContent = String(new Date().getFullYear());
  });
}
