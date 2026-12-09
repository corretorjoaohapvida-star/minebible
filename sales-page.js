(() => {
  'use strict';
  const config = window.MINI_BIBLE_SALES;
  const message = document.querySelector('#checkout-message');
  document.querySelectorAll('[data-purchase]').forEach(link => {
    const plan = link.dataset.plan || 'complete';
    const checkout = config.checkoutUrls?.[plan] || '';
    if (/^https:\/\//.test(checkout)) {
      link.href = checkout;
    } else {
      link.href = '#PLACEHOLDER-CHECKOUT-' + plan.toUpperCase();
      link.addEventListener('click', event => {
        event.preventDefault();
        message.showModal();
      });
    }
  });
  message.querySelector('button').addEventListener('click', () => message.close());
  message.addEventListener('click', event => {if (event.target === message) message.close();});
  const show = document.querySelector('[data-show-themes]');
  let expanded = false;
  show.addEventListener('click', () => {
    expanded = !expanded;
    document.querySelectorAll('.catalog-grid figure').forEach((card,i) => {card.hidden = i >= 6 && !expanded;});
    show.textContent = expanded ? 'SHOW FEWER THEMES ↑' : 'SHOW ALL 38 THEMES ↓';
    show.setAttribute('aria-expanded', String(expanded));
    if(!expanded) document.querySelector('#colecao').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
  });
  show.setAttribute('aria-expanded','false');
})();
