(() => {
  'use strict';
  const root = document.documentElement;
  const themeBtn = document.getElementById('themeBtn');
  const savedTheme = localStorage.getItem('portfolio-theme');
  const preferredTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';

  function applyTheme(theme) {
    root.setAttribute('data-bs-theme', theme);
    themeBtn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    themeBtn.innerHTML = theme === 'dark' ? '<span aria-hidden="true">☀</span>' : '<span aria-hidden="true">☾</span>';
    localStorage.setItem('portfolio-theme', theme);
  }
  applyTheme(savedTheme || preferredTheme);
  themeBtn.addEventListener('click', () => applyTheme(root.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark'));

  const hour = new Date().getHours();
  document.getElementById('greeting').textContent = hour < 12 ? 'Good morning,' : hour < 18 ? 'Good afternoon,' : 'Good evening,';
  document.getElementById('year').textContent = new Date().getFullYear();

  // Close the mobile navigation after choosing a section.
  document.querySelectorAll('#mainNav .nav-link').forEach(link => link.addEventListener('click', () => {
    const nav = document.getElementById('mainNav');
    if (nav.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(nav).hide();
  }));

  // Project category filters.
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectItems = document.querySelectorAll('.project-item');
  filterButtons.forEach(button => button.addEventListener('click', () => {
    filterButtons.forEach(item => { item.classList.remove('active'); item.setAttribute('aria-pressed', 'false'); });
    button.classList.add('active');
    button.setAttribute('aria-pressed', 'true');
    projectItems.forEach(item => { item.hidden = button.dataset.filter !== 'all' && item.dataset.type !== button.dataset.filter; });
  }));

  // Populate the Bootstrap project details modal from the selected card.
  document.getElementById('projectModal').addEventListener('show.bs.modal', event => {
    const trigger = event.relatedTarget;
    document.getElementById('projectModalLabel').textContent = trigger.dataset.title;
    document.getElementById('projectModalText').textContent = trigger.dataset.detail;
  });

  // Animate skill bars when the skills section enters the viewport.
  const skillsSection = document.getElementById('skills');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        document.querySelectorAll('.skill-fill').forEach(bar => { bar.style.width = `${bar.dataset.level}%`; });
        observer.disconnect();
      }
    }, { threshold: 0.2 });
    observer.observe(skillsSection);
  } else {
    document.querySelectorAll('.skill-fill').forEach(bar => { bar.style.width = `${bar.dataset.level}%`; });
  }

  // Validate the form, then open the visitor's email app (no server/backend is configured).
  const form = document.getElementById('contactForm');
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      form.querySelector(':invalid')?.focus();
      return;
    }
    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const message = form.elements.message.value.trim();
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`);
    document.getElementById('formStatus').textContent = 'Opening your email application. Please send the prepared email there.';
    window.location.href = `mailto:wudulakew00@gmail.com?subject=${subject}&body=${body}`;
  });
})();
