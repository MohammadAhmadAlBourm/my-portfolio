// Plays a one-time animation when a [data-animate] element scrolls into view.
// Without JavaScript, or with reduced motion, elements simply show their final state.
export function initAnimations() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver((entries) => {
        for (const { isIntersecting, target } of entries) {
            if (!isIntersecting) continue;
            target.classList.replace('is-waiting', 'is-playing');
            observer.unobserve(target);
        }
    }, { threshold: 0.35 });

    for (const element of document.querySelectorAll('[data-animate]')) {
        const isBelowView = element.getBoundingClientRect().top > window.innerHeight;
        if (!isBelowView) continue;
        element.classList.add('is-waiting');
        observer.observe(element);
    }
}
