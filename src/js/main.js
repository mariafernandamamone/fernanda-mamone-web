document.addEventListener('DOMContentLoaded', () => {
  // 1. Configurar enlaces dinámicos de WhatsApp desde .env
  const phone = import.meta.env.VITE_WHATSAPP_PHONE;
  const whatsappButtons = document.querySelectorAll('[data-whatsapp]');

  if (phone) {
    whatsappButtons.forEach((btn) => {
      const message = btn.getAttribute('data-whatsapp');
      const encodedMessage = encodeURIComponent(message);
      btn.href = `https://wa.me/${phone}?text=${encodedMessage}`;
      btn.target = '_blank';
      btn.rel = 'noopener noreferrer';
    });
  }

  // 2. Menú móvil accesible
  const toggleBtn = document.querySelector('.header__toggle');
  const nav = document.querySelector('.header__nav');
  const navLinks = document.querySelectorAll('.header__menu a');

  if (toggleBtn && nav) {
    toggleBtn.addEventListener('click', () => {
      const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
      toggleBtn.setAttribute('aria-expanded', !isExpanded);
      nav.classList.toggle('is-open');
    });

    // Cerrar menú al hacer clic en un enlace
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        toggleBtn.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
      });
    });
  }
});