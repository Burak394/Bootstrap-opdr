// Klein stukje eigen JavaScript als toevoeging op Bootstrap.
// Bootstrap zelf wordt geladen via de CDN-link in index.html.

const yearElement = document.querySelector("#year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}
