/*
 * Shared behaviour for every page. No libraries.
 * Every page reads and works without this file: it only adds the mobile menu
 * and lets a few blocks rise into place as they come on screen.
 */
(() => {
  document.documentElement.classList.add('js');

  /* Mobile menu. */
  const menuButton = document.querySelector('.menu-button');
  const nav = document.getElementById('site-nav');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.textContent = open ? 'Close' : 'Menu';
    });
  }

  /* Blocks marked .reveal rise into place once. Use it only below the first screen. */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const seen = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('is-in'); seen.unobserve(entry.target); }
      });
    }, { threshold: 0.2 });
    reveals.forEach((el) => seen.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-in'));
  }
})();
