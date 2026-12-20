/*
 * Blog post behaviour. No libraries.
 * The contents links are plain links and work without this file. It only keeps
 * the list open on a wide screen, closes it after a tap on a phone, and marks
 * the section you are reading.
 */
(() => {
  const toc = document.querySelector('[data-toc]');
  if (!toc) return;

  const links = [...toc.querySelectorAll('a[href^="#"]')];
  const wide = window.matchMedia('(min-width: 900px)');

  /* 1. Wide screens: the list is always open beside the article. Phones: closed until tapped. */
  const sync = () => { toc.open = wide.matches; };
  sync();
  wide.addEventListener('change', sync);
  toc.querySelector('summary').addEventListener('click', (event) => { if (wide.matches) event.preventDefault(); });
  toc.addEventListener('click', (event) => { if (!wide.matches && event.target.closest('a')) toc.open = false; });

  /* 2. Mark the link for the section that is on screen. */
  if (!('IntersectionObserver' in window)) return;
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const link = links.find((a) => a.hash === '#' + entry.target.querySelector('h2').id);
      if (!link) return;
      if (entry.isIntersecting) {
        links.forEach((a) => a.removeAttribute('aria-current'));
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }, { rootMargin: '-30% 0px -69% 0px' });
  document.querySelectorAll('.prose > section').forEach((section) => spy.observe(section));
})();
