// Мобільне меню та модальне вікно
const mobileMenu = document.querySelector('.mobile-menu');
const backdrop = document.querySelector('.backdrop');

const toggleMenu = (isOpen) => mobileMenu.classList.toggle('is-open', isOpen);
const toggleModal = (isOpen) => backdrop.classList.toggle('is-open', isOpen);

document
  .querySelector('.header-menu-btn')
  .addEventListener('click', () => toggleMenu(true));

document
  .querySelector('.mobile-menu-btn')
  .addEventListener('click', () => toggleMenu(false));

document
  .querySelectorAll('.mobile-menu-nav-link')
  .forEach((link) => link.addEventListener('click', () => toggleMenu(false)));

document
  .querySelector('#openModal')
  .addEventListener('click', () => toggleModal(true));

document
  .querySelector('.modal-btn')
  .addEventListener('click', () => toggleModal(false));

// Клік по затемненому фону закриває модальне вікно
backdrop.addEventListener('click', (event) => {
  if (event.target === backdrop) toggleModal(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    toggleMenu(false);
    toggleModal(false);
  }
});
