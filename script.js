/* Static Mujeeb landing page. No runtime templates, APIs, database, routing, or framework. */
'use strict';

(function () {
  const arabic = document.documentElement.lang === 'ar';
  const t = (ar, en) => arabic ? ar : en;

  // Mobile navigation. Language switching uses ordinary HTML links.
  const nav = document.getElementById('main-nav');
  const toggle = document.getElementById('menu-toggle');
  function closeMenu() {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }
  toggle.addEventListener('click', () => {
    toggle.setAttribute('aria-expanded', String(nav.classList.toggle('open')));
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMenu();
  });
  // Preserve a selected section when switching between the two HTML documents.
  document.querySelector('.lang-switch').addEventListener('click', event => {
    if (location.hash && document.getElementById(location.hash.slice(1))) {
      event.currentTarget.hash = location.hash;
    }
  });

  // Optional active navigation highlighting.
  if ('IntersectionObserver' in window) {
    const links = [...nav.querySelectorAll('a')];
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        links.forEach(link => link.classList.toggle('current', link.hash === '#' + entry.target.id));
      }
    }, {rootMargin: '-18% 0px -65% 0px', threshold: 0});
    links.forEach(link => {
      const section = document.getElementById(link.hash.slice(1));
      if (section) observer.observe(section);
    });
  }

  // Modular price estimate. The price data lives on the visible HTML checkboxes.
  const inputs = [...document.querySelectorAll('[data-price]')];
  const reports = inputs.find(input => input.dataset.price === 'reports');
  const estimateItems = document.querySelector('.estimate-items');
  const empty = estimateItems.firstElementChild.cloneNode(true);
  const totalAmount = document.getElementById('total-amount');
  const count = document.querySelector('.module-count');
  const quote = document.querySelector('.quote');
  const all = document.getElementById('price-all');
  const reportDescription = reports.closest('label').querySelector('[data-description]');

  function updatePrice() {
    const hasCore = inputs.some(input => input !== reports && input.checked);
    reports.disabled = !hasCore;
    if (!hasCore) reports.checked = false;
    reportDescription.textContent = hasCore
      ? reportDescription.dataset.description
      : t('إضافة تتطلب اختيار وحدة أخرى', 'Requires another module');

    inputs.forEach(input => {
      const label = input.closest('label');
      label.classList.toggle('selected', input.checked);
      label.classList.toggle('locked', input.disabled);
    });
    const selected = inputs.filter(input => input.checked);
    const total = selected.reduce((sum, input) => sum + Number(input.dataset.amount), 0);
    count.textContent = selected.length + ' ' + t('وحدات', 'modules');
    totalAmount.textContent = String(total);
    all.textContent = selected.length === inputs.length
      ? t('إلغاء الكل', 'Clear all')
      : t('اختيار الكل', 'Select all');

    estimateItems.replaceChildren();
    if (!selected.length) estimateItems.append(empty.cloneNode(true));
    selected.forEach(input => {
      const row = document.createElement('div');
      const name = document.createElement('span');
      const icon = input.closest('label').querySelector('.price-icon svg').cloneNode(true);
      name.append(icon, document.createTextNode(input.dataset.name));
      const price = document.createElement('bdi');
      price.textContent = input.dataset.amount + ' JOD';
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'remove-price';
      remove.setAttribute('aria-label', t('إزالة ', 'Remove ') + input.dataset.name);
      remove.textContent = '×';
      remove.addEventListener('click', () => {
        input.checked = false;
        updatePrice();
        input.focus();
      });
      row.append(name, price, remove);
      estimateItems.append(row);
    });

    if (!selected.length) {
      quote.classList.add('disabled');
      quote.setAttribute('aria-disabled', 'true');
      quote.setAttribute('tabindex', '-1');
      quote.removeAttribute('href');
    } else {
      const message = [
        t('مرحباً، أود الحصول على عرض سعر لوحدات نظام مُجيب:', 'Hello, I’d like a quote for these Mujeeb management modules:'),
        ...selected.map(input => input.dataset.name + ': ' + input.dataset.amount + ' JOD'),
        t('الإجمالي التقديري: ', 'Estimated total: ') + total + ' JOD'
      ].join('\n');
      quote.href = 'https://wa.me/962785934099?text=' + encodeURIComponent(message);
      quote.classList.remove('disabled');
      quote.removeAttribute('aria-disabled');
      quote.removeAttribute('tabindex');
    }
  }

  inputs.forEach(input => input.addEventListener('change', updatePrice));
  all.addEventListener('click', () => {
    const clear = inputs.every(input => input.checked);
    inputs.forEach(input => { input.checked = !clear; });
    updatePrice();
  });
  updatePrice();
})();
