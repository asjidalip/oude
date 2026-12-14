const $ = (s, r = document) => r.querySelector(s);
const app = $('#app'), overlay = $('#overlay');
let route = '', lastFocus = null, toastTimer;

const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { rootMargin: '0px 0px -40px' }) : null;
function observe() { document.querySelectorAll('.reveal:not(.in)').forEach(el => io ? io.observe(el) : el.classList.add('in')); }

function toast(msg, link) {
  clearTimeout(toastTimer);
  $('#toast').innerHTML = `<div class="rise pointer-events-auto flex items-center gap-5 border border-gold/40 bg-ink px-5 py-3 text-sm text-ivory shadow-2xl" style="animation-duration:.4s"><span>${esc(msg)}</span>${link ? `<a href="${link[0]}" class="whitespace-nowrap text-[11px] uppercase tracking-[0.2em] text-champagne underline">${link[1]}</a>` : ''}</div>`;
  toastTimer = setTimeout(() => $('#toast').innerHTML = '', 2800);
}

function badges() {
  const n = { cart: Store.count(), wish: Store.state.wish.length };
  document.querySelectorAll('[data-count]').forEach(el => { const v = n[el.dataset.count]; el.textContent = v; el.classList.toggle('hidden', !v); });
}

/* ---------- routing ---------- */
function render(keepScroll) {
  const [path, qs] = location.hash.replace(/^#\/?/, '').split('?');
  const [page, id] = path.split('/');
  const y = window.scrollY;
  route = page;
  closeOverlay();
  const views = { '': Home, cart: Cart, wishlist: Wishlist, about: About, contact: Contact };
  const isShop = Object.hasOwn(COLLECTION, page);
  const html = isShop ? Shop(page, new URLSearchParams(qs)) : page === 'product' ? Product(id) : Object.hasOwn(views, page) ? views[page]() : NotFound();
  app.innerHTML = keepScroll === true ? html : `<div class="page">${html}</div>`;
  if (isShop) updateShop();
  if (page === 'product' && byId(id)) initGallery();
  const titles = { '': 'Maison de Haute Parfumerie', shop: 'Shop All', men: "Men's Collection", women: "Women's Collection", unisex: 'Unisex Collection', cart: 'Shopping Cart', wishlist: 'Wishlist', about: 'About Us', contact: 'Contact' };
  document.title = `OUDÉ Parfums — ${page === 'product' && byId(id) ? byId(id).name : titles[page] || 'Not found'}`;
  document.querySelectorAll('[data-nav]').forEach(a => { const on = a.dataset.nav === page; a.classList.toggle('text-champagne', on); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
  badges(); observe(); headerState(); Wow.mount();
  document.body.dataset.page = page || 'home';
  if (keepScroll === true) { app.querySelectorAll('.reveal').forEach(e => e.classList.add('in')); window.scrollTo(0, y); }
  else window.scrollTo(0, 0);
}

/* ---------- overlays ---------- */
function openOverlay(html) {
  lastFocus = document.activeElement;
  overlay.innerHTML = `<div class="page fixed inset-0 z-50" role="dialog" aria-modal="true">${html}</div>`;
  document.body.style.overflow = 'hidden';
  (overlay.querySelector('[autofocus]') || overlay.querySelector('button'))?.focus();
}
function closeOverlay() {
  if (!overlay.innerHTML) return;
  overlay.innerHTML = ''; document.body.style.overflow = ''; lastFocus?.focus?.();
}
const backdropBtn = '<button class="absolute inset-0 h-full w-full cursor-default bg-ink/60 backdrop-blur-sm" data-action="close" aria-label="Close" tabindex="-1"></button>';
const closeBtn = (cls = '') => `<button type="button" class="icon-btn ${cls}" data-action="close" aria-label="Close">${icon('close', 'h-6 w-6')}</button>`;

function openMenu() {
  openOverlay(`${backdropBtn}<nav class="absolute inset-y-0 left-0 flex w-[85%] max-w-sm flex-col overflow-y-auto bg-ink p-6 text-ivory" aria-label="Mobile">
    ${closeBtn('-ml-3 self-start')}<ul class="mt-4">${[...NAV, ['wishlist', 'Wishlist'], ['cart', 'Shopping Cart']].map(([h, t], i) => `<li class="rise border-b border-ivory/10" style="animation-delay:${i * 40}ms"><a data-action="nav" href="#/${h}" class="flex items-center justify-between py-3.5 font-display text-2xl ${h === route ? 'text-champagne' : ''}">${t}${icon('right', 'h-4 w-4 text-gold')}</a></li>`).join('')}</ul></nav>`);
}
function searchResults(q) {
  const list = q.trim() ? PRODUCTS.filter(x => matches(x, q)) : PRODUCTS.slice().sort(sortFns.featured).slice(0, 4);
  $('#search-results').innerHTML = list.length ? `<p class="eyebrow mb-3">${q.trim() ? `${list.length} result${list.length > 1 ? 's' : ''}` : 'Popular'}</p>` + list.map(x => `
    <a data-action="nav" href="#/product/${x.id}" class="flex items-center gap-4 border-b border-ink/10 py-3 transition hover:pl-2">
      <img src="${img(x.id)}" alt="" class="h-16 w-14 object-cover"><span class="min-w-0 flex-1"><span class="block font-display text-xl">${x.name}</span><span class="block truncate text-xs text-ink/50">${x.line}</span></span><span class="text-sm">${money(x.price)}</span></a>`).join('')
    : '<p class="py-6 text-ink/60">No fragrance matches that search. Try “oud” or “rose”.</p>';
}
function openSearch() {
  openOverlay(`${backdropBtn}<div class="absolute inset-x-0 top-0 max-h-[90svh] overflow-y-auto bg-ivory pb-8"><div class="wrap max-w-3xl">
    <form data-form="search" class="sticky top-0 flex items-center gap-2 bg-ivory pt-4"><input id="search-q" name="q" type="search" autofocus autocomplete="off" placeholder="Search oud, rose, amber…" aria-label="Search" class="field font-display !text-2xl sm:!text-3xl">${closeBtn()}</form>
    <div id="search-results" class="mt-6"></div></div></div>`);
  searchResults('');
}

/* ---------- bag drawer ---------- */
function drawerBody() {
  const { cart } = Store.state, t = Store.totals(), left = FREE_SHIPPING - (t.subtotal - t.discount);
  if (!cart.length) return `<div class="flex flex-1 flex-col items-center justify-center p-8 text-center"><p class="font-display text-3xl">Your bag is empty</p><a href="#/shop" data-action="nav" class="btn-dark mt-8">Explore fragrances</a></div>`;
  return `<div class="px-6 pt-4 text-sm">${left > 0 ? `Add <b class="font-medium">${money(left)}</b> for free delivery` : 'You have free delivery ✦'}<div class="mt-2 h-px bg-ink/10"><div class="h-px bg-gold" style="width:${Math.min(100, (t.subtotal - t.discount) / FREE_SHIPPING * 100)}%"></div></div></div>
    <ul class="flex-1 overflow-y-auto px-6">${cart.map(i => { const x = byId(i.id); const d = `data-id="${x.id}" data-ml="${i.ml}"`; return `
      <li class="flex gap-4 border-b border-ink/10 py-5"><img src="${img(x.id)}" alt="${x.name}" class="h-28 w-[88px] object-cover">
        <div class="flex min-w-0 flex-1 flex-col"><a href="#/product/${x.id}" data-action="nav" class="font-display text-xl leading-tight">${x.name}</a><p class="text-xs text-ink/50">${i.ml} ml · ${money(priceFor(x, i.ml))}</p>
          <div class="mt-auto flex items-center justify-between"><div class="flex items-center border border-ink/20">
            <button class="h-9 w-9 disabled:opacity-25" data-action="cq" ${d} data-step="-1" ${i.qty <= 1 ? 'disabled' : ''} aria-label="Decrease quantity">−</button><span class="w-6 text-center text-sm">${i.qty}</span>
            <button class="h-9 w-9 disabled:opacity-25" data-action="cq" ${d} data-step="1" ${i.qty >= 10 ? 'disabled' : ''} aria-label="Increase quantity">+</button></div>
            <button class="text-[11px] uppercase tracking-widest text-ink/50 underline" data-action="remove" ${d}>Remove</button></div></div></li>`; }).join('')}</ul>
    <div class="border-t border-ink/10 bg-cream p-6"><div class="flex justify-between text-lg font-normal"><span>Subtotal</span><span>${money(t.subtotal)}</span></div>
      <button class="btn-dark mt-4 w-full" data-action="checkout">Checkout</button><a href="#/cart" data-action="nav" class="btn-line mt-2 w-full">View bag</a></div>`;
}
function openBag() {
  if (route === 'cart') return window.scrollTo({ top: 0, behavior: 'smooth' });
  openOverlay(`${backdropBtn}<aside class="drawer absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-ivory">
    <div class="flex items-center justify-between border-b border-ink/10 py-3 pl-6 pr-3"><h2 class="font-display text-3xl">Your Bag</h2>${closeBtn()}</div>
    <div id="drawer-body" class="flex min-h-0 flex-1 flex-col">${drawerBody()}</div></aside>`);
}
function headerState() {
  const bar = $('#bar'), top = route === '' && window.scrollY < 40;
  bar.classList.toggle('is-top', top);
}

/* ---------- gallery ---------- */
function showImage(i) {
  pdp.i = (i + 4) % 4;
  const m = $('#main-img'); m.style.opacity = 0;
  setTimeout(() => { m.src = img(pdp.id, pdp.i + 1); m.alt = `${byId(pdp.id).name}, view ${pdp.i + 1}`; m.style.opacity = 1; }, 160);
  document.querySelectorAll('.thumb').forEach((t, k) => t.setAttribute('aria-pressed', k === pdp.i));
}
function initGallery() {
  const stage = $('#stage'), m = $('#main-img'); let x0 = null;
  stage.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse' || e.target.closest('button')) { m.style.transform = ''; return; }
    const r = stage.getBoundingClientRect();
    m.style.transformOrigin = `${(e.clientX - r.left) / r.width * 100}% ${(e.clientY - r.top) / r.height * 100}%`;
    m.style.transform = 'scale(1.8)';
  });
  stage.addEventListener('pointerleave', () => m.style.transform = '');
  stage.addEventListener('touchstart', e => x0 = e.touches[0].clientX, { passive: true });
  stage.addEventListener('touchend', e => { if (x0 === null) return; const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 40) showImage(pdp.i + (d < 0 ? 1 : -1)); x0 = null; });
}
function openLightbox() {
  openOverlay(`<div class="absolute inset-0 flex items-center justify-center bg-ink/95 p-4"><img src="${img(pdp.id, pdp.i + 1)}" alt="${byId(pdp.id).name}" class="max-h-full max-w-full object-contain">${closeBtn('!absolute right-3 top-3 text-ivory')}</div>`);
}

/* ---------- demo checkout (collects no payment details) ---------- */
function openCheckout() {
  const t = Store.totals();
  const f = (l, n, type = 'text', ac = '') => `<label class="block text-[11px] uppercase tracking-[0.2em]">${l}<input class="field normal-case tracking-normal" name="${n}" type="${type}" autocomplete="${ac}" required></label>`;
  openOverlay(`${backdropBtn}<div class="absolute inset-y-0 right-0 w-full max-w-md overflow-y-auto bg-ivory p-6 sm:p-10">
    <div class="flex items-center justify-between"><h2 class="font-display text-3xl">Checkout</h2>${closeBtn('-mr-3')}</div>
    <p class="mt-2 text-sm text-ink/60">Demo checkout: nothing is charged or sent.</p>
    <form data-form="checkout" class="mt-6 space-y-5">${f('Full name', 'name', 'text', 'name')}${f('Phone', 'phone', 'tel', 'tel')}${f('Address', 'address', 'text', 'street-address')}${f('City', 'city', 'text', 'address-level2')}
      <p class="border border-ink/15 p-4 text-sm">Payment method: <b class="font-medium">Cash on delivery</b></p>
      <div class="space-y-2 text-sm">${summaryHTML(t)}</div><button class="btn-dark w-full">Place demo order</button></form></div>`);
}

/* ---------- events ---------- */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-action]');
  if (!b) return;
  const { action, id, value, step } = b.dataset, ml = Number(b.dataset.ml);
  const actions = {
    menu: openMenu, search: openSearch, close: closeOverlay, nav: closeOverlay, lightbox: openLightbox, checkout: openCheckout,
    bag: openBag,
    add: () => { Store.add(id); if (route === 'cart') return toast(`${byId(id).name} added`); Wow.fly(b, id); setTimeout(openBag, 650); },
    'family-tab': () => { $('#family-panel').innerHTML = familyPanel(value); document.querySelectorAll('.fam').forEach(f => f.setAttribute('aria-pressed', f === b)); },
    wish: () => toast(Store.toggleWish(id) ? `${byId(id).name} saved to wishlist` : `${byId(id).name} removed from wishlist`),
    'add-all': () => { Store.state.wish.forEach(w => Store.add(w)); toast('Wishlist added to your bag', ['#/cart', 'View bag']); },
    cat: () => { filters.cat = value; updateShop(); },
    reset: () => {
      Object.assign(filters, { cat: 'all', family: 'all', max: maxPrice, q: '', sort: 'featured' });
      $('#shop-q').value = ''; $('#family').value = 'all'; $('#sort').value = 'featured'; $('#max').value = maxPrice; $('#max-label').textContent = money(maxPrice); updateShop();
    },
    'toggle-filters': () => { const m = $('#more-filters'); const open = m.classList.toggle('hidden'); m.classList.toggle('flex', !open); b.setAttribute('aria-expanded', !open); },
    thumb: () => showImage(Number(b.dataset.i)),
    slide: () => showImage(pdp.i + Number(step)),
    size: () => { pdp.ml = ml; $('#pdp-price').textContent = money(priceFor(byId(pdp.id), ml)); $('#bar-price').textContent = `${money(priceFor(byId(pdp.id), ml))} · ${ml} ml`; document.querySelectorAll('[data-action="size"]').forEach(s => s.setAttribute('aria-pressed', Number(s.dataset.ml) === ml)); },
    pq: () => { pdp.qty = Math.max(1, Math.min(10, pdp.qty + Number(step))); $('#pdp-qty').textContent = pdp.qty; },
    'pdp-add': () => { Store.add(pdp.id, pdp.ml, pdp.qty); openBag(); },
    buy: () => { Store.add(pdp.id, pdp.ml, pdp.qty); location.hash = '#/cart'; },
    cq: () => Store.setQty(id, ml, Store.state.cart.find(i => i.id === id && i.ml === ml).qty + Number(step)),
    remove: () => { Store.remove(id, ml); toast(`${byId(id).name} removed`); },
    unpromo: () => Store.removePromo(),
  };
  actions[action]?.();
});

document.addEventListener('input', e => {
  const { id, value } = e.target;
  if (id === 'search-q') searchResults(value);
  if (id === 'shop-q') { filters.q = value; updateShop(); }
  if (id === 'max') { filters.max = Number(value); $('#max-label').textContent = money(filters.max); updateShop(); }
});
document.addEventListener('change', e => {
  const { id, value, checked } = e.target;
  if (id === 'sort' || id === 'family') { filters[id] = value; updateShop(); }
  if (id === 'gift') Store.setGift(checked);
});

document.addEventListener('submit', e => {
  const form = e.target.closest('[data-form]');
  if (!form) return;
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  const kind = form.dataset.form;
  if (kind === 'search') { closeOverlay(); const h = `#/shop?q=${encodeURIComponent(data.q)}`; location.hash === h ? render() : location.hash = h; }
  if (kind === 'promo') toast(Store.applyPromo(data.code) ? 'Promo code applied' : 'That code is not valid');
  if (kind === 'newsletter') { form.reset(); toast('Thank you. (Demo: no email is stored.)'); }
  if (kind === 'contact') { form.reset(); $('#form-status').textContent = `Thank you, ${data.name}. Your message passed validation. This demo has no server, so nothing was sent.`; }
  if (kind === 'checkout') {
    Store.clear();
    openOverlay(`${backdropBtn}<div class="absolute left-1/2 top-1/2 w-[90%] max-w-md -translate-x-1/2 -translate-y-1/2 bg-ivory p-10 text-center"><p class="text-3xl text-gold">✦</p><h2 class="mt-3 font-display text-4xl">Thank you</h2><p class="mt-4 text-ink/65">${esc(data.name)}, your demo order OD-${Date.now().toString().slice(-6)} is complete. Nothing was charged.</p><a href="#/shop" data-action="nav" class="btn-dark mt-8">Keep exploring</a></div>`);
  }
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeOverlay();
  if (e.key === 'Tab' && overlay.innerHTML) {
    const f = [...overlay.querySelectorAll('a[href],button:not([tabindex="-1"]),input,select,textarea')];
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f.at(-1).focus(); }
    else if (!e.shiftKey && document.activeElement === f.at(-1)) { e.preventDefault(); f[0].focus(); }
  }
});

// Keep the screen in sync when cart / wishlist change
document.addEventListener('store:change', () => {
  badges();
  const drawer = $('#drawer-body');
  if (drawer) drawer.innerHTML = drawerBody();
  if (route === 'cart' || route === 'wishlist') { const open = overlay.innerHTML; if (!open) render(true); return; }
  document.querySelectorAll('.heart').forEach(h => {
    const on = Store.state.wish.includes(h.dataset.id);
    h.setAttribute('aria-pressed', on); h.setAttribute('aria-label', `${on ? 'Remove from' : 'Add to'} wishlist: ${byId(h.dataset.id).name}`);
  });
});

$('#header').outerHTML = Header();
$('#footer').innerHTML = Footer() + TabBar();
window.addEventListener('scroll', headerState, { passive: true });
window.addEventListener('hashchange', () => render());
render();
Wow.intro();
