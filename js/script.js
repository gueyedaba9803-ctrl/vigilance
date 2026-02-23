// ============================================
//   VIGILANCE AUTO — Global Script
// ============================================

// Navbar scroll effect
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  if (nav) nav.classList.toggle('scrolled', window.scrollY > 50);
});

// Scroll reveal
const obs = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 80);
      obs.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => obs.observe(el));

// Photo modal (galerie voitures)
function openModal(item) {
  const img = item.querySelector('img');
  document.getElementById('modalImg').src = img.src;
  document.getElementById('photoModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal(e) {
  if (!e || e.target !== document.getElementById('modalImg')) {
    document.getElementById('photoModal').classList.remove('open');
    document.body.style.overflow = '';
  }
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// Formulaire contact → WhatsApp
function sendWA(e) {
  const nom   = document.getElementById('c-nom')?.value || '';
  const tel   = document.getElementById('c-tel')?.value || '';
  const msg   = document.getElementById('c-msg')?.value || '';
  if (nom || msg) {
    e.preventDefault();
    const text = `*VIGILANCE AUTO — Message du site*%0A%0A*Nom:* ${nom}%0A*Tél:* ${tel}%0A%0A*Message:* ${encodeURIComponent(msg)}`;
    window.open(`https://wa.me/221770227283?text=${text}`, '_blank');
  }
}