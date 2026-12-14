/* Showpiece interactions: intro, gold dust, 360° bottle, card tilt, fly-to-bag. */
const Wow = (() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FRAMES = 36, frame = i => `images/360/${String(i).padStart(2, '0')}.jpg`;
  let cleanup = [];

  function intro() {
    let seen = false;
    try { seen = sessionStorage.getItem('oude_intro'); sessionStorage.setItem('oude_intro', '1'); } catch { /* ignore */ }
    if (calm || seen) return;
    const el = document.createElement('div');
    el.className = 'intro';
    el.innerHTML = `<div class="text-center"><p class="intro-word font-display text-6xl text-champagne sm:text-8xl" aria-label="OUDÉ">${[...'OUDÉ'].map((c, i) => `<span style="animation-delay:${i * 0.14}s">${c}</span>`).join('')}</p><div class="intro-line"></div><p class="intro-sub">Parfums</p></div>`;
    document.body.append(el);
    const done = () => { el.classList.add('out'); setTimeout(() => el.remove(), 900); };
    el.addEventListener('click', done); setTimeout(done, 1900);
  }

  function dust(canvas) {
    if (calm) return;
    const ctx = canvas.getContext('2d'); let w, h, raf, mx = 0, my = 0;
    const size = () => { w = canvas.width = canvas.offsetWidth; h = canvas.height = canvas.offsetHeight; };
    size();
    const dots = Array.from({ length: innerWidth < 640 ? 45 : 110 }, () => ({ x: Math.random(), y: Math.random(), r: Math.random() * 1.6 + 0.3, v: Math.random() * 0.0006 + 0.0002, p: Math.random() * 6.3 }));
    const move = e => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; const pic = canvas.parentElement.querySelector('picture'); if (pic && innerWidth >= 1024) pic.style.transform = `translate(${mx * -18}px, ${my * -12}px) scale(1.035)`; };
    const tick = t => {
      ctx.clearRect(0, 0, w, h);
      for (const d of dots) {
        d.y -= d.v; if (d.y < 0) d.y = 1;
        ctx.beginPath(); ctx.arc(d.x * w + Math.sin(t / 1800 + d.p) * 14 + mx * d.r * 30, d.y * h, d.r, 0, 6.3);
        ctx.fillStyle = `rgba(231,200,135,${0.25 + 0.45 * Math.abs(Math.sin(t / 900 + d.p))})`; ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    addEventListener('resize', size); addEventListener('pointermove', move);
    cleanup.push(() => { cancelAnimationFrame(raf); removeEventListener('resize', size); removeEventListener('pointermove', move); });
  }

  function spin(sec) {
    const view = sec.querySelector('#spin-img'), stage = sec.querySelector('#spin'), steps = [...sec.querySelectorAll('.step')];
    const bar = sec.querySelector('#spin-bar'), deg = sec.querySelector('#spin-deg');
    let base = 0, drag = 0, x0 = null, start = 0, cache;
    const show = () => {
      const i = ((Math.round(base + drag) % FRAMES) + FRAMES) % FRAMES;
      if (view.dataset.i !== String(i)) { view.dataset.i = i; view.src = frame(i); deg.textContent = `${i * 10}°`; }
    };
    // load all frames only when the section gets close
    const load = new IntersectionObserver(([e]) => { if (e.isIntersecting && !cache) cache = Array.from({ length: FRAMES }, (_, i) => Object.assign(new Image(), { src: frame(i) })); }, { rootMargin: '800px' });
    load.observe(sec);
    const scroll = () => {
      const r = sec.getBoundingClientRect(), p = Math.max(0, Math.min(1, -r.top / (r.height - innerHeight)));
      base = p * FRAMES; show(); bar.style.transform = `scaleX(${p})`;
      const n = Math.min(steps.length - 1, Math.floor(p * steps.length));
      steps.forEach((s, k) => s.classList.toggle('on', k === n));
    };
    stage.addEventListener('pointerdown', e => { x0 = e.clientX; start = drag; stage.setPointerCapture(e.pointerId); });
    stage.addEventListener('pointermove', e => { if (x0 !== null) { drag = start + (e.clientX - x0) / 9; show(); } });
    ['pointerup', 'pointercancel'].forEach(n => stage.addEventListener(n, () => x0 = null));
    stage.addEventListener('keydown', e => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); drag += e.key === 'ArrowLeft' ? -1 : 1; show(); } });
    addEventListener('scroll', scroll, { passive: true }); scroll();
    cleanup.push(() => { load.disconnect(); removeEventListener('scroll', scroll); });
  }

  // cards lean toward the pointer
  document.addEventListener('pointermove', e => {
    if (calm || e.pointerType !== 'mouse') return;
    const box = e.target.closest?.('.card > div:first-child');
    if (!box) return;
    const r = box.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    box.style.transform = `perspective(900px) rotateY(${x * 9}deg) rotateX(${y * -9}deg) translateY(-6px)`;
    box.style.setProperty('--gx', `${(x + 0.5) * 100}%`); box.style.setProperty('--gy', `${(y + 0.5) * 100}%`);
    box.onpointerleave = () => box.style.transform = '';
  });

  return {
    intro,
    fly(from, id) {
      const target = [...document.querySelectorAll('[data-count="cart"]')].map(c => c.closest('button')).find(b => b?.offsetParent);
      if (calm || !from || !target) return;
      const a = from.getBoundingClientRect(), b = target.getBoundingClientRect();
      const f = Object.assign(new Image(), { src: img(id), className: 'flyer' });
      f.style.left = `${a.left + a.width / 2 - 36}px`; f.style.top = `${a.top + a.height / 2 - 45}px`;
      document.body.append(f);
      const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
      f.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${dx * 0.5}px, ${dy * 0.5 - 90}px) scale(.9)`, opacity: 1, offset: 0.5 }, { transform: `translate(${dx}px, ${dy}px) scale(.12)`, opacity: 0.4 }], { duration: 750, easing: 'cubic-bezier(.4,0,.2,1)' }).onfinish = () => f.remove();
    },
    mount() {
      cleanup.forEach(f => f()); cleanup = [];
      const c = document.getElementById('dust'), s = document.getElementById('spin-section');
      if (c) dust(c);
      if (s) spin(s);
    },
  };
})();
