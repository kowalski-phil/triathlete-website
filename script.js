/* ==========================================
   BRUTALIST TRIATHLETE — INTERACTIONS
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {

    // --- MOBILE NAV TOGGLE ---
    const toggle = document.querySelector('.nav__toggle');
    if (toggle) {
        toggle.addEventListener('click', () => {
            document.body.classList.toggle('nav-open');
        });

        // Close nav when link clicked
        document.querySelectorAll('.nav__links a').forEach(link => {
            link.addEventListener('click', () => {
                document.body.classList.remove('nav-open');
            });
        });
    }

    // --- SCROLL REVEAL ---
    const revealElements = () => {
        const targets = document.querySelectorAll(
            '.about__heading, .about__text-block, .about__image-placeholder, ' +
            '.discipline-card, .stats__title, .stats__table, ' +
            '.calendar__title, .calendar__item, ' +
            '.contact__title, .contact__form, .section-label'
        );

        targets.forEach(el => {
            if (!el.classList.contains('reveal')) {
                el.classList.add('reveal');
            }
        });

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('reveal--visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        targets.forEach(el => observer.observe(el));
    };

    revealElements();

    // --- COUNTER ANIMATION ---
    const counters = document.querySelectorAll('.hero__stat-number[data-count]');

    const animateCounter = (el) => {
        const target = parseFloat(el.dataset.count);
        const duration = 2000;
        const start = performance.now();
        const isDecimal = target % 1 !== 0;

        const step = (now) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = eased * target;

            if (isDecimal) {
                el.textContent = current.toFixed(1);
            } else {
                el.textContent = Math.floor(current);
            }

            if (progress < 1) {
                requestAnimationFrame(step);
            }
        };

        requestAnimationFrame(step);
    };

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(c => counterObserver.observe(c));

    // --- DUPLICATE MARQUEE FOR SEAMLESS LOOP ---
    const marqueeTrack = document.querySelector('.stats__marquee-track');
    if (marqueeTrack) {
        const clone = marqueeTrack.querySelector('span').cloneNode(true);
        marqueeTrack.appendChild(clone);
    }

    // --- NAV SCROLL EFFECT ---
    let lastScroll = 0;
    const nav = document.querySelector('.nav');

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            nav.style.borderBottomColor = 'var(--accent)';
        } else {
            nav.style.borderBottomColor = 'var(--gray-mid)';
        }

        lastScroll = currentScroll;
    }, { passive: true });

    // --- DISCIPLINE CARD TILT ON HOVER ---
    document.querySelectorAll('.discipline-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;

            card.style.transform = `translateY(-4px) perspective(800px) rotateX(${y * -4}deg) rotateY(${x * 4}deg)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });

    // --- SMOOTH SCROLL FOR ANCHOR LINKS ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                const offset = 80;
                const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });

});
