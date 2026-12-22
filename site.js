const menu = document.getElementById('menu');
menu.addEventListener('click', (event) => { if (event.target.closest('a')) menu.hidePopover(); });
const topBar = document.getElementById('top');
const paintTopBar = () => topBar.classList.toggle('solid', scrollY > 40);
addEventListener('scroll', paintTopBar, { passive: true });
paintTopBar();
