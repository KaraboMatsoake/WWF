
/* main.js - animations, simple form validation, lazy-loading helpers */

/* Simple fade-in on scroll using IntersectionObserver */
document.addEventListener('DOMContentLoaded', function () {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));

  // Simple mobile menu toggle
  const menuBtn = document.getElementById('menu-btn');
  const nav = document.querySelector('nav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => {
      nav.classList.toggle('open');
    });
  }

  // Form validation for contact form (id="contact-form")
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      const name = form.querySelector('input[name="name"]');
      const email = form.querySelector('input[name="email"]');
      const message = form.querySelector('textarea[name="message"]');
      let valid = true;
      if (!name.value.trim()) { valid = false; name.classList.add('error'); }
      if (!/^[\w.+-]+@[\w-]+\.[\w.-]+$/.test(email.value)) { valid = false; email.classList.add('error'); }
      if (message.value.trim().length < 10) { valid = false; message.classList.add('error'); }
      if (!valid) {
        e.preventDefault();
        const err = document.getElementById('form-error');
        if (err) { err.textContent = 'Please correct the highlighted fields.'; }
      }
    });
  }

  // Small helper to set rel="noopener" on external links
  document.querySelectorAll('a[target="_blank"]').forEach(a => a.setAttribute('rel', 'noopener noreferrer'));
});
