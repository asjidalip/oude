const sortFns = {
  featured: (a, b) => a.order - b.order,
  newest: (a, b) => b.order - a.order,
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
  name: (a, b) => a.name.localeCompare(b.name),
};
const matches = (x, q) => {
  const hay = `${x.name} ${x.family} ${x.line} ${x.category === 'women' ? 'women woman' : x.category} ${Object.values(x.notes).join(' ')}`.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  // whole-word prefix match, so "men" does not match "women"
  return q.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').split(/\s+/).filter(Boolean)
    .every(w => hay.split(/[^a-z0-9]+/).some(h => h.startsWith(w)));
};

/* ---------- Home ---------- */
function Home() {
  const best = [...PRODUCTS].sort(sortFns.featured).slice(0, 4);
  return `
  <section class="relative overflow-hidden bg-ink text-ivory lg:flex lg:h-[calc(100svh-32px)] lg:max-h-[960px] lg:min-h-[600px] lg:items-center">
    <picture class="relative block aspect-[9/10] max-h-[72svh] w-full overflow-hidden lg:absolute lg:inset-0 lg:aspect-auto lg:max-h-none lg:h-full">
      <source media="(max-width: 1023px)" srcset="images/hero-mobile.jpg">
      <img src="images/hero.jpg" alt="OUDÉ perfume bottles on stone plinths with oud wood and amber" class="kenburns h-full w-full object-cover object-[center_76%] lg:object-[78%_center]" fetchpriority="high">
    </picture>
    <div class="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-ink/90 via-ink/30 to-transparent lg:block"></div>
    <canvas id="dust" class="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true"></canvas>
    <div class="wrap relative -mt-10 bg-gradient-to-t from-ink from-80% to-transparent pb-12 pt-10 text-center lg:mt-0 lg:bg-none lg:p-12 lg:text-left">
      <p class="eyebrow rise !text-champagne">The Oud Collection</p>
      <h1 class="h-display rise mt-4 text-[clamp(2.9rem,6.4vw,6.5rem)]" style="animation-delay:.15s">The art of<br><em class="text-champagne">lingering</em></h1>
      <p class="rise mx-auto mt-5 max-w-md text-sm leading-7 text-ivory/75 sm:text-base lg:mx-0" style="animation-delay:.3s">Rare oud, Damask rose and golden amber, composed into fragrances that stay long after you leave.</p>
      <div class="rise mt-7 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start" style="animation-delay:.45s">
        <a href="#/shop" class="btn-gold">Shop the collection</a><a href="#/product/noir-oud" class="btn-light">Discover Noir Oud</a></div>
    </div>
  </section>
  <div class="overflow-hidden border-y border-gold/30 bg-ink py-4 text-champagne" aria-hidden="true">
    <div class="marquee flex font-display text-lg italic">${('<span class="px-8">Oud</span>✦<span class="px-8">Damask Rose</span>✦<span class="px-8">Black Amber</span>✦<span class="px-8">Saffron</span>✦<span class="px-8">Sandalwood</span>✦<span class="px-8">Jasmine Sambac</span>✦').repeat(4)}</div></div>
  ${Spin()}
  <section class="wrap py-20 sm:py-28">
    ${SectionHead('Three wardrobes', 'Find your collection')}
    <div class="grid gap-4 md:grid-cols-3 md:gap-6">${[['men', 'For Him', 'Woods, leather, smoke'], ['women', 'For Her', 'Rose, jasmine, iris'], ['unisex', 'For All', 'Amber, saffron, sandal']].map(([c, t, s], i) => `
      <a href="#/${c}" class="reveal group relative block aspect-[4/5] overflow-hidden bg-ink text-ivory sm:aspect-[16/11] md:aspect-[9/11]" style="transition-delay:${i * 100}ms">
        <img src="images/${c}.jpg" alt="${CATS[c]} collection" loading="lazy" class="h-full w-full object-cover transition-transform duration-[1600ms] group-hover:scale-110">
        <span class="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent"></span>
        <span class="absolute inset-x-0 bottom-0 p-6 text-center sm:p-8"><span class="block font-display text-4xl">${t}</span><span class="mt-2 block text-[11px] uppercase tracking-[0.24em] text-champagne">${s}</span>
        <span class="mt-4 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em]">Explore ${icon('arrow', 'h-4 w-4 transition-transform group-hover:translate-x-2')}</span></span></a>`).join('')}</div>
  </section>
  <section class="bg-cream py-20 sm:py-28"><div class="wrap">
    ${SectionHead('Most loved', 'The icons')}${Grid(best)}
    <div class="mt-14 text-center"><a href="#/shop" class="btn-line">View all fragrances</a></div></div></section>
  ${Families()}
  <section class="grid bg-ink text-ivory lg:grid-cols-2">
    <div class="relative min-h-[360px] overflow-hidden"><img src="images/saffron-nuit-2.jpg" alt="Saffron Nuit with saffron threads" loading="lazy" class="absolute inset-0 h-full w-full object-cover"></div>
    <div class="reveal flex flex-col items-start justify-center px-6 py-16 sm:px-14 lg:px-20">
      <p class="eyebrow !text-champagne">Limited edition</p><h2 class="h-display mt-4 text-5xl sm:text-6xl">Saffron Nuit</h2>
      <p class="mt-6 max-w-md leading-8 text-ivory/70">${byId('saffron-nuit').description}</p>
      <p class="mt-6 font-display text-3xl text-champagne">${money(byId('saffron-nuit').price)}</p>
      <div class="mt-8 flex flex-wrap gap-3"><button class="btn-gold" data-action="add" data-id="saffron-nuit">Add to bag</button><a class="btn-light" href="#/product/saffron-nuit">View details</a></div></div>
  </section>
  <section class="wrap grid gap-10 py-20 text-center sm:grid-cols-3 sm:py-24">${[['Eau de Parfum', 'A generous concentration for a scent that stays close through the day.'], ['Gift ready', 'Add our signature gift wrap to any order from your bag.'], ['Two sizes', 'Every fragrance comes in 50 ml to discover and 100 ml to keep.']].map(([t, d]) => `<div class="reveal"><p class="text-gold">✦</p><h3 class="mt-3 font-display text-2xl">${t}</h3><p class="mx-auto mt-3 max-w-xs text-sm leading-7 text-ink/60">${d}</p></div>`).join('')}</section>`;
}

const FAMILY_INFO = {
  'Oud & Woods': ['royal-cedar', 'Deep, resinous and architectural. Oud, cedar and sandalwood that sit close and last.'],
  'Floral': ['rose-imperiale', 'Damask rose, peony and jasmine, rich without being sweet.'],
  'Amber & Vanilla': ['amber-soleil', 'Golden resins and cured vanilla for warmth that glows into the night.'],
  'Spice & Leather': ['saffron-nuit', 'Saffron, suede and birch: bold, dry and unmistakable.'],
  'Fresh Citrus': ['azure-vetiver', 'Grapefruit, sea salt and vetiver for bright, warm days.'],
};
function familyPanel(f) {
  const [id, text] = FAMILY_INFO[f];
  const list = PRODUCTS.filter(x => x.family === f);
  return `<div class="page grid gap-6 sm:grid-cols-[1.1fr_1fr] sm:items-center sm:gap-10">
    <div class="relative aspect-[4/5] overflow-hidden"><img src="${img(id, 2)}" alt="${f}" class="kenburns h-full w-full object-cover"></div>
    <div><p class="font-display text-2xl italic leading-relaxed text-ivory/85 sm:text-3xl">${text}</p>
      <ul class="mt-7">${list.map(x => `<li><a href="#/product/${x.id}" class="group flex items-center justify-between gap-4 border-b border-ivory/15 py-3.5"><span class="font-display text-xl transition-transform duration-500 group-hover:translate-x-2 group-hover:text-champagne">${x.name}</span><span class="text-xs text-ivory/55">${money(x.price)}</span></a></li>`).join('')}</ul>
      <a href="#/shop?family=${encodeURIComponent(f)}" class="btn-light mt-8">Shop ${f}</a></div></div>`;
}
const Families = () => `<section class="bg-coal py-20 text-ivory sm:py-28"><div class="wrap">
  <div class="reveal mb-10"><p class="eyebrow !text-gold">Find your signature</p><h2 class="h-display mt-4 text-4xl sm:text-6xl">Shop by <em class="text-champagne">scent</em></h2></div>
  <div class="grid grid-cols-1 gap-8 lg:grid-cols-[0.7fr_1.6fr] lg:gap-16">
    <div class="no-scrollbar -mx-5 flex min-w-0 gap-2 overflow-x-auto px-5 lg:mx-0 lg:flex-col lg:gap-0 lg:px-0">${Object.keys(FAMILY_INFO).map((f, i) => `
      <button class="fam" data-action="family-tab" data-value="${f}" aria-pressed="${i === 0}"><span class="hidden text-xs text-gold lg:inline">0${i + 1}</span>${f}</button>`).join('')}</div>
    <div id="family-panel" class="min-w-0">${familyPanel('Oud & Woods')}</div>
  </div></div></section>`;

function Spin() {
  const x = byId('noir-oud');
  const steps = [
    ['The signature', 'Noir Oud', x.description],
    ['Top notes', x.notes.top, 'The first impression: warm, bright and a little daring.'],
    ['Heart notes', x.notes.heart, 'As it settles, the soul of the fragrance opens up.'],
    ['Base notes', x.notes.base, 'What stays on your skin, and in their memory.'],
  ];
  return `<section id="spin-section" class="relative h-[340vh] bg-ink text-ivory">
    <div class="sticky top-16 flex h-[calc(100svh-128px)] flex-col overflow-hidden lg:top-20 lg:h-[calc(100svh-80px)]">
      <p class="spin-ghost" aria-hidden="true">NOIR OUD</p>
      <div class="wrap relative grid min-h-0 flex-1 grid-rows-[minmax(0,1fr)_auto] items-center gap-2 py-4 lg:grid-cols-[1fr_1.2fr] lg:grid-rows-1 lg:gap-12">
        <div class="order-2 grid lg:order-1">${steps.map(([e, t, d], i) => `
          <div class="step col-start-1 row-start-1 text-center lg:text-left ${i === 0 ? 'on' : ''}"><p class="eyebrow !text-gold">${e}</p><h2 class="h-display mt-3 text-3xl sm:text-5xl xl:text-6xl">${t}</h2><p class="mx-auto mt-4 max-w-md text-sm leading-7 text-ivory/65 lg:mx-0">${d}</p>
          ${i === 3 ? `<div class="mt-6 flex justify-center gap-3 lg:justify-start"><button class="btn-gold !px-6" data-action="add" data-id="noir-oud">Add · ${money(x.price)}</button><a class="btn-light !px-6" href="#/product/noir-oud">Details</a></div>` : ''}</div>`).join('')}</div>
        <div class="order-1 flex h-full min-h-0 flex-col items-center justify-center lg:order-2">
          <div id="spin" tabindex="0" role="img" aria-label="Noir Oud bottle, drag or use arrow keys to rotate" class="relative min-h-0 w-full flex-1 cursor-grab touch-pan-y select-none active:cursor-grabbing">
            <img id="spin-img" src="images/360/00.jpg" data-i="0" alt="" draggable="false" class="spin-img absolute inset-0 h-full w-full object-contain"></div>
          <p class="mt-2 flex items-center gap-4 text-[10px] uppercase tracking-[0.3em] text-champagne">⟵ Drag to turn ⟶ <span id="spin-deg" class="w-9 text-ivory/50">0°</span></p>
        </div>
      </div>
      <div class="h-px bg-ivory/10"><div id="spin-bar" class="h-px origin-left scale-x-0 bg-gold"></div></div>
    </div></section>`;
}

/* ---------- Shop + collections ---------- */
const COLLECTION = {
  shop: ['images/atelier.jpg', 'The full library', 'Shop All', 'Twelve fragrances. Filter by wardrobe, scent family or price.'],
  men: ['images/men.jpg', 'Collection', "Men's", 'Cedar, leather and smoked oud with quiet authority.'],
  women: ['images/women.jpg', 'Collection', "Women's", 'Rose, peony and jasmine, luminous and refined.'],
  unisex: ['images/unisex.jpg', 'Collection', 'Unisex', 'Amber, saffron and sandalwood, made for anyone.'],
};
const filters = { cat: 'all', family: 'all', max: 0, q: '', sort: 'featured' };
const maxPrice = Math.max(...PRODUCTS.map(x => x.price));
const minPrice = Math.min(...PRODUCTS.map(x => x.price));

function Shop(route, query) {
  Object.assign(filters, { cat: route === 'shop' ? 'all' : route, family: FAMILIES.includes(query.get('family')) ? query.get('family') : 'all', max: maxPrice, q: query.get('q') || '', sort: 'featured' });
  const [image, eb, title, text] = COLLECTION[route];
  return `${PageHero(image, eb, title, text, route === 'shop' ? 'center' : 'center 62%')}
  <div class="toolbar sticky top-16 z-30 border-b border-ink/10 bg-ivory/95 backdrop-blur lg:top-20">
    <div class="wrap flex flex-wrap items-center gap-x-4 gap-y-2 py-3">
      <div class="no-scrollbar -mx-5 flex w-[calc(100%+2.5rem)] gap-2 overflow-x-auto px-5 sm:mx-0 sm:w-auto sm:px-0" role="group" aria-label="Category">
        ${Object.entries(CATS).map(([k, v]) => `<button class="chip" data-action="cat" data-value="${k}" aria-pressed="${filters.cat === k}">${v}</button>`).join('')}
      </div>
      <label class="relative order-last w-full lg:order-none lg:ml-auto lg:w-72"><span class="sr-only">Search fragrances</span>
        <input id="shop-q" class="field !py-2 pr-8" type="search" placeholder="Search by name or note…" value="${esc(filters.q)}" autocomplete="off">${icon('search', 'pointer-events-none absolute right-0 top-3 h-4 w-4 text-ink/40')}</label>
      <button class="chip flex items-center gap-2" data-action="toggle-filters" aria-expanded="${filters.family !== 'all'}">${icon('filter', 'h-4 w-4')} Filters</button>
      <select id="sort" aria-label="Sort" class="chip ml-auto cursor-pointer bg-transparent !px-3 lg:ml-0"><option value="featured">Featured</option><option value="newest">Newest</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option><option value="name">Name A–Z</option></select>
    </div>
    <div id="more-filters" class="${filters.family === 'all' ? 'hidden' : 'flex'} wrap flex-wrap items-end gap-x-8 gap-y-4 border-t border-ink/10 py-4">
      <label class="w-full text-[11px] uppercase tracking-[0.2em] sm:w-64">Scent family
        <select id="family" class="field !py-2 normal-case tracking-normal"><option value="all">All families</option>${FAMILIES.map(f => `<option ${f === filters.family ? 'selected' : ''}>${f}</option>`).join('')}</select></label>
      <label class="w-full text-[11px] uppercase tracking-[0.2em] sm:w-64">Up to <span id="max-label">${money(maxPrice)}</span>
        <input id="max" type="range" min="${minPrice}" max="${maxPrice}" step="500" value="${maxPrice}" class="mt-4 w-full accent-[#b8944f]"></label>
      <button class="link-line text-[11px] uppercase tracking-[0.2em]" data-action="reset">Reset filters</button>
    </div>
  </div>
  <section class="wrap pb-16">
    <p id="result-count" class="py-5 text-xs uppercase tracking-[0.2em] text-ink/50" aria-live="polite"></p>
    <div id="results"></div>
  </section>`;
}
function updateShop() {
  const list = PRODUCTS.filter(x => (filters.cat === 'all' || x.category === filters.cat)
    && (filters.family === 'all' || x.family === filters.family) && x.price <= filters.max && matches(x, filters.q))
    .sort(sortFns[filters.sort]);
  document.getElementById('result-count').textContent = `${list.length} fragrance${list.length === 1 ? '' : 's'}`;
  document.getElementById('results').innerHTML = list.length ? Grid(list)
    : `<div class="py-20 text-center"><p class="h-display text-3xl">Nothing matches yet</p><p class="mt-3 text-ink/60">Try another note or clear the filters.</p><button class="btn-dark mt-8" data-action="reset">Reset filters</button></div>`;
  document.querySelectorAll('[data-action="cat"]').forEach(b => b.setAttribute('aria-pressed', b.dataset.value === filters.cat));
  observe();
}

/* ---------- Product ---------- */
const pdp = { id: '', ml: 100, qty: 1, i: 0 };
function Product(id) {
  const x = byId(id);
  if (!x) return NotFound();
  Object.assign(pdp, { id, ml: 100, qty: 1, i: 0 });
  const related = PRODUCTS.filter(y => y.id !== id && (y.category === x.category || y.family === x.family)).sort(sortFns.featured).slice(0, 4);
  const acc = (t, body, open) => `<details class="border-b border-ink/15" ${open ? 'open' : ''}><summary class="flex min-h-[56px] cursor-pointer list-none items-center justify-between text-[11px] uppercase tracking-[0.24em]">${t}<span class="plus text-xl transition-transform">+</span></summary><div class="pb-6 text-sm leading-7 text-ink/65">${body}</div></details>`;
  const labels = ['Bottle', 'Ingredients', 'Detail', 'With box'];
  return `
  <div class="wrap py-4 text-xs text-ink/50"><a href="#/" class="hover:text-ink">Home</a> / <a href="#/${x.category}" class="hover:text-ink">${CATS[x.category]}</a> / <span class="text-ink">${x.name}</span></div>
  <section class="wrap grid gap-8 pb-16 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
    <div class="flex min-w-0 flex-col-reverse gap-3 self-start md:flex-row lg:sticky lg:top-24">
      <div class="no-scrollbar flex gap-3 overflow-x-auto p-1 md:w-20 md:flex-col">${labels.map((l, i) => `
        <button class="thumb aspect-[4/5] w-[22%] shrink-0 overflow-hidden border border-transparent opacity-50 transition aria-pressed:border-gold aria-pressed:opacity-100 md:w-full" data-action="thumb" data-i="${i}" aria-pressed="${i === 0}" aria-label="Show ${l} image"><img src="${img(id, i + 1)}" alt="" class="h-full w-full object-cover"></button>`).join('')}</div>
      <div id="stage" class="relative aspect-[4/5] min-w-0 flex-1 touch-pan-y overflow-hidden bg-coal lg:cursor-zoom-in">
        <img id="main-img" src="${img(id, 1)}" alt="${x.name}, bottle view" class="h-full w-full object-cover transition-[opacity,transform] duration-500">
        <button class="icon-btn !absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-cream/80" data-action="slide" data-step="-1" aria-label="Previous image">${icon('left')}</button>
        <button class="icon-btn !absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-cream/80" data-action="slide" data-step="1" aria-label="Next image">${icon('right')}</button>
        <button class="absolute bottom-3 right-3 bg-cream/90 px-4 py-2 text-[10px] uppercase tracking-[0.2em]" data-action="lightbox">Enlarge</button>
      </div>
    </div>
    <div class="rise">
      <p class="eyebrow">${CATS[x.category]} · ${x.family}</p>
      <h1 class="h-display mt-3 text-5xl sm:text-6xl">${x.name}</h1>
      <p class="mt-3 font-display text-xl italic text-ink/60">${x.line}</p>
      <p id="pdp-price" class="mt-6 text-2xl font-normal">${money(x.price)}</p>
      <p class="mt-6 leading-8 text-ink/70">${x.description}</p>
      <p class="eyebrow mt-8">Size</p>
      <div class="mt-3 flex gap-2">${SIZES.map(s => `<button class="chip" data-action="size" data-ml="${s.ml}" aria-pressed="${s.ml === 100}">${s.ml} ml</button>`).join('')}</div>
      <div class="mt-6 flex gap-3">
        <div class="flex shrink-0 items-center border border-ink/25"><button class="h-12 w-11" data-action="pq" data-step="-1" aria-label="Decrease quantity">−</button><output id="pdp-qty" class="w-7 text-center text-sm">1</output><button class="h-12 w-11" data-action="pq" data-step="1" aria-label="Increase quantity">+</button></div>
        <button class="btn-dark flex-1 !px-3" data-action="pdp-add">Add to bag</button>
        ${heartBtn(id, '!h-12 !w-12 shrink-0 !rounded-none border border-ink/25 !bg-transparent')}
      </div>
      <button class="btn-gold mt-3 w-full !border-gold" data-action="buy">Buy it now</button>
      <div class="mt-10 grid grid-cols-3 border-y border-ink/15 py-6 text-center">${Object.entries(x.notes).map(([k, v]) => `<div class="px-2"><p class="eyebrow">${k}</p><p class="mt-2 font-display text-lg leading-snug">${v}</p></div>`).join('')}</div>
      <div class="mt-2">
        ${acc('How to wear', 'Spray on pulse points (wrists, neck, behind the ears) from about 15 cm. Let it settle without rubbing.', true)}
        ${acc('Delivery & returns', `Delivery is free over ${money(FREE_SHIPPING)}, otherwise ${money(SHIPPING_FEE)}. Unopened bottles can be returned within 14 days.`)}
        ${acc('Care', 'Keep the bottle capped, away from direct sunlight and heat.')}
      </div>
    </div>
  </section>
  <div class="buybar fixed inset-x-0 bottom-16 z-30 flex items-center gap-3 border-t border-ink/10 bg-cream/95 px-5 py-3 backdrop-blur lg:hidden">
    <div class="min-w-0 flex-1"><p class="truncate font-display text-lg leading-tight">${x.name}</p><p id="bar-price" class="text-xs">${money(x.price)} · 100 ml</p></div>
    <button class="btn-dark !min-h-[44px] !px-6" data-action="pdp-add">Add to bag</button></div>
  <section class="bg-cream py-20"><div class="wrap">${SectionHead('You may also like', 'Related scents')}${Grid(related)}</div></section>`;
}

/* ---------- Cart ---------- */
function summaryHTML(t) {
  const row = (a, b, c = '') => `<div class="flex justify-between gap-4 ${c}"><span>${a}</span><span>${b}</span></div>`;
  return `${row('Subtotal', money(t.subtotal))}${t.discount ? row(`Discount (${Store.state.promo})`, '− ' + money(t.discount), 'text-bronze') : ''}
    ${row('Delivery', t.shipping ? money(t.shipping) : 'Free')}${t.gift ? row('Gift wrap', money(t.gift)) : ''}
    ${row('Total', money(t.total), 'border-t border-ink/15 pt-4 text-xl font-normal')}`;
}
function Cart() {
  const { cart, gift, promo } = Store.state;
  const t = Store.totals();
  const left = FREE_SHIPPING - (t.subtotal - t.discount);
  return `<section class="wrap py-10 sm:py-16">
    <h1 class="h-display text-5xl sm:text-6xl">Your Bag</h1>
    ${!cart.length ? Empty('Your bag is empty', 'Your next signature scent is waiting.') : `
    <div class="mt-8 grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
      <div>
        <p class="text-sm">${left > 0 ? `Add <b class="font-medium">${money(left)}</b> more for free delivery.` : 'You have free delivery.'}</p>
        <div class="mt-2 h-px bg-ink/10"><div class="h-px bg-gold transition-all duration-700" style="width:${Math.min(100, (t.subtotal - t.discount) / FREE_SHIPPING * 100)}%"></div></div>
        <ul class="mt-4">${cart.map(i => { const x = byId(i.id); return `
          <li class="flex gap-4 border-b border-ink/10 py-6 sm:gap-6">
            <a href="#/product/${x.id}" class="w-24 shrink-0 sm:w-32"><img src="${img(x.id)}" alt="${x.name}" class="aspect-[4/5] w-full object-cover"></a>
            <div class="flex min-w-0 flex-1 flex-col">
              <div class="flex flex-col justify-between gap-1 sm:flex-row"><div><h2 class="font-display text-2xl leading-tight"><a href="#/product/${x.id}">${x.name}</a></h2><p class="text-xs text-ink/50">Eau de Parfum · ${i.ml} ml</p></div>
                <p class="font-normal">${money(priceFor(x, i.ml) * i.qty)}</p></div>
              <div class="mt-auto flex flex-wrap items-center gap-x-6 gap-y-2 pt-3">
                <div class="flex items-center border border-ink/20">
                  <button class="h-10 w-10 disabled:opacity-25" data-action="cq" data-id="${x.id}" data-ml="${i.ml}" data-step="-1" ${i.qty <= 1 ? 'disabled' : ''} aria-label="Decrease quantity of ${x.name}">−</button>
                  <span class="w-6 text-center text-sm">${i.qty}</span>
                  <button class="h-10 w-10 disabled:opacity-25" data-action="cq" data-id="${x.id}" data-ml="${i.ml}" data-step="1" ${i.qty >= 10 ? 'disabled' : ''} aria-label="Increase quantity of ${x.name}">+</button></div>
                <button class="link-line text-xs uppercase tracking-widest text-ink/60" data-action="remove" data-id="${x.id}" data-ml="${i.ml}">Remove</button>
              </div></div></li>`; }).join('')}</ul>
        <a href="#/shop" class="link-line mt-6 inline-block text-[11px] uppercase tracking-[0.24em]">Continue shopping</a>
      </div>
      <aside class="self-start bg-cream p-6 sm:p-8 lg:sticky lg:top-28">
        <h2 class="font-display text-3xl">Summary</h2>
        <label class="mt-6 flex cursor-pointer items-center gap-3 text-sm"><input type="checkbox" id="gift" class="h-4 w-4 accent-[#b8944f]" ${gift ? 'checked' : ''}> Signature gift wrap (${money(GIFT_WRAP_FEE)})</label>
        ${promo ? `<p class="mt-5 flex justify-between text-sm">Code <b class="font-medium">${promo}</b> applied <button class="underline" data-action="unpromo">Remove</button></p>`
          : `<form data-form="promo" class="mt-4 flex items-end gap-3"><input name="code" class="field" placeholder="Promo code" aria-label="Promo code" required><button class="btn-line !px-5">Apply</button></form>`}
        <div class="mt-6 space-y-3 text-sm">${summaryHTML(t)}</div>
        <button class="btn-dark mt-6 w-full" data-action="checkout">Checkout</button>
      </aside>
    </div>`}
  </section>`;
}

function Wishlist() {
  const list = Store.state.wish.map(byId);
  return `<section class="wrap min-h-[60vh] py-10 sm:py-16"><h1 class="h-display text-5xl sm:text-6xl">Wishlist</h1>
    ${list.length ? `<div class="my-8 flex flex-wrap items-center justify-between gap-4"><p class="text-xs uppercase tracking-[0.2em] text-ink/50">${list.length} saved</p><button class="btn-line" data-action="add-all">Add all to bag</button></div>${Grid(list)}`
      : Empty('No favourites yet', 'Tap the heart on any fragrance to keep it here.')}</section>`;
}

/* ---------- About / Contact ---------- */
function About() {
  return `${PageHero('images/atelier.jpg', 'The maison', 'About OUDÉ', 'Perfume as a quiet form of memory.')}
  <section class="wrap reveal py-20 text-center sm:py-28"><p class="eyebrow">Our philosophy</p>
    <p class="h-display mx-auto mt-6 max-w-4xl text-3xl sm:text-5xl">A fragrance should arrive softly and <em class="text-bronze">be remembered</em> for a long time.</p>
    <p class="mx-auto mt-8 max-w-2xl leading-8 text-ink/65">OUDÉ begins with the materials of the East, oud, saffron, rose and amber, and composes them with a modern, restrained hand. Every bottle is designed to sit beautifully on a dresser and wear beautifully on skin.</p></section>
  <section class="grid bg-ink text-ivory lg:grid-cols-2">
    <img src="images/noir-oud-4.jpg" alt="Noir Oud with its presentation box" loading="lazy" class="h-full max-h-[720px] w-full object-cover">
    <div class="flex flex-col justify-center px-6 py-16 sm:px-14 lg:px-20">${[['01', 'Compose', 'Each scent is built in three movements: a bright opening, a full heart and a lasting base.'], ['02', 'Refine', 'We edit until every note has a reason to be there.'], ['03', 'Present', 'Weighted glass, gold-toned details and a box worth keeping.']].map(([n, t, d]) => `<div class="reveal flex gap-6 border-b border-ivory/15 py-8"><span class="font-display text-3xl text-gold">${n}</span><div><h3 class="font-display text-3xl">${t}</h3><p class="mt-2 leading-7 text-ivory/65">${d}</p></div></div>`).join('')}
      <a href="#/shop" class="btn-gold mt-10 self-start">Explore the library</a></div></section>`;
}
function Contact() {
  const f = (label, name, type = 'text', extra = '') => `<label class="block text-[11px] uppercase tracking-[0.2em]">${label}<input class="field normal-case tracking-normal" type="${type}" name="${name}" required ${extra}></label>`;
  return `${PageHero('images/unisex.jpg', 'Client care', 'Contact', 'Questions about a scent, an order or a gift? Write to us.', 'center 60%')}
  <section class="wrap grid gap-14 py-16 sm:py-24 lg:grid-cols-[1.4fr_1fr]">
    <form data-form="contact" class="space-y-6">
      <h2 class="h-display text-4xl">Send a message</h2>
      <div class="grid gap-6 sm:grid-cols-2">${f('Full name', 'name', 'text', 'autocomplete="name"')}${f('Email', 'email', 'email', 'autocomplete="email"')}</div>
      <label class="block text-[11px] uppercase tracking-[0.2em]">Subject<select class="field normal-case tracking-normal" name="subject"><option>Fragrance advice</option><option>My order</option><option>Gifting</option><option>Other</option></select></label>
      <label class="block text-[11px] uppercase tracking-[0.2em]">Message<textarea class="field normal-case tracking-normal" name="message" rows="5" minlength="10" required></textarea></label>
      <button class="btn-dark w-full sm:w-auto">Send message</button>
      <p id="form-status" class="text-sm text-bronze" role="status"></p>
    </form>
    <div>
      <div class="bg-ink p-8 text-ivory sm:p-10">${[['Email', 'care@oude.example'], ['Hours', 'Monday to Saturday, 11am – 8pm'], ['Boutique', 'Add your boutique address here']].map(([k, v]) => `<p class="eyebrow !text-gold">${k}</p><p class="mb-7 mt-2 font-display text-2xl last:mb-0">${v}</p>`).join('')}</div>
      <h3 class="mt-10 font-display text-3xl">Questions</h3>
      ${[['Which size should I choose?', 'Start with 50 ml if the scent is new to you; choose 100 ml for a signature.'], ['Can I order a gift?', 'Yes. Tick “Signature gift wrap” in your bag.'], ['How long is delivery?', 'This is a demo store, so set your real delivery times here.']].map(([q, a]) => `<details class="border-b border-ink/15"><summary class="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4">${q}<span class="plus text-xl transition-transform">+</span></summary><p class="pb-5 text-sm leading-7 text-ink/65">${a}</p></details>`).join('')}
    </div>
  </section>`;
}
function NotFound() { return `<section class="wrap min-h-[60vh]">${Empty('Page not found', 'This page has evaporated.')}</section>`; }
