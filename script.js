// Aiforumkm — Smart Warehouse & Inventory Automation
// Interaksi ringan untuk landing page

document.addEventListener('DOMContentLoaded', () => {

  // Efek navbar: sedikit lebih gelap & tegas saat halaman discroll
  const header = document.querySelector('header');
  if (header) {
    const onScroll = () => {
      if (window.scrollY > 12) {
        header.style.boxShadow = '0 8px 24px rgba(0,0,0,0.35)';
      } else {
        header.style.boxShadow = 'none';
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Smooth scroll untuk semua tautan anchor internal (#fitur, #alur, #harga, dst)
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId.length > 1) {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  // Animasi muncul saat kartu (fitur / harga) masuk ke viewport
  const revealTargets = document.querySelectorAll('.feat-card, .price-card, .stat-card, .flow-step');
  if ('IntersectionObserver' in window) {
    revealTargets.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(16px)';
      el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealTargets.forEach(el => observer.observe(el));
  }

});
