// Switching between the legal pages replaces only their text, so the header, the line and the tabs never reload.
// Without this script the tabs are ordinary links.
const tabs = document.querySelector('.legal-tabs');
const tabLinks = [...tabs.querySelectorAll('a')];
const PARTS = ['.page-heading', '.document-layout, .contents', 'footer .languages'];
const HEAD = 'meta[name="description"], link[rel="canonical"], link[rel="alternate"]';
const pages = new Map();
let shown = location.pathname;

const load = (path) => {
  if (!pages.has(path)) {
    const page = fetch(path).then((reply) => {
      if (!reply.ok) throw new Error(reply.status);
      return reply.text();
    });
    page.catch(() => pages.delete(path));
    pages.set(path, page);
  }
  return pages.get(path);
};

const placeTab = () => {
  const current = tabs.querySelector('[aria-current]');
  tabs.style.setProperty('--x', `${current.offsetLeft}px`);
  tabs.style.setProperty('--w', `${current.offsetWidth}px`);
  tabs.scrollTo({ left: current.offsetLeft - (tabs.clientWidth - current.offsetWidth) / 2 });
};

const markSection = () => {
  const links = [...document.querySelectorAll('.desktop-index a')];
  if (!links.length) return;
  const passed = links.findLastIndex((link) => document.querySelector(link.hash).getBoundingClientRect().top < 200);
  const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
  const here = atEnd ? links.length - 1 : Math.max(0, passed);
  const listed = document.querySelectorAll('.mobile-index a');
  links.forEach((link, i) => [link, listed[i]].forEach((entry) => entry.classList.toggle('here', i === here)));

  const label = document.querySelector('.mobile-index summary span');
  const reading = label.closest('.page-index').getBoundingClientRect().top <= topBar.offsetHeight + 1;
  label.textContent = reading ? links[here].textContent : label.dataset.title;
};

const labelIndex = () => {
  const summary = document.querySelector('.mobile-index summary');
  if (!summary) return;
  const label = document.createElement('span');
  label.dataset.title = label.textContent = summary.textContent;
  summary.replaceChildren(label);
};

const closeIndex = (target) => {
  const index = document.querySelector('.mobile-index[open]');
  if (index && (target.closest?.('.mobile-index a') || !index.contains(target))) index.open = false;
};

const fitBar = () => document.documentElement.style.setProperty('--bar', `${topBar.offsetHeight}px`);

const show = async (url, top) => {
  shown = url.pathname;
  let next;
  try {
    next = new DOMParser().parseFromString(await load(url.pathname), 'text/html');
  } catch {
    location.assign(url);
    return;
  }
  if (shown !== url.pathname) return;
  for (const part of PARTS) document.querySelector(part).replaceWith(next.querySelector(part));
  document.querySelectorAll(HEAD).forEach((tag) => tag.remove());
  document.head.append(...next.querySelectorAll(HEAD));
  document.title = next.title;
  for (const link of tabLinks) {
    if (link.pathname === shown) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  placeTab();
  const target = url.hash && document.querySelector(url.hash);
  if (target && top === undefined) target.scrollIntoView({ behavior: 'instant' });
  else scrollTo({ top: top ?? 0, behavior: 'instant' });
  labelIndex();
  document.querySelector('main').focus({ preventScroll: true });
  markSection();
};

const legalLink = (event) => {
  const link = event.target.closest?.('a[href]');
  return link && link.origin === location.origin && tabLinks.some((tab) => tab.pathname === link.pathname) ? link : null;
};

addEventListener('click', (event) => {
  closeIndex(event.target);
  const link = legalLink(event);
  if (!link || link.pathname === shown || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  history.replaceState({ top: scrollY }, '');
  history.pushState(null, '', link.href);
  show(new URL(link.href));
});
addEventListener('popstate', (event) => {
  if (location.pathname !== shown) show(new URL(location.href), event.state?.top);
});
for (const type of ['pointerover', 'focusin']) {
  addEventListener(type, (event) => {
    const link = legalLink(event);
    if (link && link.pathname !== shown) load(link.pathname).catch(() => {});
  });
}
addEventListener('scroll', markSection, { passive: true });
addEventListener('resize', () => { placeTab(); fitBar(); });
addEventListener('keydown', (event) => {
  const index = event.key === 'Escape' && document.querySelector('.mobile-index[open]');
  if (!index) return;
  index.open = false;
  index.querySelector('summary').focus();
});
document.fonts.ready.then(placeTab);
placeTab();
tabs.classList.add('glide');
fitBar();
labelIndex();
markSection();
