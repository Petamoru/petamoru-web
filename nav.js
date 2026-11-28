const header = document.querySelector(".site-header");
const siteNav = header?.querySelector(".site-nav");
const tools = header?.querySelector(".header-tools");

if (header && siteNav && tools) {
  const spanish = document.documentElement.lang === "es";
  const text = spanish
    ? { menu: "Menú", close: "Cerrar menú", drawer: "Menú de navegación" }
    : { menu: "Menu", close: "Close menu", drawer: "Navigation menu" };

  const openButton = document.createElement("button");
  openButton.type = "button";
  openButton.className = "menu-button";
  openButton.setAttribute("aria-label", text.menu);
  openButton.setAttribute("aria-expanded", "false");
  openButton.setAttribute("aria-controls", "site-drawer");
  openButton.innerHTML =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
  tools.append(openButton);

  const drawer = document.createElement("dialog");
  drawer.id = "site-drawer";
  drawer.className = "drawer";
  drawer.setAttribute("aria-label", text.drawer);
  drawer.innerHTML = `
    <div class="drawer-scroller">
      <div class="drawer-sheet">
        <div class="drawer-top">
          <button type="button" class="drawer-close" aria-label="${text.close}" autofocus><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
        </div>
        <nav class="drawer-nav" aria-label="${siteNav.getAttribute("aria-label") ?? text.menu}"></nav>
        <div class="drawer-footer"></div>
      </div>
    </div>`;

  const drawerNav = drawer.querySelector(".drawer-nav");
  for (const link of siteNav.querySelectorAll("a")) drawerNav.append(link.cloneNode(true));
  const languages = header.querySelector(".languages");
  if (languages) drawer.querySelector(".drawer-footer").append(languages.cloneNode(true));
  const themeToggle = header.querySelector(".theme-toggle");
  if (themeToggle) drawer.querySelector(".drawer-footer").append(themeToggle.cloneNode(true));
  document.body.append(drawer);
  header.classList.add("has-drawer");

  const scroller = drawer.querySelector(".drawer-scroller");
  const sheet = drawer.querySelector(".drawer-sheet");
  const closedPosition = () => -scroller.offsetWidth;

  const openDrawer = async () => {
    drawer.showModal();
    scroller.scrollTo({ left: closedPosition(), behavior: "instant" });
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    scroller.scrollTo({ left: 0, behavior: "auto" });
  };

  const closeDrawer = () => scroller.scrollTo({ left: closedPosition(), behavior: "auto" });

  const visibleThreshold = 1 / innerWidth;
  new IntersectionObserver(
    (entries) => {
      const entry = entries.at(-1);
      if (entry.intersectionRatio < visibleThreshold) {
        drawer.close();
        openButton.setAttribute("aria-expanded", "false");
      }
      if (entry.intersectionRatio === 1) openButton.setAttribute("aria-expanded", "true");
    },
    { root: drawer, threshold: [visibleThreshold, 1] },
  ).observe(sheet);

  if (!CSS.supports("animation-timeline: scroll()")) {
    scroller.addEventListener("scroll", () => {
      const ratio = 1 - Math.abs(scroller.scrollLeft) / sheet.offsetWidth;
      drawer.style.setProperty("--drawer-backdrop", Math.max(0, Math.min(1, ratio)));
    });
  }

  openButton.addEventListener("click", openDrawer);
  drawer.querySelector(".drawer-close").addEventListener("click", closeDrawer);
  drawer.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      drawer.close();
      return;
    }
    if (!sheet.contains(event.target)) closeDrawer();
  });
  drawer.addEventListener("cancel", (event) => {
    if (!event.cancelable) return;
    event.preventDefault();
    closeDrawer();
  });
  matchMedia("(width >= 48rem)").addEventListener("change", (event) => {
    if (event.matches && drawer.open) drawer.close();
  });
}
