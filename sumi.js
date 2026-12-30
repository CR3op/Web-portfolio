const THEME_KEY = 'sumi-manga-theme';
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const params = new URLSearchParams(window.location.search);

/* ==========================================================================
   Theme Toggle & Persistence (Dark / Light Manga Ink)
   ========================================================================== */
function syncThemeUI(isLight) {
    document.body.classList.toggle('manga-light', isLight);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', isLight ? '#F6F5F0' : '#131313');

    const btn = document.getElementById('mode-toggle');
    const label = document.getElementById('mode-label');
    const icon = document.getElementById('mode-icon');
    if (btn) btn.setAttribute('aria-pressed', String(isLight));
    if (label) label.textContent = isLight ? 'MANGA INK: LIGHT' : 'MANGA INK: DARK';
    if (icon) icon.textContent = isLight ? 'dark_mode' : 'contrast';
}

function initThemeToggle() {
    const modeParam = params.get('mode');
    if (modeParam === 'light' || modeParam === 'dark') {
        syncThemeUI(modeParam === 'light');
    } else {
        syncThemeUI(document.body.classList.contains('manga-light'));
    }

    const btn = document.getElementById('mode-toggle');
    if (!btn) return;
    btn.addEventListener('click', () => {
        const nextLight = !document.body.classList.contains('manga-light');
        syncThemeUI(nextLight);
        try {
            localStorage.setItem(THEME_KEY, nextLight ? 'light' : 'dark');
        } catch (_) {
            // Storage may be blocked in strict privacy contexts.
        }
    });
}

/* ==========================================================================
   Footer Year
   ========================================================================== */
function initFooterYear() {
    const year = document.getElementById('footer-year');
    if (year) year.textContent = String(new Date().getFullYear());
}

/* ==========================================================================
   Legacy V2.0 Single-Page Hash Redirects
   ========================================================================== */
function initLegacyHashRedirect() {
    if (!document.body.classList.contains('page-home')) return;
    const hashMap = {
        '#contact': 'contact.html',
        '#projects': 'projects.html',
        '#about': 'about.html',
        '#experience': 'about.html',
        '#skills': 'about.html#skills'
    };
    const target = hashMap[window.location.hash];
    if (target) window.location.replace(target);
}

/* ==========================================================================
   Home Angled Stack (Triple Vertical Slash Spread)
   ========================================================================== */
function initHomeStack() {
    const stage = document.getElementById('st');
    if (!stage) return;

    const panels = stage.querySelectorAll('.pl');
    const bubbles = stage.querySelectorAll('.bb');

    function highlight(id) {
        stage.classList.toggle('act', Boolean(id));
        panels.forEach(p => p.classList.toggle('hv', p.dataset.p === id));
        bubbles.forEach(b => b.classList.toggle('hv', b.dataset.b === id));
    }

    function navigate(panelEl, event) {
        const href = panelEl.getAttribute('href');
        if (!href) return;
        if (prefersReducedMotion || event.metaKey || event.ctrlKey || event.shiftKey) {
            window.location.href = href;
            return;
        }
        event.preventDefault();
        stage.classList.add('lv');
        panelEl.classList.add('go');
        const bubble = stage.querySelector('.bb[data-b="' + panelEl.dataset.p + '"]');
        if (bubble) bubble.classList.add('go');
        setTimeout(() => { window.location.href = href; }, 220);
    }

    function setBadgePose(panel, badge, nx, ny) {
        if (!badge) return;
        panel.classList.add('is-tracking');
        badge.style.setProperty('--ry', (nx * 14).toFixed(2) + 'deg');
        badge.style.setProperty('--rx', (-ny * 9).toFixed(2) + 'deg');
        badge.style.setProperty('--tx', (nx * 11).toFixed(2) + 'px');
        badge.style.setProperty('--ty', (ny * 7).toFixed(2) + 'px');
    }

    function resetBadgePose(panel, badge) {
        panel.classList.remove('is-tracking');
        if (!badge) return;
        badge.style.setProperty('--ry', '0deg');
        badge.style.setProperty('--rx', '0deg');
        badge.style.setProperty('--tx', '0px');
        badge.style.setProperty('--ty', '0px');
    }

    panels.forEach(panel => {
        const id = panel.dataset.p;
        const badge = panel.querySelector('.cb-stage');
        let rafId = 0;
        let curX = 0;
        let curY = 0;
        let targetX = 0;
        let targetY = 0;

        function tick() {
            curX += (targetX - curX) * 0.22;
            curY += (targetY - curY) * 0.22;
            setBadgePose(panel, badge, curX, curY);
            if (Math.abs(targetX - curX) > 0.01 || Math.abs(targetY - curY) > 0.01) {
                rafId = requestAnimationFrame(tick);
            } else {
                rafId = 0;
            }
        }

        function stopTracking() {
            if (rafId) {
                cancelAnimationFrame(rafId);
                rafId = 0;
            }
            curX = 0;
            curY = 0;
            targetX = 0;
            targetY = 0;
            resetBadgePose(panel, badge);
        }

        panel.addEventListener('pointerenter', e => {
            if (e.pointerType === 'touch') return;
            highlight(id);
        });
        panel.addEventListener('focus', () => highlight(id));
        panel.addEventListener('pointermove', e => {
            if (prefersReducedMotion || !badge || e.pointerType === 'touch') return;
            const rect = badge.getBoundingClientRect();
            const halfW = Math.max(rect.width * 0.85, 80);
            const halfH = Math.max(rect.height * 0.85, 90);
            const nx = Math.max(-1, Math.min(1, (e.clientX - (rect.left + rect.width / 2)) / halfW));
            const ny = Math.max(-1, Math.min(1, (e.clientY - (rect.top + rect.height / 2)) / halfH));
            targetX = nx;
            targetY = ny;
            if (!rafId) rafId = requestAnimationFrame(tick);
        });
        panel.addEventListener('pointerleave', e => {
            if (e.pointerType === 'touch') return;
            stopTracking();
            highlight(null);
        });
        panel.addEventListener('blur', () => {
            stopTracking();
            highlight(null);
        });
        panel.addEventListener('click', e => navigate(panel, e));
    });

    bubbles.forEach(bubble => {
        const id = bubble.dataset.b;
        const target = stage.querySelector('.pl[data-p="' + id + '"]');
        bubble.addEventListener('pointerenter', e => {
            if (e.pointerType === 'touch') return;
            highlight(id);
        });
        bubble.addEventListener('pointerleave', e => {
            if (e.pointerType === 'touch') return;
            highlight(null);
        });
        if (target) bubble.addEventListener('click', e => navigate(target, e));
    });

    window.addEventListener('pageshow', () => {
        stage.classList.remove('lv', 'act');
        panels.forEach(p => p.classList.remove('go', 'hv', 'is-tracking'));
        bubbles.forEach(b => b.classList.remove('go', 'hv'));
    });

    const hoverParam = params.get('hover');
    if (hoverParam && ['1', '2', '3'].includes(hoverParam)) {
        highlight(hoverParam);
        const targetPanel = stage.querySelector('.pl[data-p="' + hoverParam + '"]');
        const badge = targetPanel && targetPanel.querySelector('.cb-stage');
        if (targetPanel && badge && !prefersReducedMotion) {
            const dir = params.get('dir') === 'left' ? -1 : 1;
            setBadgePose(targetPanel, badge, dir * 0.82, 0.36);
        }
    }
}

/* ==========================================================================
   Project Gallery — Filter Tabs & Whole-Panel Pop-Out Hover
   ========================================================================== */
function initProjectsPage() {
    if (!document.body.classList.contains('page-projects')) return;
    const stack = document.querySelector('.mstack');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const items = document.querySelectorAll('.pw, .p4');
    const panels = document.querySelectorAll('[data-panel]');
    if (!stack) return;

    function clearHover() {
        stack.classList.remove('has-hov');
        document.querySelectorAll('.is-hov, .tier-top').forEach(el => {
            el.classList.remove('is-hov', 'tier-top');
        });
    }

    function setHover(el, on) {
        const target = el.closest('.pw') || el;
        const tier = el.closest('.su, .scw');
        if (on) {
            if (target.classList.contains('dim')) return;
            clearHover();
            stack.classList.add('has-hov');
            target.classList.add('is-hov');
            if (tier) tier.classList.add('tier-top');
        } else if (target.classList.contains('is-hov')) {
            clearHover();
        }
    }

    panels.forEach(panel => {
        if (canHover) {
            panel.addEventListener('mouseenter', () => setHover(panel, true));
            panel.addEventListener('mouseleave', () => setHover(panel, false));
        }
        panel.addEventListener('focusin', () => setHover(panel, true));
        panel.addEventListener('focusout', () => setHover(panel, false));
    });

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const cat = btn.dataset.cat;
            filterButtons.forEach(other => {
                const active = other === btn;
                other.classList.toggle('is-active', active);
                other.setAttribute('aria-selected', String(active));
            });
            items.forEach(item => {
                const dimmed = cat !== 'all' && item.dataset.cat !== cat;
                item.classList.toggle('dim', dimmed);
                if (dimmed && item.classList.contains('is-hov')) clearHover();
            });
        });
    });

    const hoverParam = params.get('hover');
    if (hoverParam) {
        const el = document.querySelector('[data-panel="' + hoverParam + '"]');
        if (el) setHover(el, true);
    }
}

/* ==========================================================================
   About Me & Skills — Scoped Whole-Panel Pop-Out Hover
   ========================================================================== */
function initAboutPage() {
    if (!document.body.classList.contains('page-about')) return;
    const panels = document.querySelectorAll('[data-panel]');

    function clearHover() {
        document.querySelectorAll('.has-hov, .is-hov, .tier-top').forEach(el => {
            el.classList.remove('has-hov', 'is-hov', 'tier-top');
        });
    }

    function setHover(el, on) {
        const stack = el.closest('.mstack');
        const tier = el.closest('.t1, .t2, .t3, .t4');
        if (on) {
            clearHover();
            if (stack) stack.classList.add('has-hov');
            el.classList.add('is-hov');
            if (tier) tier.classList.add('tier-top');
        } else if (el.classList.contains('is-hov')) {
            clearHover();
        }
    }

    panels.forEach(panel => {
        if (canHover) {
            panel.addEventListener('mouseenter', () => setHover(panel, true));
            panel.addEventListener('mouseleave', () => setHover(panel, false));
        }
        panel.addEventListener('focusin', () => setHover(panel, true));
        panel.addEventListener('focusout', () => setHover(panel, false));
    });

    const hoverParam = params.get('hover');
    if (hoverParam) {
        const el = document.querySelector('[data-panel="' + hoverParam + '"]');
        if (el) setHover(el, true);
    }
}

/* ==========================================================================
   Contact — Transmission Form & Slanted Panel Hover
   ========================================================================== */
function initContactPage() {
    if (!document.body.classList.contains('page-contact')) return;
    const form = document.getElementById('contact-form');
    const status = document.getElementById('transmit-status');
    if (form && status) {
        if (params.get('submitted') === '1') status.hidden = false;
        form.addEventListener('submit', e => {
            e.preventDefault();
            status.hidden = false;
            status.focus();
        });
    }

    const stack = document.querySelector('.mstack');
    const panels = document.querySelectorAll('[data-panel]');
    if (!stack) return;

    function clearHover() {
        stack.classList.remove('has-hov');
        document.querySelectorAll('.is-hov, .tier-top').forEach(el => {
            el.classList.remove('is-hov', 'tier-top');
        });
    }

    function setHover(el, on) {
        const target = el.closest('.pw') || el;
        const tier = el.closest('.t2');
        if (on) {
            clearHover();
            stack.classList.add('has-hov');
            target.classList.add('is-hov');
            if (tier) tier.classList.add('tier-top');
        } else if (target.classList.contains('is-hov')) {
            clearHover();
        }
    }

    panels.forEach(panel => {
        if (canHover) {
            panel.addEventListener('mouseenter', () => setHover(panel, true));
            panel.addEventListener('mouseleave', () => setHover(panel, false));
        }
        panel.addEventListener('focusin', () => setHover(panel, true));
        panel.addEventListener('focusout', () => setHover(panel, false));
    });

    const hoverParam = params.get('hover');
    if (hoverParam) {
        const el = document.querySelector('[data-panel="' + hoverParam + '"]');
        if (el) setHover(el, true);
    }
}

/* ==========================================================================
   Scroll-Triggered Manga Panel Fade-In Reveal
   ========================================================================== */
function initScrollReveal() {
    if (prefersReducedMotion || !('IntersectionObserver' in window)) return;

    const selector = document.body.classList.contains('page-home')
        ? '.pl'
        : document.body.classList.contains('page-projects')
            ? '.pw, .p4'
            : document.body.classList.contains('page-about')
                ? '.mp'
                : document.body.classList.contains('page-contact')
                    ? '.c1, .pw'
                    : '';
    if (!selector) return;

    const targets = Array.from(document.querySelectorAll(selector));
    if (!targets.length) return;

    const vh = window.innerHeight || document.documentElement.clientHeight;
    const pending = [];

    targets.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top >= vh * 0.94) {
            el.setAttribute('data-reveal', '');
            el.classList.add('reveal-pending');
            pending.push(el);
        }
    });

    if (!pending.length) return;

    let revealOrder = 0;
    const revealEl = el => {
        if (!el.classList.contains('reveal-pending') || el.classList.contains('is-visible')) return;
        const delay = Math.min((revealOrder++) * 55, 165);
        setTimeout(() => {
            el.classList.add('is-visible');
            setTimeout(() => {
                el.classList.remove('reveal-pending', 'is-visible');
                el.removeAttribute('data-reveal');
            }, 600);
        }, delay);
    };

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                revealEl(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.06, rootMargin: '0px 0px -16px 0px' });

    pending.forEach(el => observer.observe(el));

    // Reveal any panels already scrolled past during fast programmatic/user jumps
    const sweepPassed = () => {
        const limit = (window.innerHeight || document.documentElement.clientHeight) * 0.98;
        pending.forEach(el => {
            if (el.classList.contains('reveal-pending') && el.getBoundingClientRect().top < limit) {
                revealEl(el);
                observer.unobserve(el);
            }
        });
    };
    window.addEventListener('scroll', sweepPassed, { passive: true });
}

document.addEventListener('DOMContentLoaded', () => {
    initLegacyHashRedirect();
    initThemeToggle();
    initFooterYear();
    initHomeStack();
    initProjectsPage();
    initAboutPage();
    initContactPage();
    initScrollReveal();
});
