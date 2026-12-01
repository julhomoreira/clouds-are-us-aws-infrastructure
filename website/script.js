// Clouds-Are-Us: minimal progressive enhancement.
// The site works without this file; it only adds the mobile menu and a header shadow on scroll.

(function () {
    const header = document.querySelector('.site-header');
    const toggle = document.querySelector('.nav-toggle');
    const nav = document.getElementById('site-nav');

    // Mobile menu: open/close the navigation and keep aria-expanded in sync.
    if (toggle && nav) {
        toggle.addEventListener('click', function () {
            const isOpen = nav.classList.toggle('is-open');
            toggle.setAttribute('aria-expanded', String(isOpen));
        });

        // Close the menu after a link is chosen so the target section is visible.
        nav.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                nav.classList.remove('is-open');
                toggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // Add a subtle shadow to the header once the page has been scrolled.
    if (header) {
        const onScroll = function () {
            header.classList.toggle('is-scrolled', window.scrollY > 10);
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }
})();
