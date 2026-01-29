gsap.registerPlugin(ScrollTrigger);

// Sticky Nav Logic
window.addEventListener("scroll", function () {
    var nav = document.getElementById("navbar");
    if (window.scrollY > 50) {
        nav.classList.add("scrolled");
    } else {
        nav.classList.remove("scrolled");
    }
});

// Hero Entrance
const heroTl = gsap.timeline();
heroTl.from('.hero-banner', { scale: 0.95, opacity: 0, duration: 1.2, ease: 'power4.out' })
    .from('.hero-banner h1', { y: 40, opacity: 0, duration: 0.8, ease: 'power3.out' }, '-=0.8')
    .from('.hero-banner p', { y: 30, opacity: 0, duration: 0.8, ease: 'power3.out' }, '-=0.6')
    .from('.hero-banner .cta-group', { y: 20, opacity: 0, duration: 0.8, ease: 'power3.out' }, '-=0.6')
    .from('.quick-nav-item', { y: 30, opacity: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out' }, '-=0.4');

// General Section Headers
gsap.utils.toArray('.section-header').forEach(header => {
    gsap.from(header, {
        scrollTrigger: {
            trigger: header,
            start: 'top 85%'
        },
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    });
});

// Video Section
gsap.from('.video-container', {
    scrollTrigger: {
        trigger: '.video-section',
        start: 'top 80%'
    },
    scale: 0.9,
    opacity: 0,
    duration: 1.2,
    ease: 'power3.out'
});

gsap.to('.video-overlay-text', {
    scrollTrigger: {
        trigger: '.video-section',
        start: 'top 60%'
    },
    y: 0,
    opacity: 1,
    duration: 1,
    delay: 0.5,
    ease: 'power3.out'
});

// Feature Grids
gsap.from('.feature-item', {
    scrollTrigger: {
        trigger: '.feature-grid',
        start: 'top 75%'
    },
    y: 50,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2,
    ease: 'power3.out',
    onComplete: function () {
        gsap.set('.feature-item', { clearProps: 'transform' });
    }
});

// Split Sections
gsap.utils.toArray('.split-feature-section').forEach(section => {
    const visual = section.querySelector('.split-feature-visual');
    const content = section.querySelector('.split-feature-content');

    gsap.from(visual, {
        scrollTrigger: { trigger: section, start: 'top 70%' },
        x: -50, opacity: 0, duration: 1, ease: 'power3.out'
    });

    gsap.from(content, {
        scrollTrigger: { trigger: section, start: 'top 70%' },
        x: 50, opacity: 0, duration: 1, delay: 0.2, ease: 'power3.out'
    });
});
