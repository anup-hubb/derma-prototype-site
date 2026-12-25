/**
 * Dermis 365 – Premium Site Script
 * - Page Transitions
 * - Scroll Progress Bar
 * - Mobile navigation toggle
 * - Intersection Observer for scroll animations
 * - Sticky Header Shadow
 * - Back to Top Button
 * - Dynamic Year in Footer
 * - Gallery Lightbox
 * - Help Center Search
 * - Booking Time Slots
 * - Contact Form Handling
 */

(function() {
    'use strict';

    // ============================================
    // 1. PAGE TRANSITIONS
    // ============================================
    const overlay = document.querySelector('.page-transition-overlay');
    const pageContent = document.querySelector('.page-content');

    if (overlay && pageContent) {
        const isFirstVisit = !sessionStorage.getItem('dermis365_visited');

        if (isFirstVisit) {
            sessionStorage.setItem('dermis365_visited', '1');
            pageContent.classList.add('no-transition');
            pageContent.classList.add('page-visible');
        } else {
            requestAnimationFrame(() => {
                overlay.classList.add('curtain-up');
                pageContent.classList.add('page-visible');
            });
        }

        document.addEventListener('click', function(e) {
            const link = e.target.closest('a[href]');
            if (!link) return;

            const href = link.getAttribute('href');
            if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('http') || link.target === '_blank') return;

            e.preventDefault();
            if (window.location.pathname === href || window.location.pathname === href + 'index.html') return;

            overlay.classList.remove('curtain-up');
            overlay.classList.add('curtain-down');

            setTimeout(function() {
                window.location.href = href;
            }, 500);
        });
    }

    // ============================================
    // 1b. MEGA MENU HOVER
    // ============================================
    const dropdowns = document.querySelectorAll('.dropdown');
    dropdowns.forEach(dropdown => {
        let timeout;
        const menu = dropdown.querySelector('.mega-menu');
        const trigger = dropdown.querySelector(':scope > a, :scope > button');
        if (!menu) return;

        dropdown.addEventListener('mouseenter', () => {
            clearTimeout(timeout);
            dropdown.classList.add('menu-open');
        });
        dropdown.addEventListener('mouseleave', () => {
            timeout = setTimeout(() => {
                dropdown.classList.remove('menu-open');
            }, 150);
        });

        if (trigger) {
            trigger.addEventListener('click', (event) => {
                if (window.innerWidth <= 768) {
                    event.preventDefault();
                    const isOpen = dropdown.classList.toggle('menu-open');
                    trigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
                    if (isOpen) {
                        dropdowns.forEach(other => {
                            if (other !== dropdown) {
                                other.classList.remove('menu-open');
                                const otherTrigger = other.querySelector(':scope > a, :scope > button');
                                if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
                            }
                        });
                    }
                }
            });
        }
    });

    // ============================================
    // 2. SCROLL PROGRESS BAR
    // ============================================
    const scrollProgress = document.getElementById('scrollProgress');
    const siteHeader = document.getElementById('siteHeader');
    const backToTop = document.getElementById('backToTop');

    const handleScroll = () => {
        const scrollY = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;

        if (scrollProgress) {
            scrollProgress.style.width = scrollPercent + '%';
        }

        if (siteHeader) {
            siteHeader.classList.toggle('scrolled', scrollY > 20);
        }

        if (backToTop) {
            backToTop.classList.toggle('show', scrollY > 600);
        }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // ============================================
    // 3. MOBILE NAVIGATION
    // ============================================
    const navToggle = document.getElementById('navToggle');
    const navList = document.querySelector('.nav-list');
    const navOverlay = document.getElementById('navOverlay');

    if (navToggle && navList && navOverlay) {
        const toggleNav = () => {
            const isOpen = navList.classList.toggle('active');
            navToggle.classList.toggle('active', isOpen);
            navToggle.setAttribute('aria-expanded', isOpen);
            navOverlay.classList.toggle('active', isOpen);
            document.body.style.overflow = isOpen ? 'hidden' : '';
        };

        navToggle.addEventListener('click', toggleNav);
        navOverlay.addEventListener('click', toggleNav);

        navList.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                if (navList.classList.contains('active')) toggleNav();
            });
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth > 768 && navList.classList.contains('active')) {
                toggleNav();
            }
        });
    }

    // ============================================
    // 4. SCROLL ANIMATIONS
    // ============================================
    const fadeElements = document.querySelectorAll('.fade-up');
    if (fadeElements.length > 0 && 'IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const siblings = entry.target.parentElement ?
                        entry.target.parentElement.querySelectorAll('.fade-up') : [];
                    const idx = Array.from(siblings).indexOf(entry.target);
                    const delay = (idx >= 0 ? idx : 0) * 100;
                    setTimeout(() => {
                        entry.target.classList.add('visible');
                    }, delay);
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        });

        fadeElements.forEach(el => observer.observe(el));
    } else {
        fadeElements.forEach(el => el.classList.add('visible'));
    }

    // ============================================
    // 5. BACK TO TOP
    // ============================================
    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ============================================
    // 6. DYNAMIC YEAR
    // ============================================
    const yearSpan = document.getElementById('currentYear');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // ============================================
    // 7. GALLERY LIGHTBOX
    // ============================================
    const lightbox = document.getElementById('galleryLightbox');
    const lightboxImg = lightbox ? lightbox.querySelector('.lightbox-img') : null;
    const lightboxCaption = lightbox ? lightbox.querySelector('.lightbox-caption') : null;
    const lightboxClose = lightbox ? lightbox.querySelector('.lightbox-close') : null;

    document.querySelectorAll('.gallery-item').forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            const label = item.querySelector('.gallery-item-label');
            const tag = item.querySelector('.gallery-item-tag');
            if (!img || !lightbox || !lightboxImg) return;

            lightboxImg.src = img.src;
            lightboxImg.alt = img.alt;
            if (lightboxCaption) {
                lightboxCaption.innerHTML = (label ? '<strong>' + label.textContent + '</strong>' : '') +
                    (tag ? '<span>' + tag.textContent + '</span>' : '');
            }
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }
    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) closeLightbox();
        });
    }
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox && lightbox.classList.contains('active')) {
            closeLightbox();
        }
    });

    function closeLightbox() {
        if (lightbox) {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    // ============================================
    // 8. GALLERY FILTERS
    // ============================================
    const filterBtns = document.querySelectorAll('.gallery-filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.dataset.filter;

            galleryItems.forEach(item => {
                if (filter === 'all' || item.dataset.category === filter) {
                    item.style.display = '';
                    setTimeout(() => { item.style.opacity = '1'; item.style.transform = 'scale(1)'; }, 50);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.95)';
                    setTimeout(() => { item.style.display = 'none'; }, 300);
                }
            });
        });
    });

    // ============================================
    // 9. HELP CENTER SEARCH
    // ============================================
    const helpSearchInput = document.getElementById('helpSearchInput');
    if (helpSearchInput) {
        helpSearchInput.addEventListener('input', function() {
            const query = this.value.toLowerCase().trim();
            const faqItems = document.querySelectorAll('.faq-item');

            faqItems.forEach(item => {
                const question = item.querySelector('summary');
                const answer = item.querySelector('.faq-answer');
                if (!question) return;

                const qText = question.textContent.toLowerCase();
                const aText = answer ? answer.textContent.toLowerCase() : '';
                const match = !query || qText.includes(query) || aText.includes(query);

                item.style.display = match ? '' : 'none';
            });
        });
    }

    // ============================================
    // 10. BOOKING TIME SLOTS
    // ============================================
    document.querySelectorAll('.time-slot:not(.disabled)').forEach(slot => {
        slot.addEventListener('click', function() {
            document.querySelectorAll('.time-slot').forEach(s => s.classList.remove('selected'));
            this.classList.add('selected');
        });
    });

    // ============================================
    // 11. CONTACT / BOOKING FORM
    // ============================================
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const btn = this.querySelector('.btn');
            const originalText = btn.textContent;
            btn.textContent = 'Sending...';
            btn.disabled = true;

            setTimeout(() => {
                btn.textContent = 'Sent!';
                btn.style.background = '#2e7d32';
                btn.style.color = '#fff';
                this.reset();
                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.disabled = false;
                    btn.style.background = '';
                    btn.style.color = '';
                }, 3000);
            }, 1500);
        });
    }

    const bookForm = document.getElementById('bookForm');
    if (bookForm) {
        bookForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const btn = this.querySelector('.btn');
            const originalText = btn.textContent;
            btn.textContent = 'Booking...';
            btn.disabled = true;

            setTimeout(() => {
                btn.textContent = 'Booked!';
                btn.style.background = '#2e7d32';
                btn.style.color = '#fff';
                this.reset();
                document.querySelectorAll('.time-slot').forEach(s => s.classList.remove('selected'));
                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.disabled = false;
                    btn.style.background = '';
                    btn.style.color = '';
                }, 3000);
            }, 1500);
        });
    }

    // ============================================
    // 12. HELP TOPIC SCROLL
    // ============================================
    document.querySelectorAll('.help-topic-card').forEach(card => {
        card.addEventListener('click', function() {
            const targetId = this.dataset.target;
            if (targetId) {
                const target = document.getElementById(targetId);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        });
    });

})();
