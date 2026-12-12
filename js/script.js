'use strict';

/* =========================================================
   CONFIGURACIÓN — edita aquí sin tocar el resto del código
   ========================================================= */
const SITE = {
    email: 'paltacat@gmail.com',

    // true = muestra el aviso "Available for studio & freelance work"
    openToWork: true,

    // Deja un link vacío ('') para ocultarlo en la página.
    links: {
        instagram: 'https://www.instagram.com/avocado_catt/',
        twitter: 'https://twitter.com/AvocadoCatt',
        vimeo: 'https://vimeo.com/1186428886',
        linkedin: 'https://cl.linkedin.com/in/ignacia-vidal',
        artstation: '', // ej: 'https://www.artstation.com/tu-usuario'
        cv: '',         // ej: 'assets/CV-Ignacia-Vidal.pdf' (sube el PDF a esa carpeta)
    },
};

// Categorías del filtro (el orden aquí = orden de los botones)
const CATEGORIES = [
    { id: 'all', label: 'All' },
    { id: 'personal', label: 'Personal' },
    { id: 'vis', label: 'Visual development' },
    { id: 'char', label: 'Character design' },
];

/*
 * OBRAS DE LA GALERÍA (se muestran en este orden).
 * Para agregar una obra nueva:
 *   1. Copia la imagen a assets/images/ (ej: img61.png)
 *   2. Ejecuta: python scripts/generate_thumbs.py
 *   3. Agrega una línea aquí con su ancho (w) y alto (h) en píxeles,
 *      su categoría (vis | char | personal) y un título opcional.
 */
const WORKS = [
    // --- Personal ---
    { file: 'img60.png', w: 5372, h: 2827, cat: 'personal', title: '' },
    { file: 'img39.png', w: 2100, h: 1182, cat: 'personal', title: '' },
    { file: 'img57.png', w: 1957, h: 1949, cat: 'personal', title: '' },
    { file: 'img1.jpg', w: 1920, h: 2157, cat: 'personal', title: '' },
    { file: 'img2.jpg', w: 1920, h: 2157, cat: 'personal', title: '' },
    { file: 'img3.jpg', w: 665, h: 1031, cat: 'personal', title: '' },
    { file: 'img4.jpg', w: 665, h: 1031, cat: 'personal', title: '' },
    { file: 'img5.jpg', w: 1078, h: 1080, cat: 'personal', title: '' },
    { file: 'img6.jpg', w: 1801, h: 1941, cat: 'personal', title: '' },
    { file: 'img7.png', w: 698, h: 830, cat: 'personal', title: '' },
    { file: 'img11.png', w: 798, h: 1040, cat: 'personal', title: '' },
    { file: 'img14.png', w: 1920, h: 1080, cat: 'personal', title: '' },
    { file: 'img24.png', w: 1472, h: 1676, cat: 'personal', title: '' },
    { file: 'img26.png', w: 1920, h: 1080, cat: 'personal', title: '' },
    { file: 'img28.png', w: 3295, h: 5091, cat: 'personal', title: '' },
    // --- Visual development ---
    { file: 'img10.png', w: 3295, h: 5091, cat: 'vis', title: 'Personal Battery — poster' },
    { file: 'img9.png', w: 1920, h: 1080, cat: 'vis', title: '' },
    { file: 'img46.png', w: 1920, h: 1080, cat: 'vis', title: '' },
    { file: 'img45.png', w: 1920, h: 1080, cat: 'vis', title: '' },
    { file: 'img12.png', w: 1920, h: 1080, cat: 'vis', title: '' },
    { file: 'img16.png', w: 3411, h: 910, cat: 'vis', title: '' },
    { file: 'img8.png', w: 1920, h: 1080, cat: 'vis', title: '' },
    { file: 'img17.png', w: 1920, h: 1080, cat: 'vis', title: '' },
    { file: 'img18.png', w: 1920, h: 1080, cat: 'vis', title: '' },
    { file: 'img19.png', w: 1920, h: 1080, cat: 'vis', title: '' },
    { file: 'img20.png', w: 1920, h: 1080, cat: 'vis', title: '' },
    { file: 'img22.png', w: 1920, h: 1080, cat: 'vis', title: '' },
    { file: 'img25.png', w: 1920, h: 1080, cat: 'vis', title: '' },
    { file: 'img27.png', w: 3840, h: 1080, cat: 'vis', title: '' },
    { file: 'img44.png', w: 1920, h: 1080, cat: 'vis', title: '' },
    // --- Character design ---
    { file: 'img56.png', w: 4554, h: 1080, cat: 'char', title: '' },
    { file: 'img59.png', w: 4840, h: 4000, cat: 'char', title: '' },
    { file: 'img58.png', w: 7183, h: 4000, cat: 'char', title: '' },
    { file: 'img29.png', w: 11811, h: 6482, cat: 'char', title: '' },
    { file: 'img30.png', w: 3840, h: 2160, cat: 'char', title: 'Carnage Project — character sheet' },
    { file: 'img31.png', w: 3840, h: 2160, cat: 'char', title: 'Carnage Project — character sheet' },
    { file: 'img32.png', w: 3840, h: 2160, cat: 'char', title: 'Carnage Project — character sheet' },
    { file: 'img33.png', w: 3840, h: 2160, cat: 'char', title: 'Carnage Project — character sheet' },
    { file: 'img34.png', w: 3840, h: 2160, cat: 'char', title: 'Carnage Project — character sheet' },
    { file: 'img35.png', w: 3840, h: 2160, cat: 'char', title: 'Carnage Project — character sheet' },
    { file: 'img36.png', w: 3840, h: 2160, cat: 'char', title: 'Carnage Project — character sheet' },
    { file: 'img37.png', w: 3840, h: 2160, cat: 'char', title: 'Carnage Project — character sheet' },
    { file: 'img38.png', w: 3840, h: 2160, cat: 'char', title: 'Carnage Project — character sheet' },
    { file: 'img40.png', w: 4057, h: 2283, cat: 'char', title: '' },
    { file: 'img41.png', w: 1920, h: 1080, cat: 'char', title: '' },
    { file: 'img42.png', w: 1920, h: 1080, cat: 'char', title: '' },
    { file: 'img43.png', w: 1920, h: 1080, cat: 'char', title: '' },
    { file: 'img47.png', w: 1920, h: 1080, cat: 'char', title: '' },
    { file: 'img48.png', w: 1920, h: 1080, cat: 'char', title: '' },
    { file: 'img49.png', w: 1920, h: 1080, cat: 'char', title: '' },
    { file: 'img50.png', w: 1920, h: 1080, cat: 'char', title: '' },
    { file: 'img51.png', w: 1920, h: 1080, cat: 'char', title: '' },
    { file: 'img52.png', w: 1920, h: 1080, cat: 'char', title: '' },
    { file: 'img53.png', w: 1920, h: 1080, cat: 'char', title: '' },
    { file: 'img54.png', w: 1920, h: 1080, cat: 'char', title: '' },
    { file: 'img55.png', w: 1920, h: 1080, cat: 'char', title: '' },
];

/* =========================================================
   Desde aquí hacia abajo: lógica del sitio
   ========================================================= */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const stemOf = (file) => file.replace(/\.[^.]+$/, '');
const thumbSrc = (w) => `assets/images/thumbs/${stemOf(w.file)}.webp`;
const largeSrc = (w) => `assets/images/large/${stemOf(w.file)}.webp`;
const originalSrc = (w) => `assets/images/${w.file}`;
const categoryLabel = (id) => (CATEGORIES.find((c) => c.id === id) || {}).label || '';
const altText = (w) => `${w.title || categoryLabel(w.cat)} — artwork by Ignacia Vidal`;

/* ---------- Links y datos de contacto desde SITE ---------- */
(function applySiteConfig() {
    $$('[data-link]').forEach((el) => {
        const url = SITE.links[el.dataset.link];
        const li = el.closest('li');
        if (url) {
            el.href = url;
            el.hidden = false;
            if (li) li.hidden = false;
        } else {
            el.hidden = true;
            if (li) li.hidden = true;
        }
    });

    $$('[data-email]').forEach((el) => {
        el.href = `mailto:${SITE.email}`;
        const text = $('[data-email-text]', el);
        if (text) text.textContent = SITE.email;
        else if (!el.querySelector('span')) {
            // Mantiene el ícono y reemplaza solo el texto
            const last = el.lastChild;
            if (last && last.nodeType === Node.TEXT_NODE) last.textContent = ` ${SITE.email} `;
        }
    });

    $$('[data-open-to-work]').forEach((el) => {
        el.hidden = !SITE.openToWork;
    });
})();

/* ---------- Header: fondo al hacer scroll + link activo ---------- */
const header = $('#site-header');
const navLinks = $$('.nav a[href^="#"]');
const navSections = navLinks
    .map((a) => document.getElementById(a.getAttribute('href').slice(1)))
    .filter(Boolean);

function updateActiveNav() {
    const line = window.scrollY + window.innerHeight * 0.4;
    let current = null;
    navSections.forEach((sec) => {
        if (sec.getBoundingClientRect().top + window.scrollY <= line) current = sec;
    });
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    if (atBottom) current = navSections[navSections.length - 1];
    navLinks.forEach((a) => {
        const active = !!current && a.getAttribute('href') === `#${current.id}`;
        a.classList.toggle('is-active', active);
        if (active) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
    });
}

let scrollTicking = false;
function onScroll() {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
        header.classList.toggle('is-scrolled', window.scrollY > 24);
        updateActiveNav();
        scrollTicking = false;
    });
}
window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', onScroll);
onScroll();

/* ---------- Menú móvil ---------- */
(function mobileMenu() {
    const toggle = $('#menu-toggle');
    const nav = $('#site-nav');
    if (!toggle || !nav) return;
    const iconOpen = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
    const iconClose = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';

    function setOpen(open) {
        nav.classList.toggle('is-open', open);
        header.classList.toggle('menu-open', open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        toggle.innerHTML = open ? iconClose : iconOpen;
    }

    toggle.addEventListener('click', () => setOpen(!nav.classList.contains('is-open')));
    $$('a', nav).forEach((a) => a.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && nav.classList.contains('is-open')) {
            setOpen(false);
            toggle.focus();
        }
    });
    document.addEventListener('click', (e) => {
        if (nav.classList.contains('is-open') && !header.contains(e.target)) setOpen(false);
    });
})();

/* ---------- Animación de aparición ---------- */
// Elemento observado -> elementos que se animan cuando aparece
const revealTargets = new Map();
const revealObserver =
    'IntersectionObserver' in window
        ? new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    (revealTargets.get(entry.target) || []).forEach((el) => el.classList.add('is-visible'));
                    revealTargets.delete(entry.target);
                    obs.unobserve(entry.target);
                });
            },
            { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
        )
        : null;

function observeReveal(el) {
    if (!revealObserver) {
        el.classList.add('is-visible');
        return;
    }
    // Un título recortado (máscara) no "se ve" para el observador: se observa su contenedor
    const target = el.classList.contains('reveal--clip') && el.parentElement ? el.parentElement : el;
    if (!revealTargets.has(target)) revealTargets.set(target, []);
    revealTargets.get(target).push(el);
    revealObserver.observe(target);
}

// data-stagger="up|pop|left": los hijos aparecen uno tras otro
$$('[data-stagger]').forEach((group) => {
    const variant = group.dataset.stagger;
    const base = Number(group.dataset.staggerDelay || 0);
    Array.from(group.children).forEach((child, i) => {
        if (child.hasAttribute('data-stagger')) return; // grupo anidado: se anima por su cuenta
        child.classList.add('reveal');
        if (variant !== 'up' && !/reveal--/.test(child.className)) child.classList.add(`reveal--${variant}`);
        child.style.setProperty('--d', `${base + i * 90}ms`);
    });
});

$$('.reveal').forEach(observeReveal);

/* ---------- Portada: el texto sube y se desvanece, el video se acerca al hacer scroll ---------- */
(function heroScroll() {
    const hero = $('#home');
    if (!hero) return;
    let ticking = false;
    const update = () => {
        ticking = false;
        if (reducedMotion.matches) {
            hero.style.removeProperty('--hero-p');
            return;
        }
        const p = Math.min(Math.max(window.scrollY / (hero.offsetHeight || 1), 0), 1);
        hero.style.setProperty('--hero-p', p.toFixed(3));
    };
    window.addEventListener('scroll', () => {
        if (!ticking) {
            ticking = true;
            requestAnimationFrame(update);
        }
    }, { passive: true });
    update();
})();

/* ---------- Video del inicio (respeta "reducir movimiento") ---------- */
(function heroVideo() {
    const video = $('.hero-video');
    if (!video) return;
    const apply = () => {
        if (reducedMotion.matches) video.pause();
        else video.play().catch(() => { });
    };
    reducedMotion.addEventListener('change', apply);
    apply();
})();

/* ---------- Galería ---------- */
const gallery = {
    el: $('#gallery'),
    filtersEl: $('#filters'),
    moreBtn: $('#load-more'),
    filter: 'all',
    shown: 0,

    pageSize() {
        return window.innerWidth < 700 ? 8 : 12;
    },

    items() {
        return this.filter === 'all' ? WORKS : WORKS.filter((w) => w.cat === this.filter);
    },

    init() {
        if (!this.el) return;
        this.renderFilters();
        this.reset();
        this.moreBtn.addEventListener('click', () => this.append(this.pageSize()));
        this.el.addEventListener('click', (e) => {
            const tile = e.target.closest('.tile');
            if (!tile) return;
            e.preventDefault();
            lightbox.open(this.items(), Number(tile.dataset.index));
        });
    },

    renderFilters() {
        this.filtersEl.innerHTML = '';
        CATEGORIES.forEach((cat) => {
            const count = cat.id === 'all' ? WORKS.length : WORKS.filter((w) => w.cat === cat.id).length;
            if (!count) return;
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'filter';
            btn.dataset.filter = cat.id;
            btn.setAttribute('aria-pressed', String(cat.id === this.filter));
            btn.innerHTML = `${cat.label}<span class="count">${count}</span>`;
            btn.addEventListener('click', () => {
                if (this.filter === cat.id) return;
                this.filter = cat.id;
                $$('.filter', this.filtersEl).forEach((b) =>
                    b.setAttribute('aria-pressed', String(b.dataset.filter === cat.id))
                );
                this.reset();
            });
            this.filtersEl.appendChild(btn);
        });
    },

    reset() {
        this.el.innerHTML = '';
        this.shown = 0;
        this.append(this.pageSize());
    },

    append(n) {
        const items = this.items();
        const end = Math.min(this.shown + n, items.length);
        const frag = document.createDocumentFragment();
        const tiles = [];
        for (let i = this.shown; i < end; i++) {
            const t = this.tile(items[i], i, i - this.shown);
            tiles.push(t);
            frag.appendChild(t);
        }
        this.el.appendChild(frag);
        tiles.forEach(observeReveal); // cada obra aparece al entrar en pantalla
        this.shown = end;

        const left = items.length - this.shown;
        this.moreBtn.hidden = left <= 0;
        this.moreBtn.textContent = `Show more (${left})`;
    },

    tile(work, index, order) {
        const a = document.createElement('a');
        a.className = 'tile reveal reveal--tile';
        a.href = largeSrc(work);
        a.dataset.index = String(index);
        a.style.setProperty('--r', (work.w / work.h).toFixed(4));
        a.style.setProperty('--d', `${(order % 4) * 80}ms`);
        a.setAttribute('aria-label', `Open: ${work.title || categoryLabel(work.cat)}`);

        const img = new Image();
        img.src = thumbSrc(work);
        img.alt = altText(work);
        img.loading = 'lazy';
        img.decoding = 'async';
        img.width = work.w;
        img.height = work.h;
        const done = () => img.classList.add('is-loaded');
        if (img.complete) done();
        img.addEventListener('load', done);
        img.addEventListener('error', done);

        const cap = document.createElement('span');
        cap.className = 'tile-caption';
        cap.innerHTML = `<small>${categoryLabel(work.cat)}</small>${work.title || 'View full size'}`;

        a.append(img, cap);
        return a;
    },
};

/* ---------- Visor de imágenes (lightbox) ---------- */
const lightbox = {
    dialog: $('#lightbox'),
    stage: $('#lb-stage'),
    img: $('#lb-img'),
    caption: $('#lb-caption'),
    counter: $('#lb-counter'),
    original: $('#lb-original'),
    list: [],
    index: 0,
    token: 0,

    init() {
        if (!this.dialog) return;
        $('#lb-close').addEventListener('click', () => this.close());
        $('#lb-prev').addEventListener('click', () => this.go(-1));
        $('#lb-next').addEventListener('click', () => this.go(1));
        this.dialog.addEventListener('close', () => document.documentElement.classList.remove('lb-open'));
        this.dialog.addEventListener('click', (e) => {
            // Cerrar al hacer clic fuera de la imagen y de los controles
            if (e.target === this.dialog || e.target === this.stage || e.target.classList.contains('lb-bottom')) {
                this.close();
            }
        });
        this.dialog.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') this.go(-1);
            if (e.key === 'ArrowRight') this.go(1);
        });

        // Deslizar en pantallas táctiles
        let x0 = null;
        let y0 = null;
        this.stage.addEventListener('touchstart', (e) => {
            x0 = e.touches[0].clientX;
            y0 = e.touches[0].clientY;
        }, { passive: true });
        this.stage.addEventListener('touchend', (e) => {
            if (x0 === null) return;
            const dx = e.changedTouches[0].clientX - x0;
            const dy = e.changedTouches[0].clientY - y0;
            if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) this.go(dx < 0 ? 1 : -1);
            x0 = null;
        });

        window.addEventListener('resize', () => {
            if (this.dialog.open) this.fit();
        });
    },

    open(list, index) {
        this.list = list;
        document.documentElement.classList.add('lb-open');
        if (!this.dialog.open) this.dialog.showModal();
        this.show(index);
    },

    close() {
        this.dialog.close();
    },

    go(step) {
        if (!this.list.length) return;
        this.show((this.index + step + this.list.length) % this.list.length);
    },

    fit() {
        const work = this.list[this.index];
        if (!work) return;
        const box = this.stage.getBoundingClientRect();
        const scale = Math.min(box.width / work.w, box.height / work.h, 1);
        this.img.style.width = `${Math.floor(work.w * scale)}px`;
        this.img.style.height = `${Math.floor(work.h * scale)}px`;
    },

    show(index) {
        const work = this.list[index];
        if (!work) return;
        this.index = index;
        const token = ++this.token;

        // Muestra primero la miniatura (ya cargada) y luego cambia a la versión grande
        this.img.src = thumbSrc(work);
        this.img.alt = altText(work);
        this.fit();

        const full = new Image();
        full.decoding = 'async';
        full.onload = () => {
            if (token === this.token) this.img.src = full.src;
        };
        full.src = largeSrc(work);

        this.caption.innerHTML = `<small>${categoryLabel(work.cat)}</small>${work.title || ''}`;
        this.counter.textContent = `${index + 1} / ${this.list.length}`;
        this.original.href = originalSrc(work);

        // Precarga las imágenes vecinas
        [index + 1, index - 1].forEach((i) => {
            const n = this.list[(i + this.list.length) % this.list.length];
            if (n) new Image().src = largeSrc(n);
        });
    },
};

/* ---------- Copiar email ---------- */
const toast = {
    el: $('#toast'),
    timer: 0,
    show(msg) {
        if (!this.el) return;
        this.el.textContent = msg;
        this.el.classList.add('is-visible');
        clearTimeout(this.timer);
        this.timer = setTimeout(() => this.el.classList.remove('is-visible'), 2200);
    },
};

(function copyEmail() {
    const btn = $('#copy-email');
    if (!btn) return;
    btn.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(SITE.email);
            toast.show('Email copied to clipboard!');
        } catch (e) {
            window.prompt('Copy this email:', SITE.email);
        }
    });
})();

/* ---------- Año del footer ---------- */
(function footerYear() {
    const el = $('#footer-year');
    if (el) el.textContent = String(new Date().getFullYear());
})();

gallery.init();
lightbox.init();
