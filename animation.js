document.addEventListener('DOMContentLoaded', () => {
    const animateValue = (obj, start, end, duration) => {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            obj.innerHTML = Math.floor(progress * (end - start) + start) + (obj.getAttribute('data-target').includes('+') ? '+' : ''); // Tambahkan '+' jika ada
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }

    const statElements = document.querySelectorAll('.why-shop-us .text-4xl.font-bold');
    const statsSection = document.querySelector('.why-shop-us');
    let statsAnimated = false; // Flag to prevent re-animation on scroll

    const statObserverOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.5 // Trigger saat 50% dari bagian terlihat
    };

    const statObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !statsAnimated) {
                statElements.forEach(element => {
                    const targetValue = parseInt(element.getAttribute('data-target'));
                    animateValue(element, 0, targetValue, 2000); // Animasi dari 0 ke nilai target dalam 2 detik
                });
                statsAnimated = true; // Set flag to true
                observer.unobserve(entry.target); // Hentikan observasi setelah animasi
            }
        });
    }, statObserverOptions);

    if (statsSection) {
        statObserver.observe(statsSection);
    }
});