// script.js
document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');

    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }

    const highlightNavLink = () => {
        const path = window.location.pathname;
        const navLinksMap = {
            '/index.html': ['nav-home', 'nav-home-mobile'],
            '/homepage.html': ['nav-categories', 'nav-categories-mobile'],
            '/cart.html': ['nav-cart', 'nav-cart-mobile'],
            '/login.html': ['nav-login', 'nav-login-mobile'],
            '/register.html': ['nav-register', 'nav-register-mobile'],
            '/profile.html': ['nav-profile', 'nav-profile-mobile']
        };

        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active-nav');
        });

        for (const [page, ids] of Object.entries(navLinksMap)) {
            if (path.endsWith(page)) {
                ids.forEach(id => {
                    const element = document.getElementById(id);
                    if (element) element.classList.add('active-nav');
                });
                break;
            }
        }
    };

    highlightNavLink();
});