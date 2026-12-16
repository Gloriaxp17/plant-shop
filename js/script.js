"use strict";
//---------------------------blur-header-background-------------------------------
const header = document.querySelector('.header__container');

if (header) {
    const toggleHeaderScroll = () => {
        header.classList.toggle('is-scrolled', window.scrollY > 40);
    };

    toggleHeaderScroll(); // перевіряємо одразу при завантаженні сторінки
    window.addEventListener('scroll', toggleHeaderScroll, { passive: true });
}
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
if (footer) {
    footer.addEventListener('click', (e) => {
        const btn = e.target.closest('.spoiler-footer__title');
        if (!btn || !mq.matches) return;          // клік не по кнопці або це десктоп

        const box = btn.closest('.spoiler-footer');
        const isOpen = box.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', isOpen); // true / false
    });
}


// 2. Початковий стан і реакція на зміну ширини
function syncState() {
    document.querySelectorAll('.spoiler-footer').forEach((box) => {
        const btn = box.querySelector('.spoiler-footer__title');
        box.classList.remove('is-open');
        if (btn) {
            if (mq.matches) {
                btn.setAttribute('aria-expanded', 'false');
            } else {
                btn.removeAttribute('aria-expanded');
            }
        }
    });
}

syncState();
mq.addEventListener('change', syncState);




//-----------------------------------swiper-hero----------------------------
const heroSliderEl = document.querySelector('.swiper-hero');

if (typeof Swiper !== 'undefined' && heroSliderEl) {
    const swiperHero = new Swiper(heroSliderEl, {
        direction: 'horizontal',
        loop: true,
        speed: 800,
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
            type: 'fraction',
            formatFractionCurrent: (number) => String(number).padStart(2, '0'),
            formatFractionTotal: (number) => String(number).padStart(2, '0'),
        },
    });
}
//-----------------------------------swiper-deal----------------------------
const dealSliderEl = document.querySelector('.deal__swiper');

if (typeof Swiper !== 'undefined' && dealSliderEl) {
    const swiperDeal = new Swiper(dealSliderEl, {
        direction: 'horizontal',
        slidesPerView: 1.25,
        spaceBetween: 16,
        loop: true,
        speed: 800,
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        breakpoints: {
            576: {
                slidesPerView: 1.8,
                spaceBetween: 20,
            },
            992: {
                slidesPerView: 2.8,
                spaceBetween: 24,
            },
        },
    });
}
//------------------------------------tabs------------------------------------
document.addEventListener("DOMContentLoaded", () => {
    const tabContainers = document.querySelectorAll(".tabs");

    // Якщо на сторінці немає жодного блоку табів — нічого не робимо і виходимо
    if (!tabContainers.length) return;

    tabContainers.forEach((container) => {
        const tablist = container.querySelector('[role="tablist"]');
        const tabs = Array.from(container.querySelectorAll('[role="tab"]'));
        const panels = Array.from(container.querySelectorAll('[role="tabpanel"]'));

        // Захист: якщо структура неповноцінна, пропускаємо цей блок без помилок
        if (!tablist || !tabs.length || !panels.length) return;

        const activateTab = (targetTab) => {
            // 1. Скидаємо активний стан у всіх кнопок і ховаємо всі панелі
            tabs.forEach((tab) => {
                tab.setAttribute("aria-selected", "false");
            });

            panels.forEach((panel) => {
                panel.hidden = true;
            });

            // 2. Вмикаємо обрану кнопку
            targetTab.setAttribute("aria-selected", "true");

            // 3. Знаходимо пов'язану панель через aria-controls -> id і показуємо її
            const panelId = targetTab.getAttribute("aria-controls");
            if (!panelId) return;

            const targetPanel = panels.find((panel) => panel.id === panelId);
            if (targetPanel) {
                targetPanel.hidden = false;
            }
        };

        // Делегування кліку: один слухач на tablist відловлює кліки по всіх кнопках усередині
        tablist.addEventListener("click", (event) => {
            // Якщо клікнули на <span> всередині кнопки (наприклад, "21") — closest знайде сам [role="tab"]
            // Якщо клікнули просто в gap між кнопками — clickedTab буде null
            const clickedTab = event.target.closest('[role="tab"]');

            // Переконуємося, що кнопка належить саме цьому tablist
            if (!clickedTab || !tablist.contains(clickedTab)) return;

            activateTab(clickedTab);
        });
    });
});
//-----------------------------------swiper-information----------------------------
const infoSliderEl = document.querySelector('.information__swiper');

if (typeof Swiper !== 'undefined' && infoSliderEl) {
    const swiperInfo = new Swiper(infoSliderEl, {
        direction: 'horizontal',
        loop: true,
        speed: 800,
        pagination: {
            el: '.information__swiper-pagination',
            clickable: true,

        },
    });
}
//-----------------------------------swiper-customers----------------------------
const customersSliderEl = document.querySelector('.customers__swiper');

if (typeof Swiper !== 'undefined' && customersSliderEl) {
    const swiperCustomers = new Swiper(customersSliderEl, {
        direction: 'horizontal',
        slidesPerView: 1.25,
        spaceBetween: 16,
        loop: true,
        speed: 800,
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        breakpoints: {
            576: {
                slidesPerView: 1.8,
                spaceBetween: 20,
            },
            992: {
                slidesPerView: 3,
                spaceBetween: 24,
            },
        },
    });
}