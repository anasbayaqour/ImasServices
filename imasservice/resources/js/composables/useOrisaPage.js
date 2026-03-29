import { onBeforeUnmount, onMounted } from 'vue';

const scriptPaths = [
    '/orisa/assets/js/vendors/color-modes.js',
    '/orisa/assets/js/vendors/jquery-3.7.1.min.js',
    '/orisa/assets/js/vendors/plugin.js',
    '/orisa/assets/js/vendors/bootstrap.min.js',
    '/orisa/assets/js/vendors/swiper-bundle.min.js',
    '/orisa/assets/js/vendors/jquery.carouselTicker.min.js',
    '/orisa/assets/js/vendors/jquery.magnific-popup.min.js',
    '/orisa/assets/js/vendors/jquery.odometer.min.js',
    '/orisa/assets/js/vendors/jquery.appear.js',
    '/orisa/assets/js/vendors/jquery.elevatezoom.js',
    '/orisa/assets/js/vendors/nice-select.js',
    '/orisa/assets/js/vendors/parallax.js',
    '/orisa/assets/js/vendors/ripple-2.js',
    '/orisa/assets/js/vendors/imagesloaded-pkgd.js',
    '/orisa/assets/js/vendors/isotope.pkgd.min.js',
    '/orisa/assets/js/vendors/image-hover-effects.js',
    '/orisa/assets/js/at-cursor.js',
    '/orisa/assets/js/matter.js',
    '/orisa/assets/js/throwable.js',
    '/orisa/assets/js/main.js',
];

let loadToken = 0;

function cleanupOrisaScripts() {
    document.querySelectorAll('script[data-orisa-script="true"]').forEach((script) => script.remove());
}

function hidePreloader() {
    const loader = document.querySelector('.page-loader');
    if (!loader) {
        return;
    }

    loader.style.opacity = '0';
    loader.style.pointerEvents = 'none';

    window.setTimeout(() => {
        loader.style.display = 'none';
    }, 350);
}

async function loadScriptsInOrder(token) {
    cleanupOrisaScripts();

    for (const src of scriptPaths) {
        if (token !== loadToken) {
            return;
        }

        await new Promise((resolve) => {
            const script = document.createElement('script');
            script.src = src;
            script.async = false;
            script.dataset.orisaScript = 'true';
            script.onload = resolve;
            script.onerror = () => {
                console.warn(`[Orisa] Failed to load script: ${src}`);
                resolve();
            };
            document.body.appendChild(script);
        });
    }

    hidePreloader();
}

export function useOrisaPage({ theme = 'light', bodyClass = '', lang = 'en' } = {}) {
    const previousTheme = document.documentElement.getAttribute('data-bs-theme');
    const previousLang = document.documentElement.getAttribute('lang');
    const previousBodyClass = document.body.className;

    onMounted(() => {
        loadToken += 1;
        const token = loadToken;

        document.documentElement.setAttribute('data-bs-theme', theme);
        document.documentElement.setAttribute('lang', lang);
        document.body.className = bodyClass;

        void loadScriptsInOrder(token);
        window.setTimeout(hidePreloader, 1800);
    });

    onBeforeUnmount(() => {
        loadToken += 1;
        cleanupOrisaScripts();

        if (previousTheme) {
            document.documentElement.setAttribute('data-bs-theme', previousTheme);
        } else {
            document.documentElement.removeAttribute('data-bs-theme');
        }

        if (previousLang) {
            document.documentElement.setAttribute('lang', previousLang);
        } else {
            document.documentElement.removeAttribute('lang');
        }

        document.body.className = previousBodyClass;
    });
}
