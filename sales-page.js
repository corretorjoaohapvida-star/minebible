(() => {
  'use strict';
  const config = window.MINI_BIBLE_SALES;
  const message = document.querySelector('#checkout-message');
  const money = value => Number(value).toLocaleString('en-US', {style:'currency',currency:'USD'});
  const validUrl = value => /^https:\/\/pay\.hotmart\.com\//.test(value || '');
  let discountDialog, previousFocus, previousOverflow;
  if (validUrl(config.checkoutUrls?.basic) && validUrl(config.checkoutUrls?.downsell)) {
    discountDialog = document.createElement('dialog');
    discountDialog.className = 'mini-discount-dialog';
    discountDialog.setAttribute('aria-labelledby', 'mini-discount-title');
    discountDialog.innerHTML = `
      <button type="button" class="mini-discount-close" aria-label="Close discount offer">×</button>
      <p class="mini-discount-kicker">A SPECIAL UPGRADE FOR YOU</p>
      <h2 id="mini-discount-title">Before you choose just five…<br>Get all 38 for ${money(config.prices.downsell)}.</h2>
      <img src="./assets/mockup-complete-38-realistic.webp" width="1200" height="1200" alt="Selected assembled Mini Bible themes from the Complete Collection">
      <p>Keep the <strong>Complete Mini Bible Collection</strong>: all 38 themes, 20 verses per booklet and both included bonuses.</p>
      <div class="mini-discount-price"><span>Complete Collection <del>${money(config.prices.complete)}</del></span><strong>${money(config.prices.downsell)}</strong><span>Save ${money(config.prices.complete-config.prices.downsell)} · One-time payment</span></div>
      <p class="mini-discount-difference">Just ${money(config.prices.downsell-config.prices.basic)} more than the Basic Pack.</p>
      <a class="mini-discount-accept">YES — GET THE COMPLETE COLLECTION FOR ${money(config.prices.downsell)}</a>
      <a class="mini-discount-decline">No thanks, get the Basic Pack for ${money(config.prices.basic)}</a>
      <p class="mini-discount-note">All files in English. Digital files only. You supply the printing, materials and assembly.</p>`;
    discountDialog.querySelector('.mini-discount-accept').href = config.checkoutUrls.downsell;
    discountDialog.querySelector('.mini-discount-decline').href = config.checkoutUrls.basic;
    document.body.append(discountDialog);
    discountDialog.querySelector('button').addEventListener('click', () => discountDialog.close());
    discountDialog.addEventListener('click', event => {if(event.target === discountDialog) discountDialog.close();});
    discountDialog.addEventListener('close', () => {
      document.body.style.overflow = previousOverflow || '';
      previousFocus?.focus({preventScroll:true});
    });
  }
  document.querySelectorAll('[data-purchase]').forEach(link => {
    const plan = link.dataset.plan || 'complete';
    const checkout = config.checkoutUrls?.[plan] || '';
    if (/^https:\/\//.test(checkout)) {
      link.href = checkout;
      if (plan === 'basic' && discountDialog) {
        link.setAttribute('aria-haspopup','dialog');
        link.addEventListener('click', event => {
          event.preventDefault();
          previousFocus = link;
          previousOverflow = document.body.style.overflow;
          discountDialog.showModal();
          document.body.style.overflow = 'hidden';
          discountDialog.querySelector('.mini-discount-accept').focus({preventScroll:true});
        });
      }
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
