/**
 * FLOW — Landing Page JavaScript
 * Handles: navigation, scroll animations, particles, BYTE mascot, story swipe, modals, language toggle
 */

document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    // =========================================================================
    // 1. LANGUAGE SYSTEM — Arabic / English Toggle
    // =========================================================================
    const langToggle = document.getElementById('lang-toggle');
    const langLabel = document.getElementById('lang-label');
    const htmlEl = document.documentElement;

    // Retrieve saved language preference
    let currentLang = localStorage.getItem('flow-lang') || 'en';

    // Initialize BYTE phrases arrays ahead of setLanguage usage
    const phrasesEN = [
        'Did you know? The internet travels through cables under the ocean! 🌊',
        'A strong password is your digital shield! 🛡️',
        'Every expert was once a beginner. Keep going! 💪',
        'Always ask a parent before downloading a new app! 📱',
        'Be kind online — words matter just as much as in real life! ❤️',
        'Taking breaks from screens helps your brain grow stronger! 🧠',
        'Never share your personal information with strangers online! 🔒',
    ];

    const phrasesAR = [
        'هل تعلم؟ الإنترنت يسافر عبر كابلات تحت المحيط! 🌊',
        'كلمة المرور القوية هي درعك الرقمي! 🛡️',
        'كل خبير كان مبتدئاً. استمر! 💪',
        'اسأل والديك دائماً قبل تحميل أي تطبيق جديد! 📱',
        'كن لطيفاً على الإنترنت — الكلمات مهمة كما في الحياة الواقعية! ❤️',
        'أخذ فترات راحة من الشاشات يساعد دماغك على النمو! 🧠',
        'لا تشارك معلوماتك الشخصية مع الغرباء على الإنترنت! 🔒',
    ];

    let phrases = currentLang === 'ar' ? phrasesAR : phrasesEN;
    let phraseIndex = 0;

    function updateBytePhrases(lang) {
        const byteSpeech = document.getElementById('byte-speech');
        phrases = lang === 'ar' ? phrasesAR : phrasesEN;
        if (byteSpeech) {
            byteSpeech.style.opacity = '0';
            setTimeout(() => {
                phraseIndex = 0;
                byteSpeech.textContent = `"${phrases[phraseIndex]}"`;
                byteSpeech.style.opacity = '1';
            }, 300);
        }
    }

    function setLanguage(lang) {
        currentLang = lang;
        localStorage.setItem('flow-lang', lang);

        if (lang === 'ar') {
            htmlEl.setAttribute('dir', 'rtl');
            htmlEl.setAttribute('lang', 'ar');
            langLabel.textContent = 'EN';
        } else {
            htmlEl.setAttribute('dir', 'ltr');
            htmlEl.setAttribute('lang', 'en');
            langLabel.textContent = 'AR';
        }

        // Swap all data-en / data-ar text elements
        document.querySelectorAll('[data-en][data-ar]').forEach(el => {
            const text = el.getAttribute(`data-${lang}`);
            if (text) {
                // Check if the element contains HTML (for elements like mascot-info)
                if (text.includes('<') && text.includes('>')) {
                    el.innerHTML = text;
                } else {
                    el.textContent = text;
                }
            }
        });

        // Update BYTE speech phrases to current language
        updateBytePhrases(lang);
    }

    // Initialize language on load
    if (currentLang === 'ar') {
        setLanguage('ar');
    }

    // Toggle button click
    if (langToggle) {
        langToggle.addEventListener('click', () => {
            const newLang = currentLang === 'en' ? 'ar' : 'en';
            setLanguage(newLang);
        });
    }

    // =========================================================================
    // 2. NAVBAR — Scroll glassmorphism + Mobile toggle
    // =========================================================================
    const navbar = document.getElementById('navbar');
    const mobileBtn = document.getElementById('mobile-btn');
    const navLinks = document.getElementById('nav-links');
    let lastScroll = 0;

    const handleNavScroll = () => {
        const scrollY = window.scrollY;
        if (scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        lastScroll = scrollY;
    };

    window.addEventListener('scroll', handleNavScroll, { passive: true });

    // Mobile menu
    mobileBtn.addEventListener('click', () => {
        const isActive = navLinks.classList.toggle('active');
        mobileBtn.classList.toggle('active');
        mobileBtn.setAttribute('aria-expanded', isActive);
        document.body.style.overflow = isActive ? 'hidden' : '';
    });

    // Close mobile menu on link click
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            mobileBtn.classList.remove('active');
            mobileBtn.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        });
    });

    // =========================================================================
    // 3. SCROLL REVEAL — IntersectionObserver
    // =========================================================================
    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    const revealEls = document.querySelectorAll('.reveal');
    revealEls.forEach(el => revealObserver.observe(el));

    // Immediately reveal elements already in the viewport on load
    revealEls.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            el.classList.add('visible');
        }
    });

    // Safety fallback: reveal everything after 1.2s in case observer never fires
    setTimeout(() => {
        document.querySelectorAll('.reveal:not(.visible)').forEach(el => {
            el.classList.add('visible');
        });
    }, 1200);

    // =========================================================================
    // 4. PARTICLE SYSTEM — Floating dots in hero & download sections
    // =========================================================================
    function createParticles(containerId, count, colorBase) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const fragment = document.createDocumentFragment();

        for (let i = 0; i < count; i++) {
            const p = document.createElement('div');
            p.className = 'particle';

            const size = Math.random() * 5 + 2;
            const left = Math.random() * 100;
            const duration = Math.random() * 12 + 6;
            const delay = Math.random() * 8;
            const opacity = Math.random() * 0.4 + 0.15;

            p.style.cssText = `
                left: ${left}%;
                top: ${Math.random() * 100}%;
                width: ${size}px;
                height: ${size}px;
                background: ${colorBase};
                opacity: ${opacity};
                animation-duration: ${duration}s;
                animation-delay: ${delay}s;
            `;

            fragment.appendChild(p);
        }

        container.appendChild(fragment);
    }

    createParticles('hero-particles', 45, 'rgba(90, 184, 138, 0.5)');
    createParticles('download-particles', 30, 'rgba(90, 184, 138, 0.4)');

    // =========================================================================
    // 5. BYTE ROTATING SPEECH — Crossfade every 4 seconds (Bilingual)
    // =========================================================================
    const byteSpeech = document.getElementById('byte-speech');

    setInterval(() => {
        if (!byteSpeech) return;
        byteSpeech.style.opacity = '0';
        setTimeout(() => {
            phraseIndex = (phraseIndex + 1) % phrases.length;
            byteSpeech.textContent = `"${phrases[phraseIndex]}"`;
            byteSpeech.style.opacity = '1';
        }, 450);
    }, 4000);

    // =========================================================================
    // 6. NUMBER COUNTER — Animate stats on scroll
    // =========================================================================
    const statElements = document.querySelectorAll('.stat-num[data-target]');

    const statObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;

                const el = entry.target;
                const target = parseInt(el.dataset.target, 10);
                const suffix = el.dataset.suffix || '';
                const duration = 2000;
                const startTime = performance.now();

                const easeOutQuart = t => 1 - Math.pow(1 - t, 4);

                function updateCounter(now) {
                    const elapsed = now - startTime;
                    const progress = Math.min(elapsed / duration, 1);
                    const easedProgress = easeOutQuart(progress);
                    const current = Math.round(easedProgress * target);

                    el.textContent = current + suffix;

                    if (progress < 1) {
                        requestAnimationFrame(updateCounter);
                    }
                }

                requestAnimationFrame(updateCounter);
                statObserver.unobserve(el);
            });
        },
        { threshold: 0.5 }
    );

    statElements.forEach(el => statObserver.observe(el));

    // =========================================================================
    // 7. PROGRESS BAR — Animate XP bar on scroll
    // =========================================================================
    const xpBar = document.getElementById('xp-bar');
    const progressWrapper = document.querySelector('.progress-wrapper');

    const progressObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    xpBar.style.width = '90%';
                }
            });
        },
        { threshold: 0.3 }
    );

    if (progressWrapper) progressObserver.observe(progressWrapper);

    // =========================================================================
    // 8. STORY CARDS — Touch drag/swipe support
    // =========================================================================
    const storiesScroll = document.getElementById('stories-scroll');

    if (storiesScroll) {
        let isDown = false;
        let startX;
        let scrollLeft;

        storiesScroll.addEventListener('mousedown', (e) => {
            isDown = true;
            storiesScroll.classList.add('dragging');
            startX = e.pageX - storiesScroll.offsetLeft;
            scrollLeft = storiesScroll.scrollLeft;
        });

        storiesScroll.addEventListener('mouseleave', () => {
            isDown = false;
            storiesScroll.classList.remove('dragging');
        });

        storiesScroll.addEventListener('mouseup', () => {
            isDown = false;
            storiesScroll.classList.remove('dragging');
        });

        storiesScroll.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - storiesScroll.offsetLeft;
            const walk = (x - startX) * 1.5;
            storiesScroll.scrollLeft = scrollLeft - walk;
        });
    }

    // =========================================================================
    // 9. DEMO MODAL — Open/Close
    // =========================================================================
    const demoBtn = document.getElementById('demo-btn');
    const demoModal = document.getElementById('demo-modal');
    const demoClose = document.getElementById('demo-close');
    const demoCta = document.getElementById('demo-cta');

    function openModal() {
        demoModal.hidden = false;
        // Force reflow so transition works
        demoModal.offsetHeight;
        demoModal.classList.add('open');
        document.body.style.overflow = 'hidden';
        demoClose.focus();
    }

    function closeModal() {
        demoModal.classList.remove('open');
        setTimeout(() => {
            demoModal.hidden = true;
            document.body.style.overflow = '';
            demoBtn.focus();
        }, 300);
    }

    if (demoBtn) {
        demoBtn.addEventListener('click', (e) => {
            e.preventDefault();
            openModal();
        });
    }

    if (demoClose) {
        demoClose.addEventListener('click', closeModal);
    }

    if (demoCta) {
        demoCta.addEventListener('click', closeModal);
    }

    // Close modal on overlay click
    if (demoModal) {
        demoModal.addEventListener('click', (e) => {
            if (e.target === demoModal) closeModal();
        });
    }

    // Close modal on Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && demoModal && demoModal.classList.contains('open')) {
            closeModal();
        }
    });

    // =========================================================================
    // 10. BYTE MASCOT — Click interaction
    // =========================================================================
    const byteRobot = document.getElementById('byte-robot');
    if (byteRobot) {
        byteRobot.addEventListener('click', () => {
            // Quick bounce animation
            byteRobot.style.transition = 'transform 0.15s ease';
            byteRobot.style.transform = 'scale(1.08)';
            setTimeout(() => {
                byteRobot.style.transform = 'scale(1)';
            }, 150);

            // Show a fun reaction (bilingual)
            const reactionsEN = [
                'Beep boop! You found me! +5 points! 🎉',
                'Hey there, Superkid! Keep learning! 🌟',
                'Boop! That tickles! 😄',
                'I love it when you tap me! 💚',
                'Fun fact incoming... just kidding! Or am I? 🤔',
            ];

            const reactionsAR = [
                'بيب بوب! وجدتني! +٥ نقاط! 🎉',
                'أهلاً يا بطل! استمر في التعلم! 🌟',
                'بوب! هذا يدغدغني! 😄',
                'أحب عندما تنقر عليّ! 💚',
                'حقيقة ممتعة قادمة... أمزح! أم لا؟ 🤔',
            ];

            const reactions = currentLang === 'ar' ? reactionsAR : reactionsEN;
            const reaction = reactions[Math.floor(Math.random() * reactions.length)];

            if (byteSpeech) {
                byteSpeech.style.opacity = '0';
                setTimeout(() => {
                    byteSpeech.textContent = `"${reaction}"`;
                    byteSpeech.style.opacity = '1';
                }, 200);
            }

            // Reset normal speech cycle after 5s
            clearTimeout(byteRobot._resetTimer);
            byteRobot._resetTimer = setTimeout(() => {
                phraseIndex = 0;
            }, 5000);
        });
    }

    // =========================================================================
    // 11. SMOOTH SCROLL — For anchor links (fallback for browsers without CSS)
    // =========================================================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            const target = document.querySelector(href);
            if (!target) return;

            e.preventDefault();
            const navHeight = navbar.offsetHeight;
            const targetPos = target.getBoundingClientRect().top + window.scrollY - navHeight - 16;

            window.scrollTo({
                top: targetPos,
                behavior: 'smooth'
            });
        });
    });

    // =========================================================================
    // 12. INITIAL CHECK — Run scroll handler once on load
    // =========================================================================
    handleNavScroll();
});