const money = n => `${CURRENCY} ${n.toLocaleString('en-US')}`;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const CATS = { all: 'All', men: 'Men', women: 'Women', unisex: 'Unisex' };

const ICONS = {
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/>',
  heart: '<path d="M12 20.3S3.5 15.4 3.5 9.2A4.6 4.6 0 0 1 12 6.7a4.6 4.6 0 0 1 8.5 2.5c0 6.2-8.5 11.1-8.5 11.1Z"/>',
  bag: '<path d="M5 8h14l-1 12.5H6L5 8Z"/><path d="M9 10V6.5a3 3 0 0 1 6 0V10"/>',
  menu: '<path d="M3 7h18M3 12h18M3 17h12"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  left: '<path d="m14.5 5-7 7 7 7"/>', right: '<path d="m9.5 5 7 7-7 7"/>',
  arrow: '<path d="M4 12h16m-6-6 6 6-6 6"/>',
  home: '<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/>',
  grid: '<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/>',
  filter: '<path d="M4 7h16M7 12h10M10 17h4"/>',
};
const icon = (n, cls = 'h-5 w-5') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]}</svg>`;

const NAV = [['', 'Home'], ['shop', 'Shop All'], ['men', 'Men'], ['women', 'Women'], ['unisex', 'Unisex'], ['about', 'About'], ['contact', 'Contact']];

const Header = () => `
<div class="bg-ink text-champagne"><p class="wrap py-2 text-center text-[10px] uppercase tracking-[0.28em]">Free delivery over ${money(FREE_SHIPPING)}<span class="hidden sm:inline"> · Code OUDE10 for 10% off</span></p></div>
<header id="bar" class="sticky top-0 z-40 border-b text-ivory transition-colors duration-500">
  <div class="wrap grid h-16 grid-cols-[1fr_auto_1fr] items-center gap-2 lg:h-20">
    <div class="flex items-center">
      <button class="icon-btn -ml-3 xl:hidden" data-action="menu" aria-label="Open menu">${icon('menu', 'h-6 w-6')}</button>
      <nav class="hidden gap-7 xl:flex" aria-label="Main">${NAV.slice(1, 5).map(([h, t]) => `<a href="#/${h}" data-nav="${h}" class="link-line whitespace-nowrap text-[11px] uppercase tracking-[0.24em]">${t}</a>`).join('')}</nav>
    </div>
    <a href="#/" class="text-center leading-none" aria-label="OUDÉ Parfums home">
      <span class="block pl-[0.3em] font-display text-[26px] font-medium tracking-[0.3em] text-champagne lg:text-3xl">OUDÉ</span>
      <span class="mt-1 block pl-[0.62em] text-[8px] uppercase tracking-[0.62em] text-ivory/60">Parfums</span>
    </a>
    <div class="flex items-center justify-end">
      <nav class="mr-5 hidden gap-7 xl:flex">${NAV.slice(5).map(([h, t]) => `<a href="#/${h}" data-nav="${h}" class="link-line text-[11px] uppercase tracking-[0.24em]">${t}</a>`).join('')}</nav>
      <button class="icon-btn" data-action="search" aria-label="Search">${icon('search')}</button>
      <a class="icon-btn hidden min-[380px]:inline-flex" href="#/wishlist" aria-label="Wishlist">${icon('heart')}<span data-count="wish" class="absolute right-0 top-0.5 hidden h-4 min-w-[16px] rounded-full bg-champagne px-1 text-center text-[10px] font-medium leading-4 text-ink"></span></a>
      <button class="icon-btn -mr-3" data-action="bag" aria-label="Shopping bag">${icon('bag')}<span data-count="cart" class="absolute right-0 top-0.5 hidden h-4 min-w-[16px] rounded-full bg-champagne px-1 text-center text-[10px] font-medium leading-4 text-ink"></span></button>
    </div>
  </div>
</header>`;

const TabBar = () => `
<nav class="tabbar fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-ivory/10 bg-ink/95 text-ivory backdrop-blur lg:hidden" aria-label="Quick">
  ${[['', 'Home', 'home'], ['shop', 'Shop', 'grid'], ['search', 'Search', 'search'], ['wishlist', 'Saved', 'heart'], ['bag', 'Bag', 'bag']].map(([h, t, i]) => {
    const inner = `<span class="relative">${icon(i)}${h === 'bag' || h === 'wishlist' ? `<span data-count="${h === 'bag' ? 'cart' : 'wish'}" class="absolute -right-2.5 -top-1.5 hidden h-4 min-w-[16px] rounded-full bg-champagne px-1 text-center text-[10px] font-medium leading-4 text-ink"></span>` : ''}</span><span class="text-[9px] uppercase tracking-[0.2em]">${t}</span>`;
    const cls = 'flex h-16 flex-col items-center justify-center gap-1.5';
    return h === 'search' || h === 'bag' ? `<button class="${cls}" data-action="${h}">${inner}</button>` : `<a class="${cls}" href="#/${h}" data-nav="${h}">${inner}</a>`;
  }).join('')}
</nav>`;

const Footer = () => `
<footer class="bg-ink pb-10 pt-20 text-ivory">
  <div class="wrap grid gap-12 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.6fr]">
    <div><p class="font-display text-4xl tracking-[0.3em] text-champagne">OUDÉ</p>
      <p class="mt-4 max-w-xs text-sm leading-7 text-ivory/60">Eau de Parfum composed around rare woods, resins and flowers. Made to be remembered.</p></div>
    <div><p class="eyebrow !text-gold">Collections</p><ul class="mt-5 space-y-3 text-sm text-ivory/75">${NAV.slice(1, 5).map(([h, t]) => `<li><a class="link-line" href="#/${h}">${t}</a></li>`).join('')}</ul></div>
    <div><p class="eyebrow !text-gold">Maison</p><ul class="mt-5 space-y-3 text-sm text-ivory/75">
      <li><a class="link-line" href="#/about">About Us</a></li><li><a class="link-line" href="#/contact">Contact</a></li>
      <li><a class="link-line" href="#/wishlist">Wishlist</a></li><li><a class="link-line" href="#/cart">Shopping Cart</a></li></ul></div>
    <div><p class="eyebrow !text-gold">The private list</p><p class="mt-5 text-sm text-ivory/60">New releases and limited editions, first.</p>
      <form data-form="newsletter" class="mt-4 flex border-b border-ivory/30">
        <input type="email" name="email" required placeholder="Email address" aria-label="Email address" class="min-w-0 flex-1 bg-transparent py-3 outline-none placeholder:text-ivory/40">
        <button class="pl-4 text-[11px] uppercase tracking-[0.24em] text-champagne hover:text-ivory">Join</button></form></div>
  </div>
  <p class="giant" aria-hidden="true">OUDÉ</p>
  <div class="wrap flex flex-col justify-between gap-3 border-t border-ivory/10 pt-6 text-xs text-ivory/40 sm:flex-row">
    <p>© ${new Date().getFullYear()} OUDÉ Parfums</p><p>Demo storefront · no real payments are taken</p></div>
</footer>`;

const heartBtn = (id, cls = '') => {
  const on = Store.state.wish.includes(id);
  return `<button type="button" data-action="wish" data-id="${id}" aria-pressed="${on}" aria-label="${on ? 'Remove from' : 'Add to'} wishlist: ${byId(id).name}" class="heart inline-flex h-10 w-10 items-center justify-center rounded-full bg-cream/90 text-ink backdrop-blur transition hover:scale-110 aria-pressed:text-bronze aria-pressed:[&_svg]:fill-current ${cls}">${icon('heart', 'h-[18px] w-[18px]')}</button>`;
};

const Card = (x, i = 0) => `
<article class="card reveal group" style="transition-delay:${(i % 4) * 80}ms">
  <div class="relative aspect-[4/5] overflow-hidden bg-coal">
    <a href="#/product/${x.id}" class="absolute inset-0" aria-label="${x.name}">
      <img class="card-img absolute inset-0 h-full w-full object-cover" src="${img(x.id, 1)}" alt="${x.name} eau de parfum bottle" loading="lazy">
      <img class="card-img card-alt absolute inset-0 h-full w-full object-cover opacity-0" src="${img(x.id, 2)}" alt="" loading="lazy">
    </a>
    <span class="pointer-events-none absolute inset-2 border border-champagne/0 transition-colors duration-700 group-hover:border-champagne/45"></span>
    ${x.tag ? `<span class="pointer-events-none absolute left-2 top-2 bg-ivory px-2.5 py-1 text-[9px] uppercase tracking-[0.22em] text-ink sm:left-3 sm:top-3">${x.tag}</span>` : ''}
    ${heartBtn(x.id, 'absolute right-2 top-2 sm:right-3 sm:top-3')}
    <button type="button" data-action="add" data-id="${x.id}" class="quick absolute inset-x-2 bottom-2 min-h-[40px] bg-cream/95 text-[10px] uppercase tracking-[0.22em] text-ink transition-all duration-500 hover:bg-champagne sm:inset-x-3 sm:bottom-3">Add to bag</button>
  </div>
  <div class="pt-4 text-center">
    <p class="text-[9px] uppercase tracking-[0.3em] text-bronze sm:text-[10px]">${CATS[x.category]} · ${x.family}</p>
    <h3 class="mt-2 font-display text-xl font-medium sm:text-2xl"><a href="#/product/${x.id}">${x.name}</a></h3>
    <p class="mt-1 hidden text-sm text-ink/55 sm:block">${x.line}</p>
    <p class="mt-2 text-sm font-normal tracking-wide">${money(x.price)}</p>
  </div>
</article>`;

const Grid = list => `<div class="grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-6 lg:grid-cols-3 xl:grid-cols-4">${list.map(Card).join('')}</div>`;
const SectionHead = (eyebrow, title) => `<div class="reveal mb-10 text-center sm:mb-14"><p class="eyebrow">${eyebrow}</p><h2 class="h-display mt-4 text-4xl sm:text-5xl">${title}</h2></div>`;
const PageHero = (image, eyebrow, title, text, pos = 'center') => `
<section class="relative flex min-h-[280px] items-end overflow-hidden bg-ink text-ivory sm:min-h-[360px]">
  <img src="${image}" alt="" class="kenburns absolute inset-0 h-full w-full object-cover opacity-70" style="object-position:${pos}">
  <div class="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent"></div>
  <div class="wrap rise relative pb-10 sm:pb-14"><p class="eyebrow !text-champagne">${eyebrow}</p><h1 class="h-display mt-3 text-5xl sm:text-7xl">${title}</h1><p class="mt-4 max-w-lg text-sm leading-7 text-ivory/75 sm:text-base">${text}</p></div>
</section>`;
const Empty = (title, text) => `<div class="py-20 text-center"><p class="h-display text-3xl">${title}</p><p class="mt-3 text-ink/60">${text}</p><a href="#/shop" class="btn-dark mt-8">Explore fragrances</a></div>`;
