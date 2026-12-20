/*
 * Product page behaviour. No libraries.
 * Everything on the page reads and works without this file: it only adds
 * the colour change, the running total and the buy bar.
 */
(() => {
  const root = document.documentElement;

  const form = document.querySelector('[data-product-form]');
  if (!form) return;

  const colours = [...form.querySelectorAll('input[name="colour"]')];
  const sizes = [...form.querySelectorAll('input[name="size"]')];
  const qty = form.querySelector('input[name="quantity"]');
  const status = form.querySelector('[data-status]');
  const pounds = (n) => '£' + n;

  /* Open on the colour and size named in the address, e.g. ?variant=moss-double */
  const wanted = new URLSearchParams(location.search).get('variant');
  if (wanted) {
    const [colour, size] = wanted.split('-');
    colours.forEach((i) => { if (i.value === colour) i.checked = true; });
    sizes.forEach((i) => { if (i.value === size) i.checked = true; });
  }

  function update(announce) {
    const colour = colours.find((i) => i.checked);
    const size = sizes.find((i) => i.checked);
    const price = Number(size.dataset.priceValue);
    const count = Math.min(10, Math.max(1, Number(qty.value) || 1));
    qty.value = count;

    /* 1. The page takes the colour of the chosen throw. */
    root.dataset.tone = colour.value;

    /* 2. Words and prices. */
    document.querySelectorAll('[data-colour-name]').forEach((el) => { el.textContent = colour.dataset.label; });
    document.querySelectorAll('[data-price]').forEach((el) => { el.textContent = pounds(price); });
    document.querySelectorAll('[data-total]').forEach((el) => { el.textContent = pounds(price * count); });
    document.querySelectorAll('[data-sticky-variant]').forEach((el) => { el.textContent = colour.dataset.label + ', ' + size.dataset.label; });

    /* 3. The main photo swaps to the chosen colour. */
    const swap = (text) => text.replace(/throw-(gorse|moss|tarn|heather)-/g, 'throw-' + colour.value + '-');
    document.querySelectorAll('[data-variant-image]').forEach((el) => {
      if (el.srcset) el.srcset = swap(el.srcset);
      if (el.getAttribute('src')) el.src = swap(el.getAttribute('src'));
    });
    document.querySelectorAll('[data-variant-alt]').forEach((el) => {
      el.alt = 'Fell herringbone throw in ' + colour.dataset.label + ', folded, with a twisted fringe';
    });

    /* 4. The address remembers the choice, so a shared link opens on it. The canonical tag stays the same. */
    try {
      history.replaceState(null, '', '?variant=' + colour.value + '-' + size.value);
    } catch (e) { /* opened as a local file */ }

    if (announce) status.textContent = colour.dataset.label + ', ' + size.dataset.label + ', ' + pounds(price);
  }

  form.addEventListener('change', () => update(true));
  form.querySelectorAll('[data-qty]').forEach((button) => {
    button.addEventListener('click', () => {
      qty.value = (Number(qty.value) || 1) + Number(button.dataset.qty);
      update(false);
    });
  });
  update(false);

  /* Add to basket. Replace this with your shop's own basket call. */
  const basketCount = document.querySelector('[data-basket-count]');
  const addLabel = form.querySelector('[data-add-label]');
  function addToBasket() {
    basketCount.textContent = Number(basketCount.textContent) + Number(qty.value);
    addLabel.textContent = 'Added to basket';
    status.textContent = 'Added to basket';
    setTimeout(() => { addLabel.textContent = 'Add to basket'; }, 1800);
  }
  form.addEventListener('submit', (event) => { event.preventDefault(); addToBasket(); });

  /* The buy bar shows whenever the main button is off screen. */
  const bar = document.querySelector('[data-sticky-buy]');
  const barButton = bar && bar.querySelector('[data-sticky-add]');
  if (bar && 'IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      const show = !entry.isIntersecting;
      bar.classList.toggle('is-visible', show);
      bar.setAttribute('aria-hidden', String(!show));
      barButton.tabIndex = show ? 0 : -1;
    }).observe(form.querySelector('[data-add]'));
    barButton.addEventListener('click', addToBasket);
  }
})();
