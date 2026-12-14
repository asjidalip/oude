/* Cart + wishlist state, saved in the browser when storage is available. */
const Store = (() => {
  const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode */ } };
  const state = {
    cart: load('oude_cart', []).filter(i => byId(i.id) && SIZES.some(s => s.ml === i.ml) && i.qty > 0),
    wish: load('oude_wish', []).filter(id => byId(id)),
    promo: load('oude_promo', ''),
    gift: load('oude_gift', false),
  };
  const commit = () => {
    save('oude_cart', state.cart); save('oude_wish', state.wish);
    save('oude_promo', state.promo); save('oude_gift', state.gift);
    document.dispatchEvent(new CustomEvent('store:change'));
  };
  const find = (id, ml) => state.cart.find(i => i.id === id && i.ml === ml);
  return {
    state,
    add(id, ml = 100, qty = 1) {
      const it = find(id, ml);
      if (it) it.qty = Math.min(10, it.qty + qty); else state.cart.push({ id, ml, qty: Math.min(10, qty) });
      commit();
    },
    setQty(id, ml, qty) { const it = find(id, ml); if (it) { it.qty = Math.max(1, Math.min(10, qty)); commit(); } },
    remove(id, ml) { state.cart = state.cart.filter(i => !(i.id === id && i.ml === ml)); commit(); },
    clear() { state.cart = []; state.promo = ''; state.gift = false; commit(); },
    toggleWish(id) {
      const has = state.wish.includes(id);
      state.wish = has ? state.wish.filter(x => x !== id) : [...state.wish, id];
      commit(); return !has;
    },
    applyPromo(code) { const c = code.trim().toUpperCase(); if (!PROMOS[c]) return false; state.promo = c; commit(); return true; },
    removePromo() { state.promo = ''; commit(); },
    setGift(v) { state.gift = v; commit(); },
    count: () => state.cart.reduce((n, i) => n + i.qty, 0),
    totals() {
      const subtotal = state.cart.reduce((n, i) => n + priceFor(byId(i.id), i.ml) * i.qty, 0);
      const discount = Math.round(subtotal * (PROMOS[state.promo] || 0));
      const shipping = !subtotal || subtotal - discount >= FREE_SHIPPING ? 0 : SHIPPING_FEE;
      const gift = state.gift && subtotal ? GIFT_WRAP_FEE : 0;
      return { subtotal, discount, shipping, gift, total: subtotal - discount + shipping + gift };
    },
  };
})();
