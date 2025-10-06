(function () {
  const nav = document.getElementById('nav');
  const hamburger = document.getElementById('hamburger');
  const yearEl = document.getElementById('year');

  if (yearEl) yearEl.textContent = new Date().getFullYear().toString();

  if (hamburger && nav) {
    hamburger.addEventListener('click', () => {
      const isOpen = nav.style.display === 'flex';
      nav.style.display = isOpen ? 'none' : 'flex';
      hamburger.setAttribute('aria-expanded', (!isOpen).toString());
    });

    // Close menu on nav link click (mobile)
    nav.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        if (window.innerWidth <= 680) {
          nav.style.display = 'none';
          hamburger.setAttribute('aria-expanded', 'false');
        }
      });
    });

    // Reset display on resize
    window.addEventListener('resize', () => {
      if (window.innerWidth > 680) nav.style.display = 'flex';
      else nav.style.display = 'none';
    });
  }

  // Simple client-side validation for quote form
  const form = document.getElementById('quote-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const data = new FormData(form);
    const required = ['name', 'email', 'phone', 'property'];
    const missing = required.filter((k) => !String(data.get(k) || '').trim());

    if (missing.length) {
      alert('Please fill all required fields.');
      return;
    }

    // Demo: echo in console; integrate with backend/email later
    const payload = Object.fromEntries(data.entries());
    console.log('Quote request submitted:', payload);
    alert('Thanks! We will contact you shortly.');
    form.reset();
  });
})();
