// One living line: it lies flat, bends into an animal and, where it cycles, keeps turning into the next one.
// A scene is <g data-line='[["cat",168]]' data-y data-s>, drawn in full by the HTML for no-JS and reduced motion.
const ANIMALS = {"dog":{"d":"M40,214 L60,214 C95,214 128,215 148,211 C164,208 163,201 158,190 C153,178 151,165 151,152 C151,140 153,128 160,112 C140,100 116,118 118,152 C120,182 144,182 151,152 C151,140 153,128 160,112 C170,88 194,72 232,72 C270,72 294,88 304,112 C311,128 313,140 313,152 C320,182 344,182 346,152 C348,118 324,100 304,112 C311,128 313,140 313,152 C313,178 305,196 292,208 C272,226 244,232 224,230 C196,228 194,196 222,194 C248,192 250,166 226,164 C204,164 202,184 222,194 C240,204 275,214 320,214 L330,214","eyes":[[196.0,138.0],[262.0,138.0]]},"cat":{"d":"M40,214 C69.7,214.0 98.0,215.7 118,214 C138.0,212.3 155.3,210.3 160,204 C164.7,197.7 148.3,187.0 146,176 C143.7,165.0 145.0,150.0 146,138 C147.0,126.0 151.3,118.0 152,104 C152.7,90.0 150,70 149,58 C148.6,51 152,50 157,54.5 C163,60 168.3,68.7 176,74 C183.7,79.3 186.7,85.3 196,86 C205.3,86.7 220.0,78.0 232,78 C244.0,78.0 258.7,86.7 268,86 C277.3,85.3 280.3,79.3 288,74 C295.7,68.7 301,60 307,54.5 C312,50 315.4,51 315,58 C314,70 311.3,90.0 312,104 C312.7,118.0 317.0,126.0 318,138 C319.0,150.0 321.0,165.0 318,176 C315.0,187.0 309.0,196.0 300,204 C291.0,212.0 275.3,220.0 264,224 C252.7,228.0 240.7,229.3 232,228 C223.3,226.7 214.7,221.0 212,216 C209.3,211.0 212.7,202.3 216,198 C219.3,193.7 227.0,192.7 232,190 C237.0,187.3 246.0,184.3 246,182 C246.0,179.7 236.7,176.0 232,176 C227.3,176.0 218.0,179.7 218,182 C218.0,184.3 227.0,186.3 232,190 C237.0,193.7 238.3,199.7 248,204 C257.7,208.3 276.3,214.3 290,216 C303.7,217.7 316.7,214.3 330,214","eyes":[[204.0,150.0],[260.0,150.0]]},"rabbit":{"d":"M40,214 C71.0,214.0 103.3,215.3 126,214 C148.7,212.7 169.3,212.0 176,206 C182.7,200.0 166.0,188.7 166,178 C166.0,167.3 170.7,152.3 176,142 C181.3,131.7 196.0,129.0 198,116 C200.0,103.0 188.7,79.3 188,64 C187.3,48.7 190.7,32.3 194,24 C197.3,15.7 203.7,13.0 208,14 C212.3,15.0 218.0,20.3 220,30 C222.0,39.7 219.3,59.3 220,72 C220.7,84.7 222.0,101.0 224,106 C226.0,111.0 229.3,102.0 232,102 C234.7,102.0 238.0,111.0 240,106 C242.0,101.0 243.3,84.7 244,72 C244.7,59.3 242.0,39.7 244,30 C246.0,20.3 251.7,15.0 256,14 C260.3,13.0 266.7,15.7 270,24 C273.3,32.3 276.7,48.7 276,64 C275.3,79.3 264.0,103.0 266,116 C268.0,129.0 282.7,131.7 288,142 C293.3,152.3 298.0,167.3 298,178 C298.0,188.7 294.3,198.0 288,206 C281.7,214.0 269.3,222.0 260,226 C250.7,230.0 240.0,231.0 232,230 C224.0,229.0 214.7,224.3 212,220 C209.3,215.7 212.7,208.0 216,204 C219.3,200.0 227.0,199.0 232,196 C237.0,193.0 246.0,189.0 246,186 C246.0,183.0 236.7,178.0 232,178 C227.3,178.0 218.0,183.0 218,186 C218.0,189.0 226.7,192.3 232,196 C237.3,199.7 240.0,204.7 250,208 C260.0,211.3 278.7,215.0 292,216 C305.3,217.0 317.0,214.3 330,214","eyes":[[210.0,156.0],[254.0,156.0]]},"bird":{"d":"M40,214 C71.0,214.0 103.7,215.0 126,214 C148.3,213.0 169.0,214.0 174,208 C179.0,202.0 158.7,189.7 156,178 C153.3,166.3 153.7,150.0 158,138 C162.3,126.0 173.0,114.0 182,106 C191.0,98.0 205.0,93.7 212,90 C219.0,86.3 222.7,89.0 224,84 C225.3,79.0 218.7,61.0 220,60 C221.3,59.0 228.7,79.0 232,78 C235.3,77.0 238.0,53.3 240,54 C242.0,54.7 242.0,76.0 244,82 C246.0,88.0 245.7,86.0 252,90 C258.3,94.0 273.0,98.0 282,106 C291.0,114.0 301.7,126.0 306,138 C310.3,150.0 310.7,166.3 308,178 C305.3,189.7 298.0,200.7 290,208 C282.0,215.3 269.7,219.0 260,222 C250.3,225.0 240.3,227.0 232,226 C223.7,225.0 212.7,220.3 210,216 C207.3,211.7 212.3,204.3 216,200 C219.7,195.7 226.3,194.7 232,190 C237.7,185.3 250.0,177.0 250,172 C250.0,167.0 238.0,160.0 232,160 C226.0,160.0 214.0,167.0 214,172 C214.0,177.0 226.3,184.7 232,190 C237.7,195.3 238.7,199.7 248,204 C257.3,208.3 274.3,214.3 288,216 C301.7,217.7 316.3,214.3 330,214","eyes":[[210.0,138.0],[254.0,138.0]]},"reptile":{"d":"M40,214 C66.0,214.0 83.7,215.3 96,214 C108.3,212.7 109.0,209.7 114,206 C119.0,202.3 123.3,200.0 126,192 C128.7,184.0 125.0,170.0 130,158 C135.0,146.0 143.7,129.7 156,120 C168.3,110.3 188.0,100.0 204,100 C220.0,100.0 240.0,110.3 252,120 C264.0,129.7 271.3,147.0 276,158 C280.7,169.0 277.3,183.7 280,186 C282.7,188.3 288.7,177.3 292,172 C295.3,166.7 295.7,158.7 300,154 C304.3,149.3 312.0,144.3 318,144 C324.0,143.7 332.3,148.0 336,152 C339.7,156.0 341.7,163.3 340,168 C338.3,172.7 332.0,177.0 326,180 C320.0,183.0 310.0,183.3 304,186 C298.0,188.7 292.7,191.7 290,196 C287.3,200.3 291.0,209.0 288,212 C285.0,215.0 275.3,216.3 272,214 C268.7,211.7 275.0,200.0 268,198 C261.0,196.0 245.3,201.3 230,202 C214.7,202.7 189.0,202.7 176,202 C163.0,201.3 156.7,196.3 152,198 C147.3,199.7 151.3,209.3 148,212 C144.7,214.7 135.0,216.0 132,214 C129.0,212.0 127.0,203.0 130,200 C133.0,197.0 138.3,193.3 150,196 C161.7,198.7 176.7,212.3 200,216 C223.3,219.7 268.3,218.3 290,218 C311.7,217.7 316.7,214.7 330,214","eyes":[[318.0,160.0],[318.0,160.0]]}};
const ORDER = ['dog', 'cat', 'rabbit', 'bird', 'reptile'];
const POINTS = 340;
const RISE = 850;
const TURN = 750;
const PERIOD = 3000;
const BLINK_AT = 1500;
const NS = 'http://www.w3.org/2000/svg';

const clamp01 = (v) => Math.min(1, Math.max(0, v));
const smooth = (t) => t * t * (3 - 2 * t);
const springy = (t) => 1 + 1.9 * (t - 1) ** 3 + 0.9 * (t - 1) ** 2;

const FLAT = { points: new Float32Array(POINTS * 2), eyes: [232, -2, 232, -2], open: 0 };
for (let i = 0; i < POINTS; i++) FLAT.points[i * 2] = 40 + (290 * i) / (POINTS - 1);

const shapes = {};
const shapeOf = (name) => {
  if (shapes[name]) return shapes[name];
  const probe = document.createElementNS(NS, 'path');
  probe.setAttribute('d', ANIMALS[name].d);
  const length = probe.getTotalLength();
  const points = new Float32Array(POINTS * 2);
  for (let i = 0; i < POINTS; i++) {
    const p = probe.getPointAtLength((length * i) / (POINTS - 1));
    points[i * 2] = p.x;
    points[i * 2 + 1] = p.y - 214;
  }
  const [a, b = a] = ANIMALS[name].eyes;
  return (shapes[name] = { points, eyes: [a[0], a[1] - 214, b[0], b[1] - 214], open: 1 });
};

// The bend travels along the line, so each point starts slightly after the one before it.
const blend = (from, to, t, ease) => {
  if (t <= 0) return from;
  if (t >= 1) return to;
  const wave = 0.35;
  const points = new Float32Array(POINTS * 2);
  for (let i = 0; i < POINTS; i++) {
    const k = ease(clamp01(t * (1 + wave) - (i / POINTS) * wave));
    points[i * 2] = from.points[i * 2] + (to.points[i * 2] - from.points[i * 2]) * k;
    points[i * 2 + 1] = from.points[i * 2 + 1] + (to.points[i * 2 + 1] - from.points[i * 2 + 1]) * k;
  }
  const k = smooth(t);
  return { points, eyes: from.eyes.map((v, i) => v + (to.eyes[i] - v) * k), open: from.open + (to.open - from.open) * k };
};

const trace = (shape, x, y, s) => {
  const p = shape.points;
  const X = (i) => ((p[i * 2] - 232) * s + x).toFixed(1);
  const Y = (i) => (p[i * 2 + 1] * s + y).toFixed(1);
  let d = `L${X(0)},${Y(0)}`;
  for (let i = 1; i < POINTS - 1; i++) {
    d += `Q${X(i)},${Y(i)} ${((+X(i) + +X(i + 1)) / 2).toFixed(1)},${((+Y(i) + +Y(i + 1)) / 2).toFixed(1)}`;
  }
  return `${d}L${X(POINTS - 1)},${Y(POINTS - 1)}`;
};

const scene = (group) => {
  const items = JSON.parse(group.dataset.line);
  const y = +group.dataset.y;
  const s = +group.dataset.s;
  const cycle = group.dataset.cycle;
  const asleep = 'sleep' in group.dataset;
  const path = group.querySelector('path');
  const marks = [...group.querySelectorAll('[data-eyes]')];
  const label = cycle && group.closest('section')?.querySelectorAll('[data-animal]');
  let began = 0;
  let current = '';

  const eyes = asleep ? null : items.map((_, k) => {
    marks[k].replaceChildren();
    marks[k].removeAttribute('transform');
    return [0, 1].map(() => {
      const eye = document.createElementNS(NS, 'ellipse');
      eye.setAttribute('fill', 'currentColor');
      eye.setAttribute('stroke', 'none');
      marks[k].append(eye);
      return eye;
    });
  });

  const cycling = (now) => {
    const time = cycle === 'clock' ? Date.now() : Math.max(0, now - began);
    const index = Math.floor(time / PERIOD) % ORDER.length;
    const phase = time % PERIOD;
    const turning = clamp01((phase - (PERIOD - TURN)) / TURN);
    const next = (index + 1) % ORDER.length;
    const name = ORDER[turning > 0.5 ? next : index];
    if (name !== current) {
      current = name;
      label?.forEach((word) => word.classList.toggle('on', word.dataset.animal === name));
    }
    return { shape: blend(shapeOf(ORDER[index]), shapeOf(ORDER[next]), turning, smooth), blink: Math.abs(phase - BLINK_AT) < 70 };
  };

  const draw = (now) => {
    let d = `M-6000,${y}`;
    let settled = !cycle;
    items.forEach(([name, x], k) => {
      const up = clamp01((now - began - k * 110) / RISE);
      if (up < 1) settled = false;
      const { shape: target, blink } = cycle ? cycling(now) : { shape: shapeOf(name), blink: false };
      const shape = blend(FLAT, target, up, springy);
      d += trace(shape, x, y, s);
      if (asleep) {
        marks[k].style.opacity = clamp01((up - 0.75) * 4);
        return;
      }
      eyes[k].forEach((eye, i) => {
        const r = 4.4 * s * shape.open;
        eye.setAttribute('cx', (shape.eyes[i * 2] - 232) * s + x);
        eye.setAttribute('cy', shape.eyes[i * 2 + 1] * s + y);
        eye.setAttribute('rx', r);
        eye.setAttribute('ry', blink ? r * 0.12 : r);
      });
    });
    path.setAttribute('d', `${d}L8000,${y}`);
    return settled;
  };

  return {
    group,
    draw,
    lieFlat() { began = Infinity; draw(0); },
    begin(now, standing) { if (began === Infinity) began = standing ? now - RISE * 2 : now; },
  };
};

const lines = document.querySelectorAll('[data-line]');
if (lines.length && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const KEY = 'line-left-at';
  const read = () => { try { return +sessionStorage.getItem(KEY); } catch { return 0; } };
  const arrivedFromLine = document.querySelector('.band') && Date.now() - read() < 4000;
  if (document.querySelector('.band')) addEventListener('pagehide', () => { try { sessionStorage.setItem(KEY, Date.now()); } catch {} });

  const running = new Set();
  let ticking = false;
  const tick = (now) => {
    for (const s of running) if (s.draw(now)) running.delete(s);
    ticking = running.size > 0;
    if (ticking) requestAnimationFrame(tick);
  };
  const run = (s) => {
    running.add(s);
    if (!ticking) { ticking = true; requestAnimationFrame(tick); }
  };

  const scenes = new Map();
  const watch = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const s = scenes.get(entry.target);
      if (!entry.isIntersecting) {
        if (s.group.dataset.cycle) running.delete(s);
        continue;
      }
      s.begin(performance.now(), arrivedFromLine);
      run(s);
    }
  }, { threshold: 0.25 });
  for (const group of lines) {
    const s = scene(group);
    s.lieFlat();
    if (arrivedFromLine) { s.begin(performance.now(), true); s.draw(performance.now()); }
    const box = group.closest('[data-stage]') ?? group.closest('svg');
    scenes.set(box, s);
    watch.observe(box);
  }
}
document.documentElement.classList.add('line-ready');
