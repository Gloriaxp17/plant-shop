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