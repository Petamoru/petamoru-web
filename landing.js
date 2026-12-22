const $ = (s, r = document) => r.querySelector(s),
  $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
if (calm) document.documentElement.classList.add('calm');
requestAnimationFrame(() => document.documentElement.classList.add('go'));

const seen = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        seen.unobserve(e.target);
        count(e.target);
      }
    }),
  { threshold: 0.3, rootMargin: '0px 0px -8% 0px' },
);
$$('[data-in],.rv').forEach((e) => seen.observe(e));

function count(tile) {
  const b = $('[data-count]', tile);
  if (!b || calm) return;
  const end = +b.dataset.count,
    t0 = performance.now();
  const step = (t) => {
    const k = clamp((t - t0) / 1500);
    b.textContent =
      Math.round(end * (1 - (1 - k) ** 3) * 10) / 10 === end
        ? end
        : String((end - 3 + 3 * (1 - (1 - k) ** 3)).toFixed(1)).replace('.', document.documentElement.lang === 'es' ? ',' : '.');
    k < 1 ? requestAnimationFrame(step) : (b.textContent = end);
  };
  requestAnimationFrame(step);
}

const head = $('#top'),
  story = $('.story'),
  state = $('.state'),
  words = $$('.w'),
  drift = $$('[data-drift]'),
  par = $$('[data-par]'),
  sides = $$('.trio .side'),
  bar = $('.prog i');
let queued = false;
function frame() {
  queued = false;
  const y = scrollY,
    vh = innerHeight;
  head.classList.toggle('solid', y > 40);
  if (calm) return;
  if (y < 1500) {
    par.forEach((e) => (e.style.transform = `translate3d(0,${y * e.dataset.par}px,0)`));
    const s = clamp(y / 700);
    sides.forEach((e, i) => e.style.setProperty('--open', s));
  }
  const r = state.getBoundingClientRect();
  if (r.bottom > -200 && r.top < vh) {
    const p = clamp((vh * 0.72 - r.top - r.height * 0.3) / (r.height * 0.42));
    words.forEach((w, i) => w.classList.toggle('on', p * words.length > i));
    drift.forEach((e) => (e.style.transform = `translate3d(0,${clamp((r.top - vh * 0.2) * -e.dataset.drift * 1.4, -90, 40)}px,0)`));
  }
  const s = story.getBoundingClientRect(),
    p = clamp(-s.top / (s.height - vh));
  story.dataset.step = p < 0.28 ? 0 : p < 0.62 ? 1 : 2;
  bar.style.transform = `scaleX(${p})`;
}
const ask = () => {
  if (!queued) {
    queued = true;
    requestAnimationFrame(frame);
  }
};
addEventListener('scroll', ask, { passive: true });
addEventListener('resize', ask);
frame();

const hours = $('.hours'),
  btn = $$('[data-go]');
const ends = () => {
  btn[0].disabled = hours.scrollLeft < 8;
  btn[1].disabled = hours.scrollLeft > hours.scrollWidth - hours.clientWidth - 8;
};
btn.forEach((b) =>
  b.addEventListener('click', () => hours.scrollBy({ left: b.dataset.go * ($('.hour').offsetWidth + 20), behavior: calm ? 'auto' : 'smooth' })),
);
hours.addEventListener('scroll', ends, { passive: true });
ends();
