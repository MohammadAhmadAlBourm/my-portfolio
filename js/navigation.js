const DESKTOP = '(min-width: 62.5rem)';

export function initNavigation() {
    initHeader();
    initMenu();
    initActiveSection();
}

function initHeader() {
    const header = document.querySelector('[data-header]');
    const update = () => header.classList.toggle('is-scrolled', window.scrollY > 8);

    window.addEventListener('scroll', update, { passive: true });
    update();
}

// <dialog> provides the focus trap, Escape to close, and focus return.
function initMenu() {
    const menu = document.querySelector('[data-menu]');

    document.querySelector('[data-menu-open]').addEventListener('click', () => menu.showModal());
    document.querySelector('[data-menu-close]').addEventListener('click', () => menu.close());
    menu.addEventListener('click', (event) => {
        if (event.target.closest('a')) menu.close();
    });
    window.matchMedia(DESKTOP).addEventListener('change', (event) => {
        if (event.matches) menu.close();
    });
}

function initActiveSection() {
    const nav = document.querySelector('[data-nav]');
    const marker = document.querySelector('[data-nav-marker]');
    const links = [...document.querySelectorAll('[data-nav] a, [data-menu] a')];
    const sections = document.querySelectorAll('main > section[id]');
    let current = null;

    const placeMarker = () => {
        const link = links.find((a) => nav.contains(a) && a.hash === `#${current}`);
        marker.classList.toggle('is-visible', Boolean(link));
        if (!link) return;

        const x = link.getBoundingClientRect().left - nav.getBoundingClientRect().left
            + (link.offsetWidth - marker.offsetWidth) / 2;
        marker.style.setProperty('--marker-x', `${x}px`);
    };

    const setCurrent = (id) => {
        current = id;
        for (const link of links) {
            if (link.hash === `#${id}`) link.setAttribute('aria-current', 'true');
            else link.removeAttribute('aria-current');
        }
        placeMarker();
    };

    // A section is current while it crosses a thin band just above mid-screen.
    const observer = new IntersectionObserver((entries) => {
        const entering = entries.find((entry) => entry.isIntersecting);
        if (entering) setCurrent(entering.target.id);
    }, { rootMargin: '-40% 0px -59% 0px' });

    sections.forEach((section) => observer.observe(section));
    window.addEventListener('resize', placeMarker);
    document.fonts?.ready.then(placeMarker);
}
