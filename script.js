document.addEventListener('DOMContentLoaded', function () {
  // Year in footer
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile nav toggle
  const navToggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('nav');
  navToggle && navToggle.addEventListener('click', function () {
    const expanded = this.getAttribute('aria-expanded') === 'true';
    this.setAttribute('aria-expanded', String(!expanded));
    if(nav) nav.classList.toggle('open');
  });

  // Demo form button
  const demoBtn = document.getElementById('form-demo');
  demoBtn && demoBtn.addEventListener('click', function () {
    alert('This is a demo submit. Replace the form action with Formspree for real submissions.');
  });
});