let sections = document.querySelectorAll('section');
let iframes = document.querySelectorAll('iframe');
let touchscreen = false;

function thumbSrcForGalleryFile(filename) {
    const stem = filename.replace(/\.(png|jpg|jpeg|webp)$/i, '');
    return `assets/images/thumbs/${stem}.jpg`;
}

const SECTION_BG_SELECTORS = {
    home: '#home',
    about: '#about-me',
    drawings: '#drawings',
    personal: '#personal-work',
    reel: '#reel',
    contact: '#contact',
};

function applySectionBackgroundsFromFileNames() {
    function trimQuotes(s) {
        return String(s || '')
            .trim()
            .replace(/^['"]|['"]$/g, '');
    }

    const root = document.documentElement;
    let base = trimQuotes(getComputedStyle(root).getPropertyValue('--section-bg-assets-path'));
    if (!base || base.toLowerCase() === 'none') base = 'assets/images/';
    if (!base.endsWith('/')) base += '/';

    const ids = ['home', 'about', 'drawings', 'personal', 'reel', 'contact'];
    const videoExt = /\.(webm|mp4|mov|m4v|avi)$/i;

    Object.keys(SECTION_BG_SELECTORS).forEach(function (id) {
        var el = document.querySelector(SECTION_BG_SELECTORS[id]);
        if (el) el.classList.remove('section--has-bg-media');
    });

    for (let i = 0; i < ids.length; i++) {
        const id = ids[i];
        const fileVar = `--section-${id}-bg-file`;
        const urlVar = `--section-${id}-bg-url`;
        const sectionEl = document.querySelector(SECTION_BG_SELECTORS[id]);
        const raw = trimQuotes(getComputedStyle(root).getPropertyValue(fileVar));
        const file = !raw || raw.toLowerCase() === 'none' ? '' : raw;
        if (!file) {
            root.style.setProperty(urlVar, 'none');
            continue;
        }
        if (videoExt.test(file)) {
            console.warn(
                '[Paltacat] --section-' + id + '-bg-file: "' + file + '" es vídeo. ' +
                'CSS no puede usar webm/mp4 como background-image. Usa png, jpg, gif, webp o svg.'
            );
            root.style.setProperty(urlVar, 'none');
            continue;
        }
        const full = (base + file).replace(/\/{2,}/g, '/');
        const pathEncoded = full
            .split('/')
            .filter(Boolean)
            .map((seg) => encodeURIComponent(seg))
            .join('/');
        try {
            const resolved = new URL(pathEncoded, window.location.href).href;
            root.style.setProperty(urlVar, 'url("' + resolved.replace(/"/g, '\\"') + '")');
            if (sectionEl) sectionEl.classList.add('section--has-bg-media');
        } catch (e) {
            root.style.setProperty(urlVar, 'none');
            console.warn('[Paltacat] URL de fondo inválida:', pathEncoded, e);
        }
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applySectionBackgroundsFromFileNames);
} else {
    applySectionBackgroundsFromFileNames();
}

(function syncHomeVideoReducedMotion() {
    const el = document.querySelector('.home .home-bg');
    if (!el || el.tagName !== 'VIDEO') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => {
        if (mq.matches) {
            el.pause();
            try {
                el.currentTime = 0;
            } catch (e) { /* ignore */ }
        } else {
            el.play().catch(() => { });
        }
    };
    mq.addEventListener('change', apply);
    apply();
})();

function syncScrollUI() {
    const hdr = document.querySelector('header.site-header');
    if (hdr) {
        hdr.classList.toggle('header--scrolled', window.scrollY > 32);
    }
    sections.forEach(sec => {
        const top = window.scrollY;
        const offset = sec.offsetTop - 150;
        const height = sec.offsetHeight;
        if (top >= offset && top < offset + height) {
            sec.classList.add('show-animate');
        } else {
            sec.classList.remove('show-animate');
        }
    });
}

window.onscroll = syncScrollUI;
syncScrollUI();

const menu = document.querySelector('#menu-icon');
const navlist = document.querySelector('.navlist');
if (menu && navlist) {
    menu.addEventListener('click', () => {
        menu.classList.toggle('bx-x');
        navlist.classList.toggle('open');
    });
    menu.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            menu.classList.toggle('bx-x');
            navlist.classList.toggle('open');
        }
    });
    navlist.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            navlist.classList.remove('open');
            menu.classList.remove('bx-x');
        });
    });
}

const currentPage = 1;
const gallery = [ 'img10.png','img9.png', 'img46.png', 'img45.png','img12.png', 'img56.png','img16.png','img8.png', 'img17.png', 'img18.png','img59.png','img58.png', 'img19.png', 
'img20.png', 'img22.png', 'img25.png', 'img27.png', 'img29.png', 'img30.png', 'img31.png', 'img32.png', 'img33.png', 'img34.png', 'img35.png', 'img36.png', 'img37.png',
 'img38.png', 'img40.png', 'img41.png', 'img42.png', 'img43.png', 'img44.png', 'img47.png', 'img48.png', 'img49.png', 'img50.png', 'img51.png', 'img52.png', 'img53.png', 
     'img54.png', 'img55.png'];
window.onresize = () => {
    displayGallery(1);
}

document.ontouchmove = (e) => {
    touchscreen = true;
    displayAnimations(1);
}

function displayGallery(pageNumber) {
    /* Drawings */
    const numberOfImagesPerPage = Math.floor(window.innerWidth / 400) * 2;
    drawings = document.querySelectorAll('.drawings')[0];
    div = drawings.querySelectorAll('.images')[0];
    div.innerHTML = '';
    for (let i = ((pageNumber - 1) * numberOfImagesPerPage); i < ((pageNumber - 1) * numberOfImagesPerPage) + numberOfImagesPerPage; i++) {
        if (i >= gallery.length) break;
        const a = document.createElement('a');
        a.href = `assets/images/${gallery[i]}`;
        a.setAttribute('data-lightbox', 'models');
        a.classList.add('animate');
        const img = document.createElement('img');
        img.src = thumbSrcForGalleryFile(gallery[i]);
        img.loading = 'lazy';
        img.decoding = 'async';
        img.alt = '';
        a.appendChild(img);
        div.appendChild(a);
        img.onload = () => {
            img.style.display = 'block';
        }
    }
    /* Page Selector */
    pageSelector = document.querySelectorAll('.page-selector')[0];
    pageSelector.innerHTML = '';
    for (let i = 1; i <= Math.ceil(gallery.length / numberOfImagesPerPage); i++) {
        const a = document.createElement('a');
        a.id = 'drawings-page-' + i;
        a.innerHTML = i;
        a.onclick = () => {
            displayGallery(i);
        }
        pageSelector.appendChild(a);
    }
    document.getElementById('drawings-page-' + pageNumber).classList.add('active');
}
displayGallery(1);

const personalWork = ['img60.png', 'img39.png', 'img57.png', 'img1.jpg', 'img2.jpg', 'img3.jpg', 'img4.jpg', 'img5.jpg', 'img6.jpg', 'img7.png', 'img11.png', 'img14.png', 'img24.png', 'img26.png', 
'img28.png', ];
function displayPersonalWork(pageNumber) {
    /* Drawings */
    const numberOfImagesPerPage = Math.floor(window.innerWidth / 400) * 2;
    drawings = document.querySelectorAll('.personal-work')[0];
    div = drawings.querySelectorAll('.images')[0];
    div.innerHTML = '';
    for (let i = ((pageNumber - 1) * numberOfImagesPerPage); i < ((pageNumber - 1) * numberOfImagesPerPage) + numberOfImagesPerPage; i++) {
        if (i >= personalWork.length) break;
        const a = document.createElement('a');
        a.href = `assets/images/${personalWork[i]}`;
        a.setAttribute('data-lightbox', 'models');
        a.classList.add('animate');
        const img = document.createElement('img');
        img.src = thumbSrcForGalleryFile(personalWork[i]);
        img.loading = 'lazy';
        img.decoding = 'async';
        img.alt = '';
        a.appendChild(img);
        div.appendChild(a);
        img.onload = () => {
            img.style.display = 'block';
        }
    }
    /* Page Selector */
    pageSelector = document.querySelectorAll('.page-selector')[1];
    pageSelector.innerHTML = '';
    for (let i = 1; i <= Math.ceil(personalWork.length / numberOfImagesPerPage); i++) {
        const a = document.createElement('a');
        a.id = 'personal-work-page-' + i;
        a.innerHTML = i;
        a.onclick = () => {
            displayPersonalWork(i);
        }
        pageSelector.appendChild(a);
    }
    document.getElementById('personal-work-page-' + pageNumber).classList.add('active');
}
displayPersonalWork(1);




// Por mientras no se usa esto
function displayAnimations(pageNumber) {
    /* gifs */
    const numberOfAnimationsPerPage = Math.floor(window.innerWidth / 400) * 2;
    animations = document.querySelectorAll('.animations')[0];
    div = animations.querySelectorAll('.images')[0];
    div.innerHTML = '';
    for (let i = ((pageNumber - 1) * numberOfAnimationsPerPage); i < ((pageNumber - 1) * numberOfAnimationsPerPage) + numberOfAnimationsPerPage; i++) {
        if (i >= gifs.length) break;
        const img = document.createElement('video');
        img.src = `assets/images/${gifs[i]}`;
       // img.type = 'video/webm';
        img.classList.add('animate');
        // Potrait mode
        if (touchscreen) {
            img.controls = true;
        }
        else {
            img.onmouseover = () => {
                img.play();
                img.controls = true;
            }
            img.onmouseout = () => {
                img.currentTime = 0;
                img.pause();
                img.controls = false;
            }
        }
        div.appendChild(img);

    }
    /* Page Selector */
    pageSelector = document.querySelectorAll('.page-selector')[1];
    pageSelector.innerHTML = '';
    for (let i = 1; i <= Math.ceil(gifs.length / numberOfAnimationsPerPage); i++) {
        const a = document.createElement('a');
        a.id = 'animations-page-' + i;
        a.innerHTML = i;
        a.onclick = () => {
            displayAnimations(i);
        }
        pageSelector.appendChild(a);
    }
    document.getElementById('animations-page-' + pageNumber).classList.add('active');
}
//displayAnimations(1);

(function setFooterYear() {
    const el = document.getElementById('footer-year');
    if (el) el.textContent = String(new Date().getFullYear());
})();
