// phizixness replica — small, clean, no template machinery.
const header = document.querySelector('.site-header');
const toTop = document.querySelector('.to-top');
addEventListener('scroll', () => {
  header.classList.toggle('scrolled', scrollY > 40);
  toTop.classList.toggle('show', scrollY > 600);
}, { passive: true });
toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

const menu = document.querySelector('.mobile-menu');
const menuBtn = document.querySelector('.menu-btn');
menuBtn.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  menuBtn.textContent = open ? '×' : '☰';
  document.body.style.overflow = open ? 'hidden' : '';
});

const search = document.querySelector('.search-bar');
document.querySelector('.search-btn').addEventListener('click', () => {
  search.classList.add('open');
  search.querySelector('input').focus();
});
search.querySelector('.search-close').addEventListener('click', () => search.classList.remove('open'));
addEventListener('keydown', e => { if (e.key === 'Escape') search.classList.remove('open'); });

// hero slider
const slides = [...document.querySelectorAll('.slide')];
if (slides.length) {
  let i = 0, timer;
  const dots = [...document.querySelectorAll('.hero-dots button')];
  const show = n => { slides[i].classList.remove('active'); dots[i]?.classList.remove('active');
    i = (n + slides.length) % slides.length; slides[i].classList.add('active'); dots[i]?.classList.add('active'); };
  dots.forEach((d, n) => d.addEventListener('click', () => { show(n); auto(); }));
  const auto = () => { clearInterval(timer); timer = setInterval(() => show(i + 1), 6000); };
  document.querySelector('.hero-next').addEventListener('click', () => { show(i + 1); auto(); });
  document.querySelector('.hero-prev').addEventListener('click', () => { show(i - 1); auto(); });
  auto();
}
document.querySelector('.year').textContent = new Date().getFullYear();

// appreciation slider — 5 slides, dots + arrows, gentle auto-advance
const appSlides=[...document.querySelectorAll('.app-slide')];
if(appSlides.length){
  const dots=[...document.querySelectorAll('.app-dots button')];
  let ai=0,atimer;
  const box0=document.querySelector('.app-slider');
  const ashow=(n,dir='next')=>{const old=appSlides[ai];
    box0.dataset.dir=dir;
    old.classList.remove('active');old.classList.add('leaving');
    setTimeout(()=>old.classList.remove('leaving'),900);
    dots[ai].classList.remove('active');
    ai=(n+appSlides.length)%appSlides.length;
    appSlides[ai].classList.add('active');dots[ai].classList.add('active');};
  const aauto=()=>{clearInterval(atimer);atimer=setInterval(()=>ashow(ai+1),5500);};
  document.querySelector('.app-next').addEventListener('click',()=>{ashow(ai+1);aauto();});
  document.querySelector('.app-prev').addEventListener('click',()=>{ashow(ai-1,'prev');aauto();});
  dots.forEach((d,i)=>d.addEventListener('click',()=>{ashow(i,i<ai?'prev':'next');aauto();}));
  const box=document.querySelector('.app-slider');
  box.addEventListener('mouseenter',()=>clearInterval(atimer));
  box.addEventListener('mouseleave',aauto);
  aauto();
}

/* header search: Enter goes to the search page */
(function(){
  const bar = document.querySelector('.search-bar');
  if(!bar) return;
  const input = bar.querySelector('input');
  input.addEventListener('keydown', e => {
    if(e.key === 'Enter'){
      const q = input.value.trim();
      location.href = 'search.html' + (q ? '?q=' + encodeURIComponent(q) : '');
    }
  });
})();

// light / dark mode — head script sets data-theme before paint; toggle saves choice
const themeBtn = document.querySelector('.theme-btn');
if (themeBtn) {
  const syncThemeBtn = () => {
    const dark = document.documentElement.dataset.theme === 'dark';
    themeBtn.setAttribute('aria-pressed', dark ? 'true' : 'false');
    themeBtn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  };
  syncThemeBtn();
  themeBtn.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('phizixness-theme', next); } catch (e) {}
    syncThemeBtn();
  });
}
