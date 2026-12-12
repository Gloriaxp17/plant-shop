"use strict";
//-------------------------submenu-arrow-show--------------------------------------
const submenuParent = document.querySelector('.menu__item--has-submenu');
const submenuTrigger = submenuParent?.querySelector('.menu__link');

if (submenuTrigger) {
    submenuTrigger.addEventListener('click', (e) => {
        // На тачскрінах або в мобільному меню блокуємо перехід за посиланням при першому кліку
        if (!window.matchMedia('(hover: hover)').matches || window.innerWidth < 863.98) {
            e.preventDefault();
            submenuParent.classList.toggle('is-open');
        }
    });

    // Закривати сабменю при кліку за межами меню
    document.addEventListener('click', (e) => {
        if (!submenuParent.contains(e.target)) {
            submenuParent.classList.remove('is-open');
        }
    });
}
//----------------------------------------burger-menu--------------------------------------------------

const burger = document.querySelector('.header__burger');
const menu = document.querySelector('.menu__items');

burger?.addEventListener('click', () => {
    burger.classList.toggle('active-menu');
    menu?.classList.toggle('is-open');
});

//-------------------------------------------spoiler-footer------------------------------
const footer = document.querySelector('footer'); // спільний батько всіх спойлерів (або document)
const mq = window.matchMedia('(max-width: 425.98px)'); // те саме значення, що в CSS

// 1. Делегування: один слухач на всіх
footer.addEventListener('click', (e) => {
    const btn = e.target.closest('.spoiler-footer__title');
    if (!btn || !mq.matches) return;          // клік не по кнопці або це десктоп

    const box = btn.closest('.spoiler-footer');
    const isOpen = box.classList.toggle('is-open');
    btn.setAttribute('aria-expanded', isOpen); // true / false
});

// 2. Початковий стан і реакція на зміну ширини
function syncState() {
    document.querySelectorAll('.spoiler-footer').forEach((box) => {
        const btn = box.querySelector('.spoiler-footer__title');
        box.classList.remove('is-open');
        if (mq.matches) {
            btn.setAttribute('aria-expanded', 'false');
        } else {
            btn.removeAttribute('aria-expanded');  // на десктопі вміст завжди видимий
        }
    });
}

syncState();
mq.addEventListener('change', syncState);