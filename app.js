/* dohvaća hamburger, izbornik i traku. desktop je sve šire od 1024px */
const hamburger = document.getElementById('hamburger');
const menu = document.getElementById('menu');
const header = document.querySelector('header');
const desktopQuery = window.matchMedia('(min-width: 1025px)');

let hideTimer;

/* otvara ili zatvara mobilni izbornik. na desktopu linkovi ostaju vidljivi, bez prekrivača i bez skrivanja logotipa */
function setMenu(open) {
    clearTimeout(hideTimer);

    if (desktopQuery.matches) {
        menu.hidden = false;
        menu.classList.remove('is-open');
        header.classList.remove('menu-open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        hamburger.setAttribute('aria-label', 'Otvori izbornik');
        return;
    }

    hamburger.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', String(open));
    hamburger.setAttribute('aria-label', open ? 'Zatvori izbornik' : 'Otvori izbornik');
    header.classList.toggle('menu-open', open);

    if (open) {
        menu.hidden = false;
        requestAnimationFrame(() => {
            requestAnimationFrame(() => menu.classList.add('is-open'));
        });
    } else {
        menu.classList.remove('is-open');
        hideTimer = setTimeout(() => {
            if (!menu.classList.contains('is-open') && !desktopQuery.matches) menu.hidden = true;
        }, 620);
    }
}

/* klik na hamburger i dalje samo uključuje ili isključuje izbornik */
hamburger.addEventListener('click', () => {
    setMenu(menu.hidden);
});

/* klik na link zatvara mobilni izbornik. na desktopu se ništa ne skriva */
menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => setMenu(false));
});

/* tipka escape zatvara mobilni izbornik */
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setMenu(false);
});

/* pri promjeni širine ekrana desktop dobiva obične linkove, a mobitel zatvoreni hamburger */
function syncLayout() {
    if (desktopQuery.matches) setMenu(false);
    else if (!menu.classList.contains('is-open')) {
        menu.hidden = true;
        header.classList.remove('menu-open');
    }
}

/* resize hvata promjenu širine i kad preglednik ne pošalje poseban signal za breakpoint */
desktopQuery.addEventListener('change', syncLayout);
window.addEventListener('resize', syncLayout);
syncLayout();
