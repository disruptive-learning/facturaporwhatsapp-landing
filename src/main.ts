// Update footer year
const yearElement = document.getElementById('footer-year');

if (yearElement) {
  yearElement.textContent = String(new Date().getFullYear());
}
