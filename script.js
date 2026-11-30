const menuToggle=document.getElementById('menuToggle');
const mainNav=document.getElementById('mainNav');
menuToggle?.addEventListener('click',()=>mainNav.classList.toggle('open'));
mainNav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>mainNav.classList.remove('open')));
let currentLang='fr';
document.getElementById('langToggle')?.addEventListener('click',()=>{
  currentLang=currentLang==='fr'?'ar':'fr';
  document.documentElement.lang=currentLang;
  document.body.classList.toggle('ar',currentLang==='ar');
  document.querySelectorAll('[data-fr][data-ar]').forEach(el=>{el.textContent=el.dataset[currentLang];});
  document.getElementById('langToggle').textContent=currentLang==='fr'?'العربية':'Français';
});
