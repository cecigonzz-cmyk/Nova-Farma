/* ── Theme toggle ── */
    const root   = document.documentElement;
    const toggle = document.getElementById('themeToggle');
    const sun    = document.getElementById('icon-sun');
    const moon   = document.getElementById('icon-moon');

    const savedTheme = localStorage.getItem('nf-theme') || 'light';
    applyTheme(savedTheme);

    toggle.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      localStorage.setItem('nf-theme', next);
      showToast(next === 'dark' ? 'Modo oscuro activado' : 'Modo claro activado');
    });

    function applyTheme(t) {
      root.setAttribute('data-theme', t);
      if (t === 'dark') { sun.style.display='none'; moon.style.display='block'; }
      else              { sun.style.display='block'; moon.style.display='none'; }
    }

    /* ── Header scroll ── */
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 20);
      document.getElementById('back-to-top').classList.toggle('visible', window.scrollY > 300);
    }, { passive: true });

    /* ── Back to top ── */
    function scrollToTop() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    /* ── Hamburger ── */
    const burger    = document.getElementById('hamburger');
    const mobileNav = document.getElementById('mobileNav');
    burger.addEventListener('click', () => {
      const open = burger.classList.toggle('open');
      mobileNav.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', String(open));
    });
    mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      burger.classList.remove('open');
      mobileNav.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    }));

    /* ── Modals ── */
    function openModal(id) {
      document.getElementById(id).classList.add('open');
      document.body.style.overflow = 'hidden';
    }
    function closeModal(id) {
      document.getElementById(id).classList.remove('open');
      document.body.style.overflow = '';
    }
    function closeModalOutside(e, el) {
      if (e.target === el) { el.classList.remove('open'); document.body.style.overflow = ''; }
    }
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-overlay.open').forEach(m => {
          m.classList.remove('open'); document.body.style.overflow = '';
        });
      }
    });
    // Keyboard activation for service cards
    document.querySelectorAll('.service-card[role="button"]').forEach(card => {
      card.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); card.click(); }
      });
    });

    /* ── Toast ── */
    let toastTimer;
    function showToast(msg) {
      const t = document.getElementById('toast');
      document.getElementById('toast-msg').textContent = msg;
      t.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => t.classList.remove('show'), 3000);
    }

    /* ── Reveal on scroll ── */
    const reveals = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    reveals.forEach(el => io.observe(el));

    /* ── Smooth scroll for anchor links ── */
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', e => {
        const href = a.getAttribute('href');
        if (!href || href === '#') return;
        const target = document.querySelector(href);
        if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
      });
    });
/*==================================================
LIGHTBOX
==================================================*/

const galleryImages = document.querySelectorAll(".team-photo");

const lightbox = document.getElementById("lightbox");

const lightboxImage = document.getElementById("lightbox-image");

const closeLightbox = document.querySelector(".lightbox-close");

const nextButton = document.querySelector(".lightbox-next");

const prevButton = document.querySelector(".lightbox-prev");

let currentImage = 0;

galleryImages.forEach((img, index) => {

    img.addEventListener("click", () => {

        currentImage = index;

        showImage();

    });

});

function showImage(){

    lightboxImage.src = galleryImages[currentImage].src;

    lightbox.classList.add("show");

    document.body.style.overflow = "hidden";

}

function closeViewer(){

    lightbox.classList.remove("show");

    document.body.style.overflow = "";

}

function nextImage(){

    currentImage++;

    if(currentImage >= galleryImages.length){

        currentImage = 0;

    }

    showImage();

}

function prevImage(){

    currentImage--;

    if(currentImage < 0){

        currentImage = galleryImages.length - 1;

    }

    showImage();

}
if (
    lightbox &&
    lightboxImage &&
    closeLightbox &&
    nextButton &&
    prevButton
) {

    closeLightbox.addEventListener("click", closeViewer);

    nextButton.addEventListener("click", nextImage);

    prevButton.addEventListener("click", prevImage);

    lightbox.addEventListener("click",(e)=>{

        if(e.target===lightbox){

            closeViewer();

        }

    });

    document.addEventListener("keydown",(e)=>{

        if(!lightbox.classList.contains("show")) return;

        if(e.key==="Escape") closeViewer();

        if(e.key==="ArrowRight") nextImage();

        if(e.key==="ArrowLeft") prevImage();

    });

}