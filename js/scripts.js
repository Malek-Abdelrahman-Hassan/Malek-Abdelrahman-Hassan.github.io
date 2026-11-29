/* ============================================
   MALEK ABDELRAHMAN — Portfolio scripts
   Profile reveal · navigation · coverflow · tabs · route · dialogs
   No dependencies. Every module checks its markup exists.
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    const root = document.documentElement;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const phone = window.matchMedia('(max-width: 760px)');
    const pad = (n) => String(n).padStart(2, '0');
    const scrollBehavior = () => (reduceMotion.matches ? 'auto' : 'smooth');

    const header = document.getElementById('siteHeader');
    const hero = document.getElementById('home');
    const sidebar = document.getElementById('profileSidebar');
    const profileBar = document.getElementById('profileBar');

    // ==========================================
    // 1. PROFILE REVEAL + SCROLLSPY
    // The sidebar (wide screens) and profile bar (narrow screens)
    // appear on their own once the hero has scrolled away.
    // ==========================================
    const navLinks = [...document.querySelectorAll('.site-nav .nav-link')];
    const spyTargets = navLinks
        .map(link => document.querySelector(link.getAttribute('href')))
        .filter(Boolean);

    function updateProfile() {
        if (!hero) return;
        const headerH = header ? header.offsetHeight : 72;
        const pastHero = hero.getBoundingClientRect().bottom <= headerH + 160;
        if (sidebar) sidebar.classList.toggle('is-visible', pastHero);
        if (profileBar) profileBar.classList.toggle('is-visible', pastHero);
    }

    function updateSpy() {
        if (!spyTargets.length) return;
        const line = window.innerHeight * 0.35;
        let current = spyTargets[0];
        spyTargets.forEach(section => {
            if (section.getBoundingClientRect().top <= line) current = section;
        });
        const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
        if (atBottom) current = spyTargets[spyTargets.length - 1];
        navLinks.forEach(link => {
            const on = link.getAttribute('href') === `#${current.id}`;
            link.classList.toggle('active', on);
            if (on) link.setAttribute('aria-current', 'true');
            else link.removeAttribute('aria-current');
        });
    }

    let ticking = false;
    function onScroll() {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
            updateProfile();
            updateSpy();
            ticking = false;
        });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    updateProfile();
    updateSpy();

    const backTop = document.getElementById('backTop');
    if (backTop) {
        backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: scrollBehavior() }));
    }

    // ==========================================
    // 2. MOBILE NAV
    // ==========================================
    const menuToggle = document.getElementById('menuToggle');
    const siteNav = document.getElementById('siteNav');
    const navBackdrop = document.getElementById('navBackdrop');

    function setMobileNav(open) {
        if (!menuToggle || !siteNav) return;
        menuToggle.setAttribute('aria-expanded', String(open));
        menuToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
        siteNav.classList.toggle('open', open);
        if (navBackdrop) navBackdrop.classList.toggle('active', open);
        root.classList.toggle('nav-open', open);
    }

    if (menuToggle && siteNav) {
        menuToggle.addEventListener('click', () => {
            const open = !siteNav.classList.contains('open');
            setMobileNav(open);
            if (open) {
                const first = siteNav.querySelector('a');
                if (first) setTimeout(() => first.focus(), 60);
            }
        });
        siteNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMobileNav(false)));
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && siteNav.classList.contains('open')) {
                setMobileNav(false);
                menuToggle.focus();
            }
        });
        window.matchMedia('(min-width: 1280px)').addEventListener('change', (e) => {
            if (e.matches) setMobileNav(false);
        });
    }
    if (navBackdrop) navBackdrop.addEventListener('click', () => setMobileNav(false));

    // ==========================================
    // 3. SECTION FADE-IN
    // ==========================================
    const sections = document.querySelectorAll('.section');
    if (!reduceMotion.matches && 'IntersectionObserver' in window && sections.length) {
        root.classList.add('js-fade');
        const fadeObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('is-visible');
                fadeObserver.unobserve(entry.target);
            });
        }, { threshold: 0.06 });
        sections.forEach(section => fadeObserver.observe(section));
    }

    // ==========================================
    // 4. READ MORE + COLLAPSIBLE ROWS
    // ==========================================
    document.querySelectorAll('.read-more').forEach(btn => {
        const panel = document.getElementById(btn.getAttribute('aria-controls'));
        if (!panel) return;
        const label = btn.querySelector('span');
        const setOpen = (open) => {
            panel.classList.toggle('open', open);
            panel.inert = !open;
            btn.setAttribute('aria-expanded', String(open));
            if (label) label.textContent = open ? (btn.dataset.lessLabel || 'Read less') : (btn.dataset.moreLabel || 'Read more');
        };
        setOpen(false);
        btn.addEventListener('click', () => setOpen(btn.getAttribute('aria-expanded') !== 'true'));
    });

    document.querySelectorAll('.toggle-trigger').forEach(btn => {
        const panel = document.getElementById(btn.getAttribute('aria-controls')) || btn.nextElementSibling;
        if (!panel || !panel.classList.contains('toggle-panel')) return;
        const row = btn.closest('.edu-row');
        const setOpen = (open) => {
            panel.classList.toggle('open', open);
            panel.inert = !open;
            btn.setAttribute('aria-expanded', String(open));
            if (row) row.classList.toggle('is-open', open);
        };
        setOpen(btn.getAttribute('aria-expanded') === 'true');
        btn.addEventListener('click', () => setOpen(btn.getAttribute('aria-expanded') !== 'true'));
    });

    // ==========================================
    // 5. TABS (experience, leadership route)
    // ==========================================
    document.querySelectorAll('[data-tabs]').forEach(group => {
        const tabs = [...group.querySelectorAll('[role="tab"]')];
        if (!tabs.length) return;
        const select = (index, focus) => {
            tabs.forEach((tab, i) => {
                const on = i === index;
                tab.setAttribute('aria-selected', String(on));
                tab.tabIndex = on ? 0 : -1;
                const panel = document.getElementById(tab.getAttribute('aria-controls'));
                if (panel) panel.hidden = !on;
            });
            if (focus) tabs[index].focus();
            group.dispatchEvent(new CustomEvent('tabchange', { detail: { index } }));
        };
        group.selectTab = select;
        tabs.forEach((tab, i) => {
            tab.addEventListener('click', () => select(i));
            tab.addEventListener('keydown', (e) => {
                const moves = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
                let target = null;
                if (moves[e.key]) target = (i + moves[e.key] + tabs.length) % tabs.length;
                else if (e.key === 'Home') target = 0;
                else if (e.key === 'End') target = tabs.length - 1;
                if (target !== null) {
                    e.preventDefault();
                    select(target, true);
                }
            });
        });
        const initial = tabs.findIndex(t => t.getAttribute('aria-selected') === 'true');
        select(initial < 0 ? 0 : initial);
    });

    // ==========================================
    // 6. LEADERSHIP ROUTE (car drives to the selected waypoint)
    // ==========================================
    document.querySelectorAll('[data-route]').forEach(route => {
        const road = route.querySelector('.road');
        const trail = route.querySelector('.road-trail');
        const car = route.querySelector('.route-car');
        const svg = route.querySelector('.route-svg');
        const stops = [...route.querySelectorAll('.route-stop')];
        if (!road || !car || !svg || !stops.length || typeof road.getTotalLength !== 'function') return;

        const box = svg.viewBox.baseVal;
        const total = road.getTotalLength();
        const stopAt = stops.map(stop => (parseFloat(stop.dataset.at) || 0) * total);
        // The car parks just short of a waypoint so the marker doesn't cover it.
        const parkAt = (i) => Math.max(0, stopAt[i] - 60);

        stops.forEach((stop, i) => {
            const p = road.getPointAtLength(stopAt[i]);
            stop.style.left = `${(p.x / box.width) * 100}%`;
            stop.style.top = `${(p.y / box.height) * 100}%`;
        });

        if (trail) trail.style.strokeDasharray = `${total} ${total}`;

        let position = 0;
        let direction = 1;
        let frame = 0;
        let started = false;

        function place(length) {
            const p = road.getPointAtLength(length);
            const ahead = road.getPointAtLength(Math.min(total, length + 1));
            const behind = road.getPointAtLength(Math.max(0, length - 1));
            let angle = Math.atan2(ahead.y - behind.y, ahead.x - behind.x) * 180 / Math.PI;
            if (direction < 0) angle += 180;
            car.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${angle.toFixed(1)})`);
            if (trail) trail.style.strokeDashoffset = String(total - length);
            position = length;
        }

        function driveTo(target) {
            cancelAnimationFrame(frame);
            direction = target >= position ? 1 : -1;
            if (reduceMotion.matches) {
                place(target);
                return;
            }
            const from = position;
            const duration = Math.min(1800, 500 + Math.abs(target - from) * 1.4);
            const start = performance.now();
            const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
            const step = (now) => {
                const t = Math.min(1, (now - start) / duration);
                place(from + (target - from) * ease(t));
                if (t < 1) frame = requestAnimationFrame(step);
            };
            frame = requestAnimationFrame(step);
        }

        const selectedIndex = () => Math.max(0, stops.findIndex(s => s.getAttribute('aria-selected') === 'true'));
        const markPassed = (index) => stops.forEach((stop, i) => stop.classList.toggle('is-passed', i < index));

        // Autopilot: advance to the next waypoint every DWELL ms while the route is on screen.
        const DWELL = 7000;
        const toggle = route.querySelector('[data-route-toggle]');
        const toggleLabel = toggle?.querySelector('.route-autoplay-label');
        const toggleIcon = toggle?.querySelector('i');
        const progressBar = route.querySelector('.route-progress span');
        let playing = !reduceMotion.matches;
        let visible = false;
        let autoAdvance = false;
        let running = false;
        let remaining = DWELL;
        let runStart = 0;
        let timer = 0;

        // Timed with setTimeout + a CSS transition: requestAnimationFrame stalls whenever the page isn't painting.
        function setBar(fraction, ms) {
            if (!progressBar) return;
            progressBar.style.transition = 'none';
            progressBar.style.transform = `scaleX(${fraction.toFixed(4)})`;
            if (ms) {
                void progressBar.offsetWidth;
                progressBar.style.transition = `transform ${ms}ms linear`;
                progressBar.style.transform = 'scaleX(1)';
            }
        }

        function advance() {
            running = false;
            remaining = DWELL;
            if (!route.selectTab) return;
            autoAdvance = true;
            route.selectTab((selectedIndex() + 1) % stops.length);
            autoAdvance = false;
        }

        function stopClock() {
            if (!running) return;
            running = false;
            clearTimeout(timer);
            remaining = Math.max(0, remaining - (performance.now() - runStart));
            setBar(1 - remaining / DWELL);
        }

        function syncLoop() {
            if (!(playing && visible && !document.hidden && !phone.matches)) {
                stopClock();
                return;
            }
            if (running) return;
            running = true;
            runStart = performance.now();
            setBar(1 - remaining / DWELL, remaining);
            timer = setTimeout(advance, remaining);
        }

        function resetClock() {
            stopClock();
            remaining = DWELL;
            setBar(0);
            syncLoop();
        }

        document.addEventListener('visibilitychange', syncLoop);
        phone.addEventListener('change', syncLoop);

        function setPlaying(on) {
            playing = on;
            if (toggle) {
                toggle.setAttribute('aria-pressed', String(on));
                toggle.setAttribute('aria-label', on ? 'Pause autopilot' : 'Resume autopilot');
                if (toggleLabel) toggleLabel.textContent = on ? 'Autopilot on' : 'Paused · reading';
                if (toggleIcon) toggleIcon.className = on ? 'fas fa-pause' : 'fas fa-play';
            }
            syncLoop();
        }

        route.addEventListener('tabchange', (e) => {
            markPassed(e.detail.index);
            if (started) driveTo(parkAt(e.detail.index));
            // A waypoint picked by hand means the visitor wants to read it.
            if (!autoAdvance && started && playing) setPlaying(false);
            resetClock();
        });

        route.querySelectorAll('[data-route-next]').forEach(btn => {
            btn.addEventListener('click', () => {
                if (route.selectTab) route.selectTab((selectedIndex() + 1) % stops.length, true);
            });
        });

        if (toggle) toggle.addEventListener('click', () => setPlaying(!playing));

        place(0);
        markPassed(selectedIndex());
        setPlaying(playing);

        const begin = () => {
            if (started) return;
            started = true;
            driveTo(parkAt(selectedIndex()));
        };
        if ('IntersectionObserver' in window) {
            new IntersectionObserver((entries) => {
                visible = entries.some(entry => entry.isIntersecting);
                if (visible) begin();
                syncLoop();
            }, { threshold: 0.25 }).observe(route);
        } else {
            visible = true;
            begin();
            syncLoop();
        }
    });

    // ==========================================
    // 7. TOAST + CLIPBOARD + SHARE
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
    // 8. DIALOGS (project, certificate)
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
        const tabLink = e.target.closest('[data-select-tab]');
        if (tabLink) document.getElementById(tabLink.dataset.selectTab)?.click();
    });

    // Project details
    const projectModal = document.getElementById('projectModal');
    const coverStatus = new Map();

    function showCover(slug) {
        const cover = document.getElementById('projectModalCover');
        if (!cover) return;
        cover.replaceChildren();
        cover.hidden = true;
        if (!slug || coverStatus.get(slug) === false) return;
        const img = new Image();
        img.alt = '';
        img.decoding = 'async';
        img.addEventListener('load', () => {
            coverStatus.set(slug, true);
            if (projectModal && projectModal.dataset.slug === slug) cover.hidden = false;
        }, { once: true });
        img.addEventListener('error', () => coverStatus.set(slug, false), { once: true });
        img.src = `images/projects/${slug}.webp`;
        cover.appendChild(img);
    }

    function openProject(card) {
        if (!card || !projectModal) return;
        const text = (selector) => (card.querySelector(selector)?.textContent || '').trim();
        const setText = (id, value) => {
            const el = document.getElementById(id);
            if (el) el.textContent = value;
        };

        projectModal.dataset.slug = card.dataset.slug || '';
        setText('projectModalEyebrow', text('.project-eyebrow'));
        setText('projectModalTitle', text('.project-subtitle') || text('.project-title'));
        setText('projectModalMeta', text('.project-meta'));
        showCover(card.dataset.slug);

        const content = document.getElementById('projectModalContent');
        const more = card.querySelector('template.project-more');
        if (content) {
            content.replaceChildren();
            if (more) content.appendChild(more.content.cloneNode(true));
            else content.textContent = text('.project-summary');
        }

        const tech = document.getElementById('projectModalTech');
        if (tech) tech.replaceChildren(...[...card.querySelectorAll('.project-tech li')].map(li => li.cloneNode(true)));

        openDialog(projectModal);
        const body = projectModal.querySelector('.modal-card');
        if (body) body.scrollTop = 0;
    }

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
            if (titleEl) titleEl.textContent = title;
            openDialog(certModal);
        });
    });

    // ==========================================
    // 9. PROJECTS COVERFLOW
    // ==========================================
    let coverflowGoTo = null;

    document.querySelectorAll('[data-coverflow]').forEach(flow => {
        const stage = flow.querySelector('.coverflow-stage');
        const cards = stage ? [...stage.querySelectorAll('.project-card')] : [];
        const n = cards.length;
        if (!n) return;
        const dotsWrap = flow.querySelector('[data-dots]');
        const count = flow.querySelector('[data-count]');
        const prev = flow.querySelector('[data-prev]');
        const next = flow.querySelector('[data-next]');
        const titleOf = (card) => (card.querySelector('.project-title')?.textContent || '').trim();
        let active = 0;

        const dots = cards.map((card, i) => {
            const dot = document.createElement('button');
            dot.type = 'button';
            dot.className = 'coverflow-dot';
            dot.setAttribute('aria-label', `Show project ${i + 1}: ${titleOf(card)}`);
            dot.addEventListener('click', () => go(i));
            if (dotsWrap) dotsWrap.appendChild(dot);
            return dot;
        });

        function layout() {
            const spacing = Math.min(stage.clientWidth * 0.24, 250);
            const narrow = stage.clientWidth < 600;
            cards.forEach((card, i) => {
                let offset = i - active;
                if (offset > n / 2) offset -= n;
                if (offset < -n / 2) offset += n;
                const abs = Math.abs(offset);
                const scale = abs === 0 ? 1 : abs === 1 ? 0.84 : 0.7;
                const x = offset * spacing * (abs >= 2 ? 0.9 : 1);
                card.style.transform = `translateX(calc(-50% + ${x.toFixed(1)}px)) scale(${scale})`;
                card.style.zIndex = String(10 - abs);
                card.style.opacity = abs === 0 ? '1' : abs === 1 ? (narrow ? '0.3' : '0.55') : (narrow ? '0' : '0.22');
                card.style.filter = abs === 0 ? 'none' : `saturate(0.6) brightness(${abs === 1 ? 0.8 : 0.6})`;
                card.classList.toggle('is-active', abs === 0);
                card.classList.toggle('is-far', abs > 2);
                card.setAttribute('aria-hidden', String(abs !== 0));
                card.querySelectorAll('button, a').forEach(el => { el.tabIndex = abs === 0 ? 0 : -1; });
            });
            dots.forEach((dot, i) => dot.setAttribute('aria-current', String(i === active)));
            if (count) count.textContent = `${pad(active + 1)} / ${pad(n)} · ${titleOf(cards[active])}`;
        }

        function go(index, keepFocus) {
            const hadFocus = keepFocus && cards[active].contains(document.activeElement);
            active = (index + n) % n;
            layout();
            if (hadFocus) {
                const btn = cards[active].querySelector('.project-open');
                if (btn) btn.focus({ preventScroll: true });
            }
        }

        coverflowGoTo = (slug) => {
            const i = cards.findIndex(card => card.dataset.slug === slug);
            if (i >= 0) go(i);
            return cards[i];
        };

        let swiped = false;
        cards.forEach((card, i) => {
            // Capture phase: a click on a side card brings it to the front instead of opening it.
            card.addEventListener('click', (e) => {
                if (swiped || i !== active) {
                    e.preventDefault();
                    e.stopPropagation();
                    if (!swiped) go(i);
                }
            }, true);
            const btn = card.querySelector('.project-open');
            if (btn) btn.addEventListener('click', () => openProject(card));
        });

        if (prev) prev.addEventListener('click', () => go(active - 1));
        if (next) next.addEventListener('click', () => go(active + 1));

        stage.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowRight') { e.preventDefault(); go(active + 1, true); }
            if (e.key === 'ArrowLeft') { e.preventDefault(); go(active - 1, true); }
        });

        let startX = null;
        let startY = null;
        stage.addEventListener('pointerdown', (e) => {
            swiped = false;
            startX = e.clientX;
            startY = e.clientY;
        });
        stage.addEventListener('pointerup', (e) => {
            if (startX === null) return;
            const dx = e.clientX - startX;
            const dy = e.clientY - startY;
            startX = null;
            if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
                swiped = true;
                go(active + (dx < 0 ? 1 : -1));
                setTimeout(() => { swiped = false; }, 0);
            }
        });
        stage.addEventListener('pointercancel', () => { startX = null; });

        let resizeTimer;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(layout, 120);
        });
        layout();
    });

    document.querySelectorAll('[data-open-project]').forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            const slug = trigger.dataset.openProject;
            const card = coverflowGoTo ? coverflowGoTo(slug) : document.querySelector(`.project-card[data-slug="${slug}"]`);
            openProject(card);
        });
    });

    // ==========================================
    // 10. OPTIONAL ASSETS (images, CV, certificates)
    // ==========================================
    function imageFailed(img) {
        const mode = img.dataset.fallback;
        if (mode === 'hide') img.hidden = true;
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
    // 11. PHOTO DUMP (vertical marquee, pausable)
    // ==========================================
    const dump = document.querySelector('[data-photo-dump]');
    if (dump) {
        const track = dump.querySelector('.photo-dump-track');
        const toggle = dump.querySelector('[data-dump-toggle]');
        const layoutEl = dump.closest('.passions-layout');
        const imgs = track ? [...track.querySelectorAll('img')] : [];

        const settle = (img) => new Promise(resolve => {
            if (img.complete) return resolve();
            img.addEventListener('load', resolve, { once: true });
            img.addEventListener('error', resolve, { once: true });
        });

        Promise.all(imgs.map(settle)).then(() => {
            const photos = [...track.querySelectorAll('.dump-photo')].filter(fig => {
                const img = fig.querySelector('img');
                const ok = img && img.naturalWidth > 0;
                if (!ok) fig.remove();
                return ok;
            });
            if (!photos.length) return;
            dump.hidden = false;
            if (layoutEl) layoutEl.classList.add('has-photos');

            if (reduceMotion.matches) {
                dump.classList.add('static');
                if (toggle) toggle.hidden = true;
                return;
            }
            photos.forEach(fig => {
                const clone = fig.cloneNode(true);
                clone.setAttribute('aria-hidden', 'true');
                track.appendChild(clone);
            });
            dump.style.setProperty('--dump-duration', `${Math.max(24, photos.length * 8)}s`);

            if (toggle) {
                toggle.addEventListener('click', () => {
                    const paused = dump.classList.toggle('paused');
                    toggle.setAttribute('aria-pressed', String(paused));
                    toggle.querySelector('i').className = paused ? 'fas fa-play' : 'fas fa-pause';
                    toggle.querySelector('span').textContent = paused ? 'Play' : 'Pause';
                });
            }
        });
    }

    // ==========================================
    // 12. FOOTER YEAR
    // ==========================================
    document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });

    // ==========================================
    // 13. HERO ROLES (typed, one hat at a time)
    // ==========================================
    const typed = document.querySelector('.role-typed[data-roles]');
    if (typed && !reduceMotion.matches) {
        const roles = typed.dataset.roles.split('|').map(r => r.trim()).filter(Boolean);
        let roleIndex = 0;
        let chars = roles[0].length;
        let deleting = true;

        const tick = () => {
            const role = roles[roleIndex];
            chars += deleting ? -1 : 1;
            typed.textContent = role.slice(0, chars);
            let delay = deleting ? 35 : 70;
            if (!deleting && chars === role.length) {
                deleting = true;
                delay = 2200;
            } else if (deleting && chars === 0) {
                deleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                delay = 400;
            }
            setTimeout(tick, delay);
        };
        if (roles.length > 1) setTimeout(tick, 2600);
    }

    // ==========================================
    // 14. PHONE: EXPERIENCE ACCORDION (panel opens under its tab)
    // ==========================================
    const xp = document.querySelector('.xp');
    const xpTabsWrap = xp?.querySelector('.xp-tabs');
    const xpPanelsWrap = xp?.querySelector('.xp-panels');
    if (xp && xpTabsWrap && xpPanelsWrap) {
        const xpTabs = [...xpTabsWrap.querySelectorAll('[role="tab"]')];
        const panelOf = (tab) => document.getElementById(tab.getAttribute('aria-controls'));
        let wasSelected = false;
        let wasCollapsed = false;
        let forceOpen = false;

        const syncExpanded = () => {
            xpTabs.forEach(tab => {
                if (!phone.matches) {
                    tab.removeAttribute('aria-expanded');
                    return;
                }
                const open = tab.getAttribute('aria-selected') === 'true' && !xp.classList.contains('is-collapsed');
                tab.setAttribute('aria-expanded', String(open));
            });
        };

        const layout = () => {
            xpTabs.forEach(tab => {
                const panel = panelOf(tab);
                if (!panel) return;
                if (phone.matches) tab.after(panel);
                else xpPanelsWrap.appendChild(panel);
            });
            xp.classList.toggle('is-collapsed', phone.matches);
            syncExpanded();
        };

        // Links like "Founder & PM of FitMax" click the tab for you; they should always open it.
        document.addEventListener('click', (e) => {
            if (e.target.closest('[data-select-tab]')) forceOpen = true;
        }, true);
        document.addEventListener('click', () => { forceOpen = false; });
        // Capture phase: read the state before the tabs module selects the tab.
        xpTabsWrap.addEventListener('click', (e) => {
            const tab = e.target.closest('[role="tab"]');
            wasSelected = !!tab && !forceOpen && tab.getAttribute('aria-selected') === 'true';
            wasCollapsed = xp.classList.contains('is-collapsed');
            forceOpen = false;
        }, true);
        // Keyboard selection (arrow keys) should show the chosen panel.
        xp.addEventListener('tabchange', () => {
            if (phone.matches) xp.classList.remove('is-collapsed');
            syncExpanded();
        });
        xpTabsWrap.addEventListener('click', (e) => {
            const tab = e.target.closest('[role="tab"]');
            if (!tab || !phone.matches) return;
            xp.classList.toggle('is-collapsed', wasSelected && !wasCollapsed);
            syncExpanded();
            const top = tab.getBoundingClientRect().top;
            if (top < 0 || top > window.innerHeight * 0.6) tab.scrollIntoView({ block: 'start', behavior: scrollBehavior() });
        });

        layout();
        phone.addEventListener('change', layout);
    }

    // ==========================================
    // 15. PHONE: COLLAPSIBLE CARDS (certifications, courses, leadership)
    // ==========================================
    document.querySelectorAll('[data-m-acc]').forEach(item => {
        const head = item.querySelector('[data-m-acc-head]');
        if (!head) return;
        const setOpen = (open) => {
            item.classList.toggle('is-m-open', open);
            item.classList.toggle('is-m-collapsed', !open);
            head.setAttribute('aria-expanded', String(open));
        };
        const sync = () => {
            if (phone.matches) {
                head.setAttribute('role', 'button');
                head.tabIndex = 0;
                setOpen(false);
                return;
            }
            item.classList.remove('is-m-open', 'is-m-collapsed');
            ['role', 'tabindex', 'aria-expanded'].forEach(attr => head.removeAttribute(attr));
        };
        item.addEventListener('click', (e) => {
            if (!phone.matches || e.target.closest('a, button')) return;
            setOpen(!item.classList.contains('is-m-open'));
        });
        head.addEventListener('keydown', (e) => {
            if (!phone.matches || (e.key !== 'Enter' && e.key !== ' ')) return;
            e.preventDefault();
            setOpen(!item.classList.contains('is-m-open'));
        });
        sync();
        phone.addEventListener('change', sync);
    });
});
