document.getElementById('year').textContent = new Date().getFullYear();
const langBtn = document.getElementById('langBtn');
let currentLang = 'fr';
langBtn.addEventListener('click', () => {
  currentLang = currentLang === 'fr' ? 'ar' : 'fr';
  document.documentElement.lang = currentLang;
  document.body.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-fr][data-ar]').forEach(el => {
    el.textContent = el.dataset[currentLang];
  });
  langBtn.textContent = currentLang === 'fr' ? 'العربية' : 'Français';
});
