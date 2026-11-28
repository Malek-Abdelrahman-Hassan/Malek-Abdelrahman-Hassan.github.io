/* ============================================
   MALEK ABDELRAHMAN — Code Studio Scripts
   Theme · navigation · carousel · dialogs · accordions
   No dependencies. Every module checks its markup exists.
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    const root = document.documentElement;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pad = (n) => String(n).padStart(2, '0');

    // ==========================================
    // 1. THEME (light / dark, persisted)
    // ==========================================
    const THEME_KEY = 'theme';
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    const themeToggles = document.querySelectorAll('[data-theme-toggle]');
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)');
    let themeTimer;

    function storedTheme() {
        try { return localStorage.getItem(THEME_KEY); } catch (e) { return null; }
    }

    function applyTheme(theme, animate) {
        if (animate && !reduceMotion.matches) {
            root.classList.add('theme-switching');
            clearTimeout(themeTimer);
            themeTimer = setTimeout(() => root.classList.remove('theme-switching'), 400);
        }
        root.setAttribute('data-theme', theme);
        if (themeMeta) themeMeta.setAttribute('content', theme === 'dark' ? '#07090d' : '#fbfbfd');
        const next = theme === 'dark' ? 'light' : 'dark';
        themeToggles.forEach(btn => {
            btn.setAttribute('aria-label', `Switch to ${next} theme`);
            btn.setAttribute('title', `Switch to ${next} theme`);
            const label = btn.querySelector('[data-theme-label]');
            if (label) label.textContent = `"${theme}"`;
        });
    }

    applyTheme(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light', false);

    themeToggles.forEach(btn => btn.addEventListener('click', () => {
        const theme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
        applyTheme(theme, true);
    }));

    if (systemDark.addEventListener) {
        systemDark.addEventListener('change', (e) => {
            if (!storedTheme()) applyTheme(e.matches ? 'dark' : 'light', true);
        });
    }

    // ==========================================
    // 2. NAVBAR STATE + SCROLL PROGRESS + BACK TO TOP
    // ==========================================
    const navbar = document.getElementById('navbar');
    const scrollProgress = document.getElementById('scrollProgress');
    const toTop = document.getElementById('toTop');

    function onScroll() {
        const y = window.scrollY;
        if (navbar) navbar.classList.toggle('scrolled', y > 40);
        if (scrollProgress) {
            const max = document.documentElement.scrollHeight - window.innerHeight;
            scrollProgress.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';
        }
        if (toTop) toTop.classList.toggle('visible', y > 700);
    }

    let ticking = false;
    window.addEventListener('scroll', () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => { onScroll(); ticking = false; });
    }, { passive: true });
    onScroll();

    if (toTop) {
        toTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
        });
    }

    // ==========================================
    // 3. SCROLLSPY (sections map to nav links via data-nav)
    // ==========================================
    const navLinks = document.querySelectorAll('.nav-link');
    const spySections = document.querySelectorAll('section[data-nav]');

    if ('IntersectionObserver' in window && spySections.length) {
        const spy = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                const id = entry.target.dataset.nav;
                navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${id}`));
            });
        }, { rootMargin: '-45% 0px -50% 0px' });
        spySections.forEach(section => spy.observe(section));
    }

    // ==========================================
    // 4. MOBILE NAV
    // ==========================================
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navLinks');
    const navOverlay = document.getElementById('navOverlay');

    function setMobileNav(open) {
        if (!navToggle || !navMenu) return;
        navToggle.classList.toggle('active', open);
        navToggle.setAttribute('aria-expanded', String(open));
        navToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
        navMenu.classList.toggle('open', open);
        if (navOverlay) navOverlay.classList.toggle('active', open);
        document.body.style.overflow = open ? 'hidden' : '';
    }

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            const open = !navMenu.classList.contains('open');
            setMobileNav(open);
            if (open) {
                const first = navMenu.querySelector('a');
                if (first) setTimeout(() => first.focus(), 50);
            }
        });
        navMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMobileNav(false)));
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navMenu.classList.contains('open')) {
                setMobileNav(false);
                navToggle.focus();
            }
        });
    }
    if (navOverlay) navOverlay.addEventListener('click', () => setMobileNav(false));

    // ==========================================
    // 5. TYPING EFFECT
    // ==========================================
    const typingText = document.getElementById('typingText');
    if (typingText) {
        const titles = [
            'Simulation Test Engineer',
            'Autonomous Vehicle Tester',
            'Embedded Systems Engineer',
            'ISTQB Certified Tester',
            'Web Developer & Freelancer',
            'Engineer & Future Builder',
            'Lifelong Learner'
        ];
        if (reduceMotion.matches) {
            typingText.textContent = titles[0];
        } else {
            let titleIndex = 0, charIndex = 0, isDeleting = false;
            const typeEffect = () => {
                const current = titles[titleIndex];
                let delay;
                if (isDeleting) {
                    charIndex--;
                    delay = 40;
                } else {
                    charIndex++;
                    delay = 80;
                }
                typingText.textContent = current.substring(0, charIndex);
                if (!isDeleting && charIndex === current.length) {
                    delay = 2000;
                    isDeleting = true;
                } else if (isDeleting && charIndex === 0) {
                    isDeleting = false;
                    titleIndex = (titleIndex + 1) % titles.length;
                    delay = 450;
                }
                setTimeout(typeEffect, delay);
            };
            typeEffect();
        }
    }

    // ==========================================
    // 6. SCROLL REVEAL
    // ==========================================
    const revealEls = document.querySelectorAll('.scroll-reveal');
    if (reduceMotion.matches || !('IntersectionObserver' in window)) {
        revealEls.forEach(el => el.classList.add('revealed'));
    } else {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                const siblings = [...entry.target.parentElement.children].filter(el => el.classList.contains('scroll-reveal'));
                const delay = Math.min(Math.max(siblings.indexOf(entry.target), 0) * 80, 400);
                setTimeout(() => entry.target.classList.add('revealed'), delay);
                revealObserver.unobserve(entry.target);
            });
        }, { threshold: 0.05, rootMargin: '0px 0px -40px 0px' });
        revealEls.forEach(el => revealObserver.observe(el));
    }

    // ==========================================
    // 7. COLLAPSIBLE PANELS (education timeline, more roles)
    // ==========================================
    document.querySelectorAll('.toggle-trigger').forEach(btn => {
        const panel = btn.nextElementSibling;
        if (!panel || !panel.classList.contains('toggle-panel')) return;
        const label = btn.querySelector('span');
        const setOpen = (open) => {
            panel.classList.toggle('open', open);
            panel.inert = !open;
            btn.setAttribute('aria-expanded', String(open));
            if (label && btn.dataset.labelOpen) label.textContent = open ? btn.dataset.labelOpen : btn.dataset.labelClosed;
        };
        setOpen(btn.getAttribute('aria-expanded') === 'true');
        btn.addEventListener('click', () => setOpen(btn.getAttribute('aria-expanded') !== 'true'));
    });

    // ==========================================
    // 8. TABS (experience)
    // ==========================================
    document.querySelectorAll('[data-tabs]').forEach(group => {
        const tabs = [...group.querySelectorAll('[role="tab"]')];
        if (!tabs.length) return;
        const select = (tab, focus) => {
            tabs.forEach(t => {
                const on = t === tab;
                t.setAttribute('aria-selected', String(on));
                t.tabIndex = on ? 0 : -1;
                const panel = document.getElementById(t.getAttribute('aria-controls'));
                if (panel) panel.hidden = !on;
            });
            if (focus) tab.focus();
        };
        tabs.forEach((tab, i) => {
            tab.addEventListener('click', () => select(tab));
            tab.addEventListener('keydown', (e) => {
                const moves = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
                let target = null;
                if (moves[e.key]) target = tabs[(i + moves[e.key] + tabs.length) % tabs.length];
                else if (e.key === 'Home') target = tabs[0];
                else if (e.key === 'End') target = tabs[tabs.length - 1];
                if (target) { e.preventDefault(); select(target, true); }
            });
        });
        select(tabs.find(t => t.getAttribute('aria-selected') === 'true') || tabs[0]);
    });

    // ==========================================
    // 9. TOAST + CLIPBOARD + SHARE
    // ==========================================
    const toast = document.getElementById('toast');
    let toastTimer;

    function showToast(message) {
        if (!toast) return;
        // An open modal dialog sits in the top layer, so the toast must live inside it to stay visible.
        const host = document.querySelector('dialog[open]') || document.body;
        if (toast.parentElement !== host) host.appendChild(toast);
        toast.textContent = message;
        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
    }

    async function copyText(text) {
        if (navigator.clipboard && window.isSecureContext) {
            try {
                await navigator.clipboard.writeText(text);
                return;
            } catch (e) { /* permission denied: fall back to execCommand */ }
        }
        const area = document.createElement('textarea');
        area.value = text;
        area.setAttribute('readonly', '');
        area.style.cssText = 'position:fixed;opacity:0;pointer-events:none';
        (document.querySelector('dialog[open]') || document.body).appendChild(area);
        area.select();
        const ok = document.execCommand('copy');
        area.remove();
        if (!ok) throw new Error('copy failed');
    }

    document.querySelectorAll('[data-copy]').forEach(btn => {
        const icon = btn.querySelector('i');
        const iconClass = icon ? icon.className : '';
        btn.addEventListener('click', async () => {
            try {
                await copyText(btn.dataset.copy);
                btn.classList.add('copied');
                if (icon) icon.className = 'fas fa-check';
                showToast(`${btn.dataset.copyLabel || 'Text'} copied`);
                setTimeout(() => {
                    btn.classList.remove('copied');
                    if (icon) icon.className = iconClass;
                }, 1600);
            } catch (e) {
                showToast('Copy failed — please copy it manually');
            }
        });
    });

    document.querySelectorAll('[data-share]').forEach(btn => {
        btn.addEventListener('click', async () => {
            const url = window.location.href.split('#')[0];
            const data = { title: document.title, text: 'Malek Abdelrahman — Software Development Engineer', url };
            if (navigator.share) {
                try { await navigator.share(data); } catch (e) { /* share sheet dismissed */ }
                return;
            }
            try {
                await copyText(url);
                showToast('Portfolio link copied');
            } catch (e) {
                showToast(url);
            }
        });
    });

    // ==========================================
    // 10. DIALOGS (profile drawer, project, certificate)
    // ==========================================
    function syncScrollLock() {
        root.classList.toggle('modal-open', !!document.querySelector('dialog[open]'));
    }

    function openDialog(dialog) {
        if (!dialog || dialog.open) return;
        if (typeof dialog.showModal === 'function') dialog.showModal();
        else dialog.setAttribute('open', '');
        syncScrollLock();
    }

    function closeDialog(dialog) {
        if (!dialog || !dialog.open) return;
        if (typeof dialog.close === 'function') dialog.close();
        else dialog.removeAttribute('open');
        syncScrollLock();
    }

    document.querySelectorAll('dialog').forEach(dialog => {
        dialog.addEventListener('close', syncScrollLock);
        dialog.addEventListener('click', (e) => {
            if (e.target !== dialog) return;
            const r = dialog.getBoundingClientRect();
            const outside = e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
            if (outside) closeDialog(dialog);
        });
    });

    document.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape') return;
        const open = document.querySelectorAll('dialog[open]');
        if (!open.length) return;
        e.preventDefault();
        closeDialog(open[open.length - 1]);
    });

    document.addEventListener('click', (e) => {
        const opener = e.target.closest('[data-open-dialog]');
        if (opener) {
            openDialog(document.getElementById(opener.dataset.openDialog));
            return;
        }
        const closer = e.target.closest('[data-close-dialog]');
        if (closer) closeDialog(closer.closest('dialog'));
    });

    document.querySelectorAll('[data-drawer-link]').forEach(link => {
        link.addEventListener('click', (e) => {
            const target = document.querySelector(link.getAttribute('href'));
            if (!target) return;
            e.preventDefault();
            closeDialog(link.closest('dialog'));
            requestAnimationFrame(() => target.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth', block: 'start' }));
        });
    });

    // Project details
    const projectModal = document.getElementById('projectModal');

    function openProject(card) {
        if (!card || !projectModal) return;
        const text = (selector) => (card.querySelector(selector)?.textContent || '').trim();
        const setText = (id, value) => { const el = document.getElementById(id); if (el) el.textContent = value; };

        setText('projectModalFile', `projects/${card.dataset.slug || 'project'}.md`);
        setText('projectModalEyebrow', text('.project-eyebrow'));
        setText('projectModalTitle', text('.project-title'));
        setText('projectModalMeta', text('.project-meta'));

        const cover = document.getElementById('projectModalCover');
        if (cover) {
            cover.replaceChildren();
            const img = card.querySelector('.project-cover img');
            if (img && img.naturalWidth > 0) {
                const copy = img.cloneNode();
                copy.loading = 'eager';
                cover.appendChild(copy);
            } else {
                const icon = card.querySelector('.project-cover-icon');
                if (icon) cover.appendChild(icon.cloneNode());
            }
        }

        const content = document.getElementById('projectModalContent');
        const more = card.querySelector('template.project-more');
        if (content) {
            content.replaceChildren();
            if (more) content.appendChild(more.content.cloneNode(true));
            else content.textContent = text('.project-summary');
        }

        const tech = document.getElementById('projectModalTech');
        if (tech) {
            tech.replaceChildren(...[...card.querySelectorAll('.project-tech li')].map(li => li.cloneNode(true)));
        }

        openDialog(projectModal);
        const body = projectModal.querySelector('.modal-body');
        if (body) body.scrollTop = 0;
    }

    document.querySelectorAll('.project-card').forEach(card => {
        const btn = card.querySelector('.project-open');
        if (btn) btn.addEventListener('click', () => openProject(card));
    });

    document.querySelectorAll('[data-open-project]').forEach(btn => {
        btn.addEventListener('click', () => {
            openProject(document.querySelector(`.project-card[data-slug="${btn.dataset.openProject}"]`));
        });
    });

    // Certificate viewer
    const certModal = document.getElementById('certModal');
    const certImg = document.getElementById('certModalImg');
    document.querySelectorAll('[data-cert]').forEach(btn => {
        btn.addEventListener('click', () => {
            if (!certModal || !certImg) return;
            const title = btn.dataset.certTitle || 'Certificate';
            certImg.src = btn.dataset.cert;
            certImg.alt = title;
            const titleEl = document.getElementById('certModalTitle');
            const fileEl = document.getElementById('certModalFile');
            if (titleEl) titleEl.textContent = title;
            if (fileEl) fileEl.textContent = btn.dataset.cert.split('/').pop();
            openDialog(certModal);
        });
    });

    // ==========================================
    // 11. PROJECTS CAROUSEL
    // ==========================================
    document.querySelectorAll('[data-carousel]').forEach(carousel => {
        const track = carousel.querySelector('.carousel-track');
        const cards = track ? [...track.children] : [];
        if (cards.length < 2) return;
        const dotsWrap = carousel.querySelector('[data-dots]');
        const count = carousel.querySelector('[data-count]');
        const prev = carousel.querySelector('[data-prev]');
        const next = carousel.querySelector('[data-next]');
        let positions = 1;
        let current = 0;

        const step = () => cards[1].offsetLeft - cards[0].offsetLeft;
        const gap = () => parseFloat(getComputedStyle(track).columnGap) || 0;
        const perView = () => Math.max(1, Math.round((track.clientWidth + gap()) / step()));

        function goTo(index) {
            const target = (index + positions) % positions;
            track.scrollTo({ left: cards[target].offsetLeft - cards[0].offsetLeft, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
        }

        function update() {
            current = Math.min(positions - 1, Math.max(0, Math.round(track.scrollLeft / step())));
            if (dotsWrap) {
                [...dotsWrap.children].forEach((dot, i) => dot.setAttribute('aria-current', String(i === current)));
            }
            if (count) {
                const visible = perView();
                const last = Math.min(cards.length, current + visible);
                count.textContent = visible > 1
                    ? `${pad(current + 1)}–${pad(last)} / ${pad(cards.length)}`
                    : `${pad(current + 1)} / ${pad(cards.length)}`;
            }
        }

        function build() {
            positions = Math.max(1, cards.length - perView() + 1);
            if (dotsWrap) {
                dotsWrap.replaceChildren();
                for (let i = 0; i < positions; i++) {
                    const dot = document.createElement('button');
                    dot.type = 'button';
                    dot.className = 'carousel-dot';
                    dot.setAttribute('aria-label', `Go to project ${i + 1}`);
                    dot.addEventListener('click', () => goTo(i));
                    dotsWrap.appendChild(dot);
                }
            }
            update();
        }

        let scrollTick = false;
        track.addEventListener('scroll', () => {
            if (scrollTick) return;
            scrollTick = true;
            requestAnimationFrame(() => { update(); scrollTick = false; });
        }, { passive: true });

        if (prev) prev.addEventListener('click', () => goTo(current - 1));
        if (next) next.addEventListener('click', () => goTo(current + 1));
        track.addEventListener('keydown', (e) => {
            if (e.target !== track) return;
            if (e.key === 'ArrowRight') { e.preventDefault(); goTo(current + 1); }
            if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(current - 1); }
        });

        let resizeTimer;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(build, 150);
        });
        build();
    });

    // ==========================================
    // 12. OPTIONAL ASSETS (images, CV, certificates)
    // ==========================================
    function imageFailed(img) {
        const mode = img.dataset.fallback;
        if (mode === 'cover') img.remove();
        else if (mode === 'hide') img.hidden = true;
        else if (mode === 'hide-parent' && img.parentElement) img.parentElement.hidden = true;
        else if (mode === 'remove') (img.closest('figure') || img).remove();
    }

    document.querySelectorAll('img[data-fallback]').forEach(img => {
        if (img.complete) {
            if (img.naturalWidth === 0) imageFailed(img);
        } else {
            img.addEventListener('error', () => imageFailed(img), { once: true });
        }
    });

    // Buttons for files that may not be uploaded yet (CV, certificates) hide themselves when missing.
    if (location.protocol.startsWith('http')) {
        const assets = new Map();
        document.querySelectorAll('[data-asset]').forEach(el => {
            const url = el.dataset.asset || el.getAttribute('href');
            if (!url) return;
            if (!assets.has(url)) assets.set(url, []);
            assets.get(url).push(el);
        });
        assets.forEach((els, url) => {
            fetch(url, { method: 'HEAD', cache: 'no-cache' })
                .then(res => { if (!res.ok) els.forEach(el => { el.hidden = true; }); })
                .catch(() => {});
        });
    }

    // ==========================================
    // 13. PHOTO STRIP (auto-scroll, pausable)
    // ==========================================
    const strip = document.querySelector('[data-photo-strip]');
    if (strip) {
        const stripTrack = strip.querySelector('.strip-track');
        const toggle = strip.querySelector('[data-strip-toggle]');
        const imgs = [...stripTrack.querySelectorAll('img')];

        const settle = (img) => new Promise(resolve => {
            if (img.complete) return resolve();
            img.addEventListener('load', resolve, { once: true });
            img.addEventListener('error', resolve, { once: true });
        });

        Promise.all(imgs.map(settle)).then(() => {
            const photos = [...stripTrack.querySelectorAll('.strip-photo')].filter(fig => {
                const img = fig.querySelector('img');
                const ok = img && img.naturalWidth > 0;
                if (!ok) fig.remove();
                return ok;
            });
            if (!photos.length) return;
            strip.hidden = false;

            if (reduceMotion.matches) {
                strip.classList.add('static');
                return;
            }
            // Duplicate the set so the marquee loops seamlessly.
            photos.forEach(fig => {
                const clone = fig.cloneNode(true);
                clone.setAttribute('aria-hidden', 'true');
                stripTrack.appendChild(clone);
            });
            strip.style.setProperty('--strip-duration', `${Math.max(20, photos.length * 7)}s`);

            if (toggle) {
                toggle.addEventListener('click', () => {
                    const paused = strip.classList.toggle('paused');
                    toggle.setAttribute('aria-pressed', String(paused));
                    toggle.querySelector('i').className = paused ? 'fas fa-play' : 'fas fa-pause';
                    toggle.querySelector('span').textContent = paused ? 'Play' : 'Pause';
                });
            }
        });
    }

    // ==========================================
    // 14. CONTACT FORM (FormSubmit AJAX endpoint)
    // ==========================================
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const btn = this.querySelector('.btn-submit');
            const original = btn.innerHTML;
            const endpoint = this.action.replace('formsubmit.co/', 'formsubmit.co/ajax/');
            btn.innerHTML = '<span>Sending...</span><i class="fas fa-spinner fa-spin" aria-hidden="true"></i>';
            btn.disabled = true;
            fetch(endpoint, { method: 'POST', body: new FormData(this), headers: { Accept: 'application/json' } })
                .then(res => {
                    if (!res.ok) throw new Error('send failed');
                    btn.innerHTML = '<span>Message sent!</span><i class="fas fa-check" aria-hidden="true"></i>';
                    showToast('Thanks — your message is on its way');
                    contactForm.reset();
                })
                .catch(() => {
                    btn.innerHTML = '<span>Error — try again</span><i class="fas fa-triangle-exclamation" aria-hidden="true"></i>';
                })
                .finally(() => {
                    setTimeout(() => { btn.innerHTML = original; btn.disabled = false; }, 3000);
                });
        });
    }

    // ==========================================
    // 15. FOOTER YEAR
    // ==========================================
    document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });
});
