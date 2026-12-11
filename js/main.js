// ========================================
// MAIN: общая инициализация проекта
// ========================================

(function () {
  'use strict';

  // === БУРГЕР-МЕНЮ ===
const navToggle = document.querySelector('.nav-toggle');
const headerNav = document.querySelector('.header__nav');

if (navToggle && headerNav) {
  console.log('Бургер-меню найдено, подключаем обработчик');

  navToggle.addEventListener('click', function () {
    const isOpen = headerNav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', isOpen);
    navToggle.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
    navToggle.textContent = isOpen ? '✕' : '☰';
    
    console.log('Меню открыто:', isOpen);
  });

  // Закрытие меню при клике на ссылку
  const navLinks = headerNav.querySelectorAll('.nav__link');
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      headerNav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.textContent = '☰';
    });
  });
} else {
  console.log('Бургер-меню не найдено на этой странице');
}

  // === МОДАЛЬНОЕ ОКНО ===
  const openModalBtns = document.querySelectorAll('.js-open-modal');
  const modal = document.querySelector('.modal');
  const closeModalBtns = document.querySelectorAll('.js-close-modal');

  if (modal) {
    openModalBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        modal.classList.add('modal--active');
        modal.removeAttribute('hidden');
      });
    });

    closeModalBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        modal.classList.remove('modal--active');
        modal.setAttribute('hidden', '');
      });
    });

    modal.addEventListener('click', function (event) {
      if (event.target === modal) {
        modal.classList.remove('modal--active');
        modal.setAttribute('hidden', '');
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && modal.classList.contains('modal--active')) {
        modal.classList.remove('modal--active');
        modal.setAttribute('hidden', '');
      }
    });
  }

})();